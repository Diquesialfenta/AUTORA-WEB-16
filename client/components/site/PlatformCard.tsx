import { useId } from "react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

type PlatformCardProps = {
  name: string;
  description: string;
  url: string;
  highlights?: string[];
  accent?: string;
  iconUrl?: string;
  iconAlt?: string;
};

export function PlatformCard({ name, description, url, highlights, accent, iconUrl, iconAlt }: PlatformCardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const initials = getInitials(name);
  const hasIcon = Boolean(iconUrl);

  return (
    <li className="h-full" role="listitem">
      <article className="flex h-full flex-col justify-between rounded-3xl bg-card/80 p-6 ring-1 ring-inset ring-border shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary/40 focus-within:-translate-y-0.5 focus-within:shadow-lg focus-within:ring-primary/60">
        <div className="flex items-start gap-4">
          <div
            aria-hidden
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-base font-semibold uppercase text-foreground/80 ring-1 ring-inset ring-border/70",
              accent ?? "from-primary/15 via-secondary/60 to-accent/20",
              hasIcon ? "p-1" : undefined
            )}
          >
            {hasIcon ? (
              <div className="flex h-full w-full items-center justify-center rounded-xl bg-card">
                <img src={iconUrl} alt={iconAlt ?? `Logo de ${name}`} className="h-7 w-7 object-contain" loading="lazy" />
              </div>
            ) : (
              initials
            )}
          </div>
          <div>
            <h3 id={titleId} className="text-lg font-semibold leading-tight">
              {name}
            </h3>
            <p id={descriptionId} className="mt-2 text-sm text-muted-foreground">
              {description}
            </p>
            {highlights?.length ? (
              <ul className="mt-4 flex flex-wrap gap-2" role="list">
                {highlights.map((item) => (
                  <li key={item} className="rounded-full bg-secondary px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground ring-1 ring-inset ring-border">
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow-pink transition hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-labelledby={`${titleId} ${descriptionId}`}
        >
          Visitar plataforma
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </article>
    </li>
  );
}

function getInitials(value: string) {
  const words = value.trim().split(/\s+/);
  if (!words.length) {
    return "";
  }
  if (words.length === 1) {
    return words[0]!.slice(0, 2);
  }
  return `${words[0]!.charAt(0)}${words[words.length - 1]!.charAt(0)}`;
}
