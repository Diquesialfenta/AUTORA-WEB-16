import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { createHash } from "crypto";
import type { WorkDTO, WorksListResponse, WorkCreateResponse, PurchaseLink } from "@shared/api";

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE!;
const ADMIN_SECRET = (process.env.ADMIN_SECRET || "").trim();

const createSchema = z.object({
  title: z.string().min(1),
  synopsis: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  genre: z.enum(["Romántica histórica", "Romántica suspense", "Romántica contemporánea"]),
  purchaseLinks: z.string().optional(),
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

async function parseFormData(body: Buffer, contentType: string): Promise<any> {
  if (!contentType.includes("multipart/form-data")) {
    return JSON.parse(body.toString());
  }

  const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;\s]+))/);
  const boundary = boundaryMatch ? boundaryMatch[1] || boundaryMatch[2] : null;

  if (!boundary) {
    throw new Error("Invalid multipart boundary");
  }

  const fields: any = {};
  let cover: Buffer | null = null;
  let coverMimetype = "";
  let coverFilename = "";

  const boundaryBuffer = Buffer.from(`--${boundary}`);
  let pos = 0;

  while (pos < body.length) {
    const boundaryPos = body.indexOf(boundaryBuffer, pos);
    if (boundaryPos === -1) break;

    pos = boundaryPos + boundaryBuffer.length;

    if (body[pos] === 45 && body[pos + 1] === 45) {
      break;
    }

    if (body[pos] === 13 && body[pos + 1] === 10) {
      pos += 2;
    } else if (body[pos] === 10) {
      pos += 1;
    }

    const headerEnd = body.indexOf(Buffer.from("\r\n\r\n"), pos);
    if (headerEnd === -1) break;

    const headerBuffer = body.slice(pos, headerEnd);
    const headerStr = headerBuffer.toString("utf-8");

    const nextBoundary = body.indexOf(boundaryBuffer, headerEnd);
    if (nextBoundary === -1) break;

    let contentStart = headerEnd + 4;
    let contentEnd = nextBoundary;

    if (body[contentEnd - 1] === 10 && body[contentEnd - 2] === 13) {
      contentEnd -= 2;
    } else if (body[contentEnd - 1] === 10) {
      contentEnd -= 1;
    }

    const nameMatch = headerStr.match(/name="([^"]+)"/);
    const filenameMatch = headerStr.match(/filename="([^"]+)"/);
    const mimetypeMatch = headerStr.match(/Content-Type:\s*([^\r\n]+)/);

    if (!nameMatch) {
      pos = nextBoundary;
      continue;
    }

    const fieldName = nameMatch[1];

    if (filenameMatch) {
      cover = body.slice(contentStart, contentEnd);
      coverFilename = filenameMatch[1];
      coverMimetype = mimetypeMatch ? mimetypeMatch[1].trim() : "application/octet-stream";
    } else {
      const value = body.slice(contentStart, contentEnd).toString("utf-8");
      fields[fieldName] = value;
    }

    pos = nextBoundary;
  }

  return { fields, cover, coverFilename, coverMimetype };
}

