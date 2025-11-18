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

async function parseFormData(event: any): Promise<any> {
  const body = event.body;
  const isBase64 = event.isBase64Encoded;
  
  const buffer = isBase64 ? Buffer.from(body, "base64") : Buffer.from(body);
  const contentType = event.headers["content-type"] || "";
  
  if (!contentType.includes("multipart/form-data")) {
    return JSON.parse(body);
  }

  const boundary = contentType.split("boundary=")[1];
  if (!boundary) {
    throw new Error("Invalid multipart boundary");
  }

  const parts = buffer.toString().split(`--${boundary}`);
  const fields: any = {};
  let cover: Buffer | null = null;
  let coverMimetype = "";
  let coverFilename = "";

  for (const part of parts) {
    if (!part || part === "--\r\n" || part === "--") continue;

    const headerEnd = part.indexOf("\r\n\r\n");
    if (headerEnd === -1) continue;

    const headerSection = part.substring(0, headerEnd);
    let contentStart = headerEnd + 4;
    let contentEnd = part.length;

    if (part.endsWith("\r\n")) {
      contentEnd -= 2;
    }

    const content = part.substring(contentStart, contentEnd);

    const nameMatch = headerSection.match(/name="([^"]+)"/);
    const filenameMatch = headerSection.match(/filename="([^"]+)"/);
    const mimetypeMatch = headerSection.match(/Content-Type:\s*([^\r\n]+)/);

    if (!nameMatch) continue;

    const fieldName = nameMatch[1];

    if (filenameMatch) {
      cover = Buffer.from(content, isBase64 ? "binary" : "utf-8");
      coverFilename = filenameMatch[1];
      coverMimetype = mimetypeMatch ? mimetypeMatch[1] : "application/octet-stream";
    } else {
      fields[fieldName] = content;
    }
  }

  return { fields, cover, coverFilename, coverMimetype };
}

export default async (event: any, context: any) => {
  const method = event.httpMethod || "GET";
  const path = event.path;

  const setHeader = (headers: any, key: string, value: string) => {
    headers[key] = value;
  };

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  try {
    if (method === "GET") {
      const { data, error } = await supabase
        .from("works")
        .select("id, slug, title, synopsis, date:published_at, genre, cover_url, purchase_links, created_at")
        .order("created_at", { ascending: false });

      if (error) {
        return {
          statusCode: 500,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: error.message }),
        };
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
      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      };
    } else if (method === "POST") {
      const adminSecret = ADMIN_SECRET;
      const provided = (event.headers["x-admin-secret"] || "").trim();

      if (adminSecret && provided !== adminSecret) {
        return {
          statusCode: 401,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: "Contraseña de administración incorrecta" }),
        };
      }

      const { fields, cover, coverFilename, coverMimetype } = await parseFormData(event);

      const parsed = createSchema.safeParse(fields);
      if (!parsed.success) {
        return {
          statusCode: 400,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            error: parsed.error.issues.map((i) => i.message).join(", "),
          }),
        };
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
          return {
            statusCode: 400,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              error: "purchaseLinks debe ser JSON válido de [{label,url}]",
            }),
          };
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
          return {
            statusCode: 500,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ error: uploadErr.message }),
          };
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
        return {
          statusCode: 500,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: error.message }),
        };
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
      return {
        statusCode: 201,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      };
    } else if (method === "DELETE") {
      const adminSecret = ADMIN_SECRET;
      const provided = (event.headers["x-admin-secret"] || "").trim();

      if (adminSecret && provided !== adminSecret) {
        return {
          statusCode: 401,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: "Contraseña de administración incorrecta" }),
        };
      }

      const idMatch = path.match(/\/api\/works\/(.+)$/);
      const id = idMatch ? decodeURIComponent(idMatch[1]) : null;

      if (!id) {
        return {
          statusCode: 400,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: "id requerido" }),
        };
      }

      const { data: row, error: fetchErr } = await supabase
        .from("works")
        .select("id, slug")
        .eq("id", id)
        .maybeSingle();

      if (fetchErr) {
        return {
          statusCode: 500,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: fetchErr.message }),
        };
      }

      if (!row) {
        return {
          statusCode: 404,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: "Not found" }),
        };
      }

      const { error: delErr } = await supabase.from("works").delete().eq("id", id);

      if (delErr) {
        return {
          statusCode: 500,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: delErr.message }),
        };
      }

      const bucket = "covers";
      try {
        const { data: files, error: listErr } = await supabase.storage.from(bucket).list(row.slug);
        if (!listErr && Array.isArray(files) && files.length) {
          const toRemove = files.map((f: any) => `${row.slug}/${f.name}`);
          await supabase.storage.from(bucket).remove(toRemove);
        }
      } catch {}

      return {
        statusCode: 204,
        headers: {},
        body: "",
      };
    }

    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  } catch (error: any) {
    console.error("Error:", error);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: error.message || "Internal server error" }),
    };
  }
};
