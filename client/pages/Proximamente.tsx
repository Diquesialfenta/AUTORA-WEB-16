import CoverSlot from "@/components/obras/CoverSlot";
import { useQuery } from "@tanstack/react-query";
import { fetchWorks } from "@/lib/api";

export default function Proximamente() {
  const { data: works = [] } = useQuery({ queryKey: ["works"], queryFn: fetchWorks });
  const upcoming = getUpcoming(works);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_30%_10%,hsl(var(--primary)/0.22),transparent)]" />
        </div>
        <div className="container py-12 md:py-16">
          <h1 className="font-brand text-4xl sm:text-5xl">Próximamente</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Un adelanto de las novelas que verán la luz muy pronto. Guarda tus favoritas y vuelve para conocer su fecha exacta de publicación y portada definitiva.
          </p>
        </div>
      </section>

      <section className="container py-10 md:py-16">
        {upcoming.length === 0 ? (
          <div className="rounded-3xl bg-secondary/60 p-8 text-center ring-1 ring-inset ring-border">
            <p className="text-sm text-muted-foreground">No hay obras programadas por ahora. Vuelve en breve.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((w) => (
              <div key={w.slug} className="relative">
                <div className="absolute left-3 top-3 z-10 rounded-full bg-accent px-2 py-1 text-[11px] font-semibold text-accent-foreground shadow-sm">
                  Próximamente
                </div>
                <CoverSlot {...w} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function getUpcoming(works: Array<{ slug: string; title: string; genre: string; date: string; synopsis: string; coverUrl?: string | null }>) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return works
    .filter((w) => {
      const d = new Date(w.date);
      if (!(d instanceof Date) || isNaN(d.getTime())) return false;
      d.setHours(0, 0, 0, 0);
      return d.getTime() > today.getTime();
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}