export default async (req: any, res: any) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-admin-secret");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const method = req.method || "GET";
  const path = req.url || "/works";
  const isWorksPath = path.includes("works");

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  try {
    if (method === "GET" && isWorksPath) {
      const slugMatch = path.match(/\/works\/(.+)$/);
      const slug = slugMatch ? decodeURIComponent(slugMatch[1]) : null;

      if (slug) {
        const { data, error } = await supabase
          .from("works")
          .select("id, slug, title, synopsis, date:published_at, genre, cover_url, purchase_links, created_at")
          .eq("slug", slug)
          .maybeSingle();

        if (error) {
          return res.status(500).json({ error: error.message });
        }

        if (!data) {
          return res.status(404).json({ error: "Not found" });
        }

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

        return res.status(200).json({ item });
      }

      const { data, error } = await supabase
        .from("works")
        .select("id, slug, title, synopsis, date:published_at, genre, cover_url, purchase_links, created_at")
        .order("created_at", { ascending: false });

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
      return res.status(200).json(payload);
    } else if (method === "POST" && isWorksPath) {
      const adminSecret = ADMIN_SECRET;
      const provided = (req.headers["x-admin-secret"] || "").trim();

      if (adminSecret && provided !== adminSecret) {
        return res.status(401).json({ error: "Contraseña de administración incorrecta" });
      }

      let bodyBuffer = Buffer.alloc(0);
      await new Promise((resolve) => {
        req.on("data", (chunk: Buffer) => {
          bodyBuffer = Buffer.concat([bodyBuffer, chunk]);
        });
        req.on("end", resolve);
      });

      const contentType = req.headers["content-type"] || "";
      const { fields, cover, coverFilename, coverMimetype } = await parseFormData(bodyBuffer, contentType);

      const parsed = createSchema.safeParse(fields);
      if (!parsed.success) {
        return res.status(400).json({
          error: parsed.error.issues.map((i) => i.message).join(", "),
        });
      }

      const { title, synopsis, date, genre, purchaseLinks } = parsed.data;
      let purchaseLinksParsed: PurchaseLink[] | null = null;

      if (purchaseLinks) {
        try {
          const arr = JSON.parse(purchaseLinks);
          if (!Array.isArray(arr)) throw new Error("purchaseLinks must be array");
          purchaseLinksParsed = arr.map((x) => ({
            label: String(x.label),
            url: String(x.url),
          }));
        } catch (e) {
          return res.status(400).json({
            error: "purchaseLinks debe ser JSON válido de [{label,url}]",
          });
        }
      }

      const slugBase = slugify(title);
      const slugHash = createHash("md5").update(title + date).digest("hex").slice(0, 6);
      const slug = `${slugBase}-${slugHash}`;

      let coverUrl: string | null = null;

      if (cover) {
        const bucket = "covers";
        const path = `${slug}/${Date.now()}-${(coverFilename || "cover").replace(/\s+/g, "-")}`;

        const { data: uploadRes, error: uploadErr } = await supabase.storage
          .from(bucket)
          .upload(path, cover, {
            contentType: coverMimetype,
            upsert: true,
          });

        if (uploadErr) {
          return res.status(500).json({ error: uploadErr.message });
        }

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

      if (error) {
        return res.status(500).json({ error: error.message });
      }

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
      return res.status(201).json(payload);
    } else if (method === "DELETE" && isWorksPath) {
      const adminSecret = ADMIN_SECRET;
      const provided = (req.headers["x-admin-secret"] || "").trim();

      if (adminSecret && provided !== adminSecret) {
        return res.status(401).json({ error: "Contraseña de administración incorrecta" });
      }

      const idMatch = path.match(/\/(.+)$/);
      const id = idMatch ? decodeURIComponent(idMatch[1]) : null;

      if (!id) {
        return res.status(400).json({ error: "id requerido" });
      }

      const { data: row, error: fetchErr } = await supabase
        .from("works")
        .select("id, slug")
        .eq("id", id)
        .maybeSingle();

      if (fetchErr) {
        return res.status(500).json({ error: fetchErr.message });
      }

      if (!row) {
        return res.status(404).json({ error: "Not found" });
      }

      const { error: delErr } = await supabase.from("works").delete().eq("id", id);

      if (delErr) {
        return res.status(500).json({ error: delErr.message });
      }

      const bucket = "covers";
      try {
        const { data: files, error: listErr } = await supabase.storage.from(bucket).list(row.slug);
        if (!listErr && Array.isArray(files) && files.length) {
          const toRemove = files.map((f: any) => `${row.slug}/${f.name}`);
          await supabase.storage.from(bucket).remove(toRemove);
        }
      } catch {}

      return res.status(204).end();
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (error: any) {
    console.error("Error:", error);
    return res.status(500).json({ error: error.message || "Internal server error" });
  }
};
