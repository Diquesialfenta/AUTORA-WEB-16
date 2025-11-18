import { Link } from "react-router-dom";

export type CoverSlotProps = {
  slug: string;
  title: string;
  genre: string;
  date: string;
  synopsis: string;
  coverUrl?: string | null;
};

export default function CoverSlot({ slug, title, genre, date, synopsis, coverUrl }: CoverSlotProps) {
  return (
    <Link
      to={`/obras/${slug}`}
      className="group block h-full focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      aria-label={`Abrir detalles de ${title}`}
    >
      <article className="relative h-full overflow-hidden rounded-3xl bg-card/80 ring-1 ring-inset ring-border shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary/40">
        <div className="relative">
          <div className="aspect-[2/3] bg-[radial-gradient(700px_340px_at_50%_20%,hsl(var(--primary)/0.18),transparent)]" />
          {coverUrl ? (
            <img src={coverUrl} alt={`Portada de ${title}`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          ) : null}
          <div className="absolute inset-3 rounded-xl border-2 border-dashed border-foreground/10" />
          {!coverUrl && (
            <div className="absolute inset-0 flex items-end p-3">
              <span className="text-[11px] font-medium text-muted-foreground/90">Portada aquí</span>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-base font-semibold leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
            <span className="rounded-full bg-secondary px-2 py-0.5 ring-1 ring-inset ring-border">{genre}</span>
            <span className="rounded-full bg-secondary px-2 py-0.5 ring-1 ring-inset ring-border">Publicación: {date}</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{synopsis}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
            Ver ficha completa
            <span aria-hidden>→</span>
          </span>
        </div>
      </article>
    </Link>
  );
}
