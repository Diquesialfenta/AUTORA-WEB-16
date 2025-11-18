import type { RequestHandler } from "express";
import multer from "multer";
import { z } from "zod";
import { getServiceClient } from "../supabase";
import type { WorkDTO, WorksListResponse, WorkCreateResponse, PurchaseLink } from "@shared/api";
import { createHash } from "crypto";


const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024 } });

const createSchema = z.object({
  title: z.string().min(1),
  synopsis: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  genre: z.enum(["Romántica histórica", "Romántica suspense", "Romántica contemporánea"]),
  purchaseLinks: z.string().optional(), // JSON string array of {label,url}
});

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export const listWorks: RequestHandler = async (_req, res) => {
  const supabase = getServiceClient();
  const { data, error } = await supabase.from("works").select("id, slug, title, synopsis, date:published_at, genre, cover_url, purchase_links, created_at").order("created_at", { ascending: false });
  if (error) {
    return res.status(500).json({ error: error.message });
  }
  const items: WorkDTO[] = (data ?? []).map((row: any) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    synopsis: row.synopsis,
    date: row.date,
    genre: row.genre,
    coverUrl: row.cover_url,
    purchaseLinks: row.purchase_links as PurchaseLink[] | null,
    createdAt: row.created_at,
  }));
  const payload: WorksListResponse = { items };
  res.json(payload);
};

export const getWorkBySlug: RequestHandler = async (req, res) => {
  const { slug } = req.params as { slug: string };
  const supabase = getServiceClient();
  const { data, error } = await supabase
    .from("works")
    .select("id, slug, title, synopsis, date:published_at, genre, cover_url, purchase_links, created_at")
    .eq("slug", slug)
    .maybeSingle();
  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: "Not found" });
  const item: WorkDTO = {
    id: data.id,
    slug: data.slug,
    title: data.title,
    synopsis: data.synopsis,
    date: data.date,
    genre: data.genre,
    coverUrl: data.cover_url,
    purchaseLinks: data.purchase_links as PurchaseLink[] | null,
    createdAt: data.created_at,
  };
  res.json({ item });
};

export const createWork = [
  upload.single("cover"),
  (async (req, res) => {
    const adminSecret = (process.env.ADMIN_SECRET || "").trim();
    const provided = (req.header("x-admin-secret") || "").trim();
    if (adminSecret && provided !== adminSecret) {
      return res.status(401).json({ error: "Contraseña de administración incorrecta" });
    }

    const parsed = createSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues.map((i) => i.message).join(", ") });
    }

    const { title, synopsis, date, genre, purchaseLinks } = parsed.data;
    let purchaseLinksParsed: PurchaseLink[] | null = null;
    if (purchaseLinks) {
      try {
        const arr = JSON.parse(purchaseLinks);
        if (!Array.isArray(arr)) throw new Error("purchaseLinks must be array");
        purchaseLinksParsed = arr.map((x) => ({ label: String(x.label), url: String(x.url) }));
      } catch (e) {
        return res.status(400).json({ error: "purchaseLinks debe ser JSON válido de [{label,url}]" });
      }
    }

    const supabase = getServiceClient();
    const slugBase = slugify(title);
    const slugHash = createHash("md5").update(title + date).digest("hex").slice(0, 6);
    const slug = `${slugBase}-${slugHash}`;

    let coverUrl: string | null = null;
    const file = (req as any).file as Express.Multer.File | undefined;
    if (file) {
      const bucket = "covers";
      const path = `${slug}/${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`;
      const { data: uploadRes, error: uploadErr } = await supabase.storage
        .from(bucket)
        .upload(path, file.buffer, {
          contentType: file.mimetype,
          upsert: true,
        });
      if (uploadErr) return res.status(500).json({ error: uploadErr.message });

      const { data: pub } = supabase.storage.from(bucket).getPublicUrl(uploadRes.path);
      coverUrl = pub.publicUrl;
    }

    const { data: inserted, error } = await supabase
      .from("works")
      .insert({
        slug,
        title,
        synopsis,
        published_at: date,
        genre,
        cover_url: coverUrl,
        purchase_links: purchaseLinksParsed,
      })
      .select("id, slug, title, synopsis, date:published_at, genre, cover_url, purchase_links, created_at")
      .single();

    if (error) return res.status(500).json({ error: error.message });

    const item: WorkDTO = {
      id: inserted.id,
      slug: inserted.slug,
      title: inserted.title,
      synopsis: inserted.synopsis,
      date: inserted.date,
      genre: inserted.genre,
      coverUrl: inserted.cover_url,
      purchaseLinks: inserted.purchase_links as PurchaseLink[] | null,
      createdAt: inserted.created_at,
    };

    const payload: WorkCreateResponse = { item };
    res.status(201).json(payload);
  }) as RequestHandler,
];

export const deleteWork: RequestHandler = async (req, res) => {
  const adminSecret = (process.env.ADMIN_SECRET || "").trim();
  const provided = (req.header("x-admin-secret") || "").trim();
  if (adminSecret && provided !== adminSecret) {
    return res.status(401).json({ error: "Contraseña de administración incorrecta" });
  }

  const { id } = req.params as { id: string };
  if (!id) return res.status(400).json({ error: "id requerido" });

  const supabase = getServiceClient();

  const { data: row, error: fetchErr } = await supabase
    .from("works")
    .select("id, slug")
    .eq("id", id)
    .maybeSingle();
  if (fetchErr) return res.status(500).json({ error: fetchErr.message });
  if (!row) return res.status(404).json({ error: "Not found" });

  const { error: delErr } = await supabase.from("works").delete().eq("id", id);
  if (delErr) return res.status(500).json({ error: delErr.message });

  const bucket = "covers";
  try {
    const { data: files, error: listErr } = await supabase.storage.from(bucket).list(row.slug);
    if (!listErr && Array.isArray(files) && files.length) {
      const toRemove = files.map((f) => `${row.slug}/${f.name}`);
      await supabase.storage.from(bucket).remove(toRemove);
    }
  } catch {}

  return res.status(204).send();
};
