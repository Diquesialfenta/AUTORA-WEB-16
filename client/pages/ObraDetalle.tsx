import { Link, Navigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchWorkBySlug } from "@/lib/api";
import { WORK_CATEGORIES, getCategoryLabel, type WorkCategoryId } from "@/data/works";

export default function ObraDetalle() {
  const { slug } = useParams<{ slug: string }>();
  const { data: work, status } = useQuery({
    queryKey: ["work", slug],
    queryFn: async () => (slug ? fetchWorkBySlug(slug) : null),
  });

  if (status === "success" && !work) {
    return <Navigate to="/obras" replace />;
  }

  if (!work) {
    return null;
  }

  const publicationDate = formatDate(work.date);
  const categoryId = inferCategoryId(work.genre);
  const categoryLabel = getCategoryLabel(categoryId);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_30%_10%,hsl(var(--primary)/0.18),transparent)]" />
        </div>
        <div className="container grid gap-10 py-12 md:grid-cols-[minmax(0,1fr)_360px] md:py-16">
          <div className="space-y-6">
            <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground">
              <ul className="flex flex-wrap items-center gap-2" role="list">
                <li>
                  <Link to="/" className="hover:text-foreground">
                    Inicio
                  </Link>
                </li>
                <li aria-hidden>›</li>
                <li>
                  <Link to="/obras" className="hover:text-foreground">
                    Obras
                  </Link>
                </li>
                <li aria-hidden>›</li>
                <li className="font-medium text-foreground">{work.title}</li>
              </ul>
            </nav>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">{categoryLabel}</p>
              <h1 className="mt-2 font-brand text-4xl sm:text-5xl md:text-6xl leading-tight">
                {work.title}
              </h1>
            </div>

            <dl className="grid gap-4 rounded-3xl bg-secondary/60 p-6 ring-1 ring-inset ring-border sm:grid-cols-3">
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Género</dt>
                <dd className="mt-2 text-base font-semibold text-foreground">{work.genre}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Publicación</dt>
                <dd className="mt-2 text-base font-semibold text-foreground">{publicationDate}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Disponible en</dt>
                <dd className="mt-2 text-sm text-muted-foreground">
                  Consulta las plataformas de <Link to="/lectura" className="text-primary hover:underline">lectura</Link> o <Link to="/audiolibros" className="text-primary hover:underline">audio</Link> para adquirirla.
                </dd>
              </div>
            </dl>

            <div className="space-y-4">
              <h2 className="font-brand text-2xl">Sinopsis</h2>
              <p className="text-base leading-relaxed text-muted-foreground">{work.synopsis}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/obras"
                className="inline-flex items-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow-pink transition hover:scale-[1.02] active:scale-[0.98]"
              >
                Volver al listado
              </Link>
              <Link
                to={`/obras#categoria-${categoryId}`}
                className="inline-flex items-center rounded-full px-5 py-3 text-sm font-medium ring-1 ring-inset ring-border hover:bg-secondary transition"
              >
                Ver más de {categoryLabel}
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-br from-primary/25 via-transparent to-accent/25 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-[28px] bg-card/80 ring-2 ring-primary/40 shadow-glow-pink">
              <div className="aspect-[2/3] bg-[radial-gradient(900px_420px_at_50%_20%,hsl(var(--primary)/0.25),transparent)]" />
              {work.coverUrl ? (
                <img src={work.coverUrl} alt={`Portada de ${work.title}`} className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
                  <span className="text-xs uppercase tracking-[0.4em] text-muted-foreground/80">Portada en preparación</span>
                  <p className="max-w-[220px] text-sm text-muted-foreground">
                    Cuando la portada esté lista, aparecerá automáticamente en esta ficha.
                  </p>
                </div>
              )}
              <div className="absolute inset-4 rounded-2xl border-2 border-dashed border-foreground/15" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("es", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function inferCategoryId(genre: string): WorkCategoryId {
  if (genre === "Romántica histórica") return "historica";
  if (genre === "Romántica suspense") return "suspense";
  return "contemporanea";
}
