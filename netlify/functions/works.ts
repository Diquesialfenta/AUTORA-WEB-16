import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE!;

export default async (req: any, res: any) => {
  if (req.method === "GET") {
    try {
      const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE, {
        auth: { persistSession: false, autoRefreshToken: false },
      });

      const { data, error } = await supabase
        .from("works")
        .select("id, slug, title, synopsis, date:published_at, genre, cover_url, purchase_links, created_at")
        .order("created_at", { ascending: false });

      if (error) {
        return res.status(500).json({ error: error.message });
      }

      const items = (data ?? []).map((row: any) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        synopsis: row.synopsis,
        date: row.date,
        genre: row.genre,
        coverUrl: row.cover_url,
        purchaseLinks: row.purchase_links,
        createdAt: row.created_at,
      }));

      res.setHeader("Content-Type", "application/json");
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.status(200).json({ items });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
};
