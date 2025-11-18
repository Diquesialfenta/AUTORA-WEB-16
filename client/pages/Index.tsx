import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { useNavigate } from "react-router-dom";

const LOGO_URL =
  "https://cdn.builder.io/api/v1/image/assets%2F1e07f7a007ce46debac007bf01d7c40c%2F63f8cfeca53e415eb1312c14b7bfa7b1?format=webp&width=800";
const PORTRAIT_URL =
  "https://cdn.builder.io/api/v1/image/assets%2F1e07f7a007ce46debac007bf01d7c40c%2F489a43f32b184d4fba13aa95b401a496?format=webp&width=1200";

export default function Index() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_70%_30%,hsl(var(--primary)/0.20),transparent)]" />
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/25 blur-3xl animate-float-slow" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-accent/15 blur-3xl animate-float-slow" />
        </div>
        <div className="container grid gap-10 py-16 md:grid-cols-2 md:py-24 items-center">
          <div className="order-2 md:order-1">
            <div className="group relative mb-4 inline-flex items-center overflow-hidden rounded-full border border-white/40 bg-[linear-gradient(120deg,#fdebf2,#f8cfdd,#f3b3cb)] px-5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-rose-900 shadow-[0_15px_35px_rgba(243,179,203,0.35)] transition-transform hover:scale-[1.03]">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-[-30%] w-2/3 rounded-full bg-white/45 blur-2xl transition-all duration-700 ease-out group-hover:left-[55%]"
              />
              <span className="relative flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/60 text-rose-500 shadow-[0_0_12px_rgba(248,207,221,0.45)]">
                  ♡
                </span>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  {t.index.bienvenida}
                  <span className="hidden text-[10px] tracking-[0.28em] text-rose-500/80 sm:inline">
                    {t.index.bienvenidaCasa}
                  </span>
                </span>
              </span>
            </div>
            <h1 className="font-brand text-5xl leading-tight sm:text-6xl">
              <span className="tracking-wide">KAIDA</span>{" "}
              <span className="text-accent">STERLING</span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-prose">
              {t.index.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/obras")}
                className="inline-flex items-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow-pink hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
              >
                {t.nav.explorarObras}
              </button>
              <a
                href="#biografia"
                className="inline-flex items-center rounded-full px-5 py-3 text-sm font-medium ring-1 ring-inset ring-border hover:bg-secondary transition"
              >
                {t.nav.conocerMas}
              </a>
            </div>
          </div>

          <div className="relative order-1 md:order-2 flex items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-1 rounded-[34px] bg-gradient-to-br from-primary/30 via-transparent to-accent/30 blur-xl" />
              <img
                src={PORTRAIT_URL}
                alt="Retrato de Kaida Sterling"
                className="relative h-[420px] w-[420px] object-cover rounded-[28px] ring-2 ring-primary/40 shadow-glow-pink md:h-[520px] md:w-[520px] animate-float-slow"
              />
              <img
                src={LOGO_URL}
                alt="Logo Kaida Sterling"
                className="absolute -bottom-6 -left-6 h-20 w-20 rounded-full ring-2 ring-background shadow-xl bg-black/90 p-1"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BIOGRAFÍA */}
      <section id="biografia" className="container py-14 md:py-24">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-brand text-3xl sm:text-4xl">{t.index.biografia}</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              {t.index.biografiaIntro}
            </p>
            <div className="mt-6 rounded-2xl bg-secondary p-6 ring-1 ring-inset ring-border">
              <p className="text-sm text-muted-foreground">
                {t.index.biografiaText1}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                {t.index.biografiaText2}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                {t.index.biografiaText3}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                {t.index.biografiaText4}
              </p>
            </div>
          </div>

          <div className="md:col-span-7 md:pl-10">
            <figure className="rounded-3xl bg-card p-6 ring-1 ring-inset ring-border shadow-sm">
              <blockquote className="text-xl leading-relaxed md:text-2xl font-brand">
                {t.index.quote}
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                {t.index.quoteSource}
              </figcaption>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {t.index.testimonials.map((q: string, i: number) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-secondary p-5 ring-1 ring-inset ring-border"
                  >
                    <p className="text-sm leading-relaxed">✨ {q}</p>
                  </div>
                ))}
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* OPINIONES (anchor) */}
      <div id="opiniones" className="sr-only" aria-hidden="true" />

      {/* CONTACTO / NEWSLETTER */}
      <section id="contacto" className="relative py-16 md:py-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="container grid gap-8 md:grid-cols-2 items-center">
          <div>
            <h3 className="font-brand text-3xl">{t.index.contactoTitle}</h3>
            <p className="mt-3 text-muted-foreground">
              {t.index.contactoSubtitle}
            </p>
          </div>
          <form onSubmit={onSubmit} className="flex w-full max-w-xl gap-2">
            {submitted ? (
              <div className="rounded-xl bg-secondary px-4 py-3 text-sm text-foreground ring-1 ring-inset ring-border">
                {t.index.gracias}
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.index.email}
                  className="w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none ring-1 ring-inset ring-border focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-md hover:opacity-90 transition"
                >
                  {t.index.suscribirme}
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
