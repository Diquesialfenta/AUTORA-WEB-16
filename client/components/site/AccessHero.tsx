import { cn } from "@/lib/utils";

const HERO_IMAGE_URL =
  "https://cdn.builder.io/api/v1/image/assets%2F58fecd05dc9849ca8fcb8f4de7090f91%2Fae1280ffe3f34fd4bd827c4e450ea776?format=webp&width=1200";

type AccessHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageAlt: string;
  className?: string;
};

export function AccessHero({ eyebrow, title, description, imageAlt, className }: AccessHeroProps) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(1100px_540px_at_70%_40%,hsl(var(--primary)/0.18),transparent)]" />
        <div className="absolute -top-20 -left-24 h-72 w-72 rounded-full bg-primary/25 blur-3xl" aria-hidden />
        <div className="absolute bottom-0 right-[-10%] h-80 w-80 rounded-full bg-accent/15 blur-3xl" aria-hidden />
      </div>
      <div className="container grid gap-10 py-14 md:grid-cols-[minmax(0,1fr)_420px] md:py-20 items-center">
        <div className="space-y-4">
          <p className="inline-flex items-center rounded-full bg-secondary/60 px-4 py-1 text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
            {eyebrow}
          </p>
          <h1 className="font-brand text-4xl sm:text-5xl md:text-6xl leading-tight max-w-2xl">
            {title}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl">
            {description}
          </p>
        </div>
        <figure className="relative">
          <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-br from-primary/25 via-transparent to-accent/25 blur-2xl" aria-hidden />
          <div className="relative overflow-hidden rounded-[28px] ring-2 ring-primary/40 shadow-glow-pink">
            <img src={HERO_IMAGE_URL} alt={imageAlt} className="h-full w-full object-cover" />
          </div>
          <figcaption className="mt-4 text-xs uppercase tracking-[0.35em] text-muted-foreground">
            Referencia visual de plataformas
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
