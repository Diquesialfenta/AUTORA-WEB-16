import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export default function AdminObras() {
  const qc = useQueryClient();
  const [secret, setSecret] = useState("");
  const [title, setTitle] = useState("");
  const [synopsis, setSynopsis] = useState("");
  const [date, setDate] = useState("");
  const [genre, setGenre] = useState("");
  const [links, setLinks] = useState<Array<{ label: string; url: string }>>([]);
  const [cover, setCover] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<"published" | "upcoming">("published");

  const { data: works = [] } = useQuery({ queryKey: ["works"], queryFn: async () => {
    const res = await fetch("/api/works");
    if (!res.ok) throw new Error("Error al cargar obras");
    const data = await res.json();
    return data.items as Array<{ id: string; title: string; date: string; genre: string; slug: string }>;
  }});

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/works/${encodeURIComponent(id)}`, { method: "DELETE", headers: { "x-admin-secret": secret } });
      if (!res.ok) {
        if (res.status === 401) throw new Error("Contraseña de administración incorrecta");
        let msg = `Error ${res.status}`;
        try {
          const data = await res.clone().json();
          msg = (data && (data.error || data.message)) || msg;
        } catch {
          try { msg = await res.text(); } catch {}
        }
        throw new Error(msg || "Error al eliminar obra");
      }
      return {} as const;
    },
    onSuccess: () => {
      setMessage("Obra eliminada correctamente");
      qc.invalidateQueries({ queryKey: ["works"] });
    },
    onError: (e: any) => setMessage(e?.message || "Error"),
  });

  const mutation = useMutation({
    mutationFn: async () => {
      // Basic validation to align with "Próximamente": if upcoming, date must be future
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const d = new Date(date);
      d.setHours(0, 0, 0, 0);
      if (status === "upcoming" && (!date || isNaN(d.getTime()) || d.getTime() <= today.getTime())) {
        throw new Error("Para 'Próximamente', la fecha debe ser futura.");
      }

      const fd = new FormData();
      fd.append("title", title);
      fd.append("synopsis", synopsis);
      fd.append("date", date);
      fd.append("genre", genre);
      if (links.length) fd.append("purchaseLinks", JSON.stringify(links));
      if (cover) fd.append("cover", cover);
      const res = await fetch("/api/works", { method: "POST", headers: { "x-admin-secret": secret }, body: fd });
      if (!res.ok) {
        if (res.status === 401) throw new Error("Contraseña de administración incorrecta");
        let msg = `Error ${res.status}`;
        try {
          const data = await res.clone().json();
          msg = (data && (data.error || data.message)) || msg;
        } catch {
          try { msg = await res.text(); } catch {}
        }
        throw new Error(msg || "Error al crear obra");
      }
      const json = await res.json();
      return json;
    },
    onSuccess: () => {
      setMessage("Obra creada correctamente");
      setTitle("");
      setSynopsis("");
      setDate("");
      setGenre("");
      setLinks([]);
      setCover(null);
      setStatus("published");
      qc.invalidateQueries({ queryKey: ["works"] });
    },
    onError: (e: any) => setMessage(e?.message || "Error"),
  });

  return (
    <div className="container py-10 md:py-16">
      <h1 className="font-brand text-3xl md:text-4xl">Administrar obras</h1>
      <p className="mt-2 text-sm text-muted-foreground">Solo tú puedes crear obras. Introduce tu contraseña de administración para publicar.</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setMessage(null);
          mutation.mutate();
        }}
        className="mt-8 grid max-w-2xl gap-4"
      >
        <div>
          <label className="block text-sm font-medium">Contraseña de administración</label>
          <input type="password" placeholder="Introduce tu contraseña" value={secret} onChange={(e) => setSecret(e.target.value)} required className="mt-1 w-full rounded-md border bg-background p-2 ring-1 ring-inset ring-border" />
        </div>
        <div>
          <label className="block text-sm font-medium">Título</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required className="mt-1 w-full rounded-md border bg-background p-2 ring-1 ring-inset ring-border" />
        </div>
        <div>
          <label className="block text-sm font-medium">Sinopsis</label>
          <textarea value={synopsis} onChange={(e) => setSynopsis(e.target.value)} required rows={5} className="mt-1 w-full rounded-md border bg-background p-2 ring-1 ring-inset ring-border" />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium">Fecha de publicación</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="mt-1 w-full rounded-md border bg-background p-2 ring-1 ring-inset ring-border" />
          </div>
          <div>
            <label className="block text-sm font-medium">Estado</label>
            <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="mt-1 w-full rounded-md border bg-background p-2 ring-1 ring-inset ring-border">
              <option value="published">Publicada</option>
              <option value="upcoming">Próximamente</option>
            </select>
          </div>
          <div className="sm:col-span-1 sm:col-start-3 text-xs text-muted-foreground self-end">
            {status === "upcoming" ? "Se mostrará en 'Próximamente'. Usa una fecha futura." : "Se mostrará en 'Obras' si la fecha es hoy o anterior."}
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium">Género</label>
            <select value={genre} onChange={(e) => setGenre(e.target.value)} required className="mt-1 w-full rounded-md border bg-background p-2 ring-1 ring-inset ring-border">
              <option value="">Selecciona género</option>
              <option value="Romántica histórica">Romántica histórica</option>
              <option value="Romántica suspense">Romántica suspense</option>
              <option value="Romántica contemporánea">Romántica contemporánea</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Portada (imagen)</label>
          <input type="file" accept="image/*" onChange={(e) => setCover(e.target.files?.[0] || null)} className="mt-1 w-full text-sm" />
        </div>
        <LinksEditor links={links} setLinks={setLinks} />
        <div className="flex items-center gap-3">
          <button type="submit" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow-pink disabled:opacity-50" disabled={mutation.isPending}>
            {mutation.isPending ? "Publicando..." : "Publicar obra"}
          </button>
          {message && <span className="text-sm text-muted-foreground">{message}</span>}
        </div>
      </form>
      <hr className="my-10" />
      <section className="max-w-3xl">
        <h2 className="font-brand text-2xl md:text-3xl">Obras creadas</h2>
        <p className="mt-2 text-sm text-muted-foreground">Elimina cualquier obra de forma permanente.</p>
        <ul className="mt-4 divide-y rounded-2xl border">
          {works.map((w) => (
            <li key={w.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium">{w.title}</p>
                <p className="text-xs text-muted-foreground">{w.genre} · {w.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="rounded-md px-3 py-2 text-sm ring-1 ring-inset ring-border hover:bg-secondary"
                  onClick={() => {
                    if (!secret) { setMessage("Introduce la contraseña de administración"); return; }
                    const ok = window.confirm(`¿Eliminar "${w.title}"? Esta acción no se puede deshacer.`);
                    if (!ok) return;
                    deleteMutation.mutate(w.id);
                  }}
                  disabled={deleteMutation.isPending}
                >
                  {deleteMutation.isPending ? "Eliminando..." : "Eliminar"}
                </button>
              </div>
            </li>
          ))}
          {works.length === 0 && (
            <li className="p-6 text-sm text-muted-foreground">Aún no hay obras creadas.</li>
          )}
        </ul>
      </section>
    </div>
  );
}

function LinksEditor({ links, setLinks }: { links: Array<{ label: string; url: string }>; setLinks: (v: Array<{ label: string; url: string }>) => void }) {
  const [label, setLabel] = useState("");
  const [url, setUrl] = useState("");
  return (
    <div>
      <label className="block text-sm font-medium">Enlaces de compra</label>
      <div className="mt-2 flex gap-2">
        <input placeholder="Tienda" value={label} onChange={(e) => setLabel(e.target.value)} className="w-40 rounded-md border bg-background p-2 ring-1 ring-inset ring-border" />
        <input placeholder="https://" value={url} onChange={(e) => setUrl(e.target.value)} className="flex-1 rounded-md border bg-background p-2 ring-1 ring-inset ring-border" />
        <button
          type="button"
          onClick={() => {
            if (!label || !url) return;
            setLinks([...links, { label, url }]);
            setLabel("");
            setUrl("");
          }}
          className="rounded-md bg-secondary px-3 py-2 text-sm ring-1 ring-inset ring-border"
        >
          Añadir
        </button>
      </div>
      {!!links.length && (
        <ul className="mt-2 grid gap-2">
          {links.map((l, i) => (
            <li key={i} className="flex items-center justify-between rounded-md border p-2 text-sm">
              <span>
                <strong>{l.label}:</strong> {l.url}
              </span>
              <button type="button" className="text-destructive" onClick={() => setLinks(links.filter((_, idx) => idx !== i))}>
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
