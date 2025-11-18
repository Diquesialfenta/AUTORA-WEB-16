import { AccessHero } from "@/components/site/AccessHero";
import { PlatformCard } from "@/components/site/PlatformCard";

const AUDIO_PLATFORMS = [
  {
    name: "Google Play Audiobooks",
    url: "https://play.google.com/store/search?q=kaida%20Sterling&c=books",
    description:
      "Descarga y escucha mis audiolibros desde la app de Google Play en Android, iOS o en la web.",
    highlights: ["Audiolibro", "Multidispositivo"],
    accent: "from-rose-200/70 via-white to-sky-100/70",
    iconUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdGMhhHmkFRQkVJ7IBPORFBCjAfvI40frc_A&s",
    iconAlt: "Logo de Google Play",
  },
  {
    name: "Audible",
    url: "https://www.amazon.com/s?k=Kaida+Sterling&i=audible&ref=dp_byline_sr_audible_1",
    description:
      "Disfruta de narraciones profesionales en Audible con sincronización entre dispositivos Amazon.",
    highlights: ["Audible", "Suscripción"],
    accent: "from-amber-200/80 via-orange-100/70 to-white",
    iconUrl: "https://www.pngitem.com/pimgs/m/1-12019_amazon-logo-wallpaper-small-amazon-logo-transparent-hd.png",
    iconAlt: "Logo de Audible",
  },
  {
    name: "Rakuten Kobo Audio",
    url: "https://www.kobo.com/es/es/search?query=kaida%20sterling&ac=1&acp=kaida%20sterling&ac.author=kaida%20sterling&sort=Temperature&fclanguages=es&pagenumber=1&fcmedia=AudioBook&ssid=mQqbe-FjK7RP2lZhW2DDM&sid=d79217fb-a5d1-47ee-ab21-124e2097f028",
    description:
      "Escucha con tu suscripción Kobo Plus o compra los títulos en formato audio descargable.",
    highlights: ["Suscripción", "Descarga"],
    accent: "from-purple-200/70 via-white to-emerald-100/60",
    iconUrl: "https://1000marcas.net/wp-content/uploads/2021/06/Kobo-logo.jpg",
    iconAlt: "Logo de Rakuten Kobo",
  },
  {
    name: "TuneIn",
    url: "https://tunein.com/radio/Retransmitir-Kaida-Sterling-a180602/",
    description:
      "Streaming continuo de mis audiolibros desde TuneIn, ideal para escuchar desde cualquier navegador o app.",
    highlights: ["Streaming", "Gratuito"],
    accent: "from-sky-200/70 via-white to-indigo-100/70",
    iconUrl: "https://tylersomers.com/wp-content/uploads/2018/04/tunein-logo-new.jpg",
    iconAlt: "Logo de TuneIn",
  },
  {
    name: "OverDrive",
    url: "https://www.overdrive.com/search?f-contentCreatorNames=Kaida%20Sterling",
    description:
      "Solicita mis títulos en tu biblioteca pública a través de las plataformas Libby y OverDrive.",
    highlights: ["Bibliotecas", "Préstamo digital"],
    accent: "from-emerald-200/70 via-white to-amber-100/70",
    iconUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA0XzvPTfSygsMs99YLh5d9CJuFSNXVTWiaA&s",
    iconAlt: "Logo de OverDrive",
  },
  {
    name: "Everand / Scribd",
    url: "https://es.everand.com/author/893157109/Kaida-Sterling",
    description:
      "Escucha en streaming o descarga offline con tu suscripción a Everand (Scribd).",
    highlights: ["Suscripción", "Offline"],
    accent: "from-cyan-200/70 via-white to-rose-100/70",
    iconUrl: "https://play-lh.googleusercontent.com/i6RqZKwmmgvCq8FGoGewoEDWYq8Q2ghi8gUnWLBlPHmYCyRM4bl39YZTAoHu7mzU8vN7",
    iconAlt: "Logo de Everand",
  },
  {
    name: "Barnes & Noble Audio (NOOK)",
    url: "https://www.barnesandnoble.com/s/Kaida%20Sterling",
    description:
      "Accede a los audiolibros desde NOOK Audiobooks, dentro del ecosistema Barnes & Noble.",
    highlights: ["NOOK", "Estados Unidos"],
    accent: "from-teal-200/70 via-white to-amber-100/60",
    iconUrl: "https://cdn.prod.website-files.com/64ea57571d50b02423c4505d/64fa2b142af6b7c046a3a9e9_barnes%20and%20noble%20logo.png",
    iconAlt: "Logo de Barnes & Noble",
  },
] as const;

const CONTACT_EMAIL = "sterlingkaida@gmail.com";

export default function Audiolibros() {
  return (
    <div>
      <AccessHero
        eyebrow="Audio"
        title="Dónde escuchar mis libros"
        description="Elige la plataforma que mejor se adapte a tu forma de escuchar historias. Todas las opciones ofrecen reproducción segura y accesible para disfrutar de mis audiolibros."
        imageAlt="Muestra gráfica de plataformas donde escuchar y leer audiolibros de Kaida Sterling"
      />

      <section className="container pb-16 md:pb-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <header>
              <h2 className="font-brand text-3xl sm:text-4xl">Plataformas de escucha</h2>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                Todas las tarjetas incluyen los formatos disponibles y si requieren suscripción. Haz clic para abrir cada servicio en una nueva pestaña.
              </p>
            </header>
            <ul className="mt-8 grid gap-6" role="list">
              {AUDIO_PLATFORMS.map((platform) => (
                <PlatformCard key={platform.name} {...platform} />
              ))}
            </ul>
          </div>

          <aside className="space-y-6 rounded-3xl bg-secondary/60 p-6 ring-1 ring-inset ring-border">
            <div>
              <h3 className="text-lg font-semibold">Disponibilidad en bibliotecas</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Además de las plataformas destacadas, mis audiolibros están presentes en catálogos profesionales como Baker & Taylor, Bibliotheca, Spotify, Spotify Legacy, Walmart, Audiobooks.com y otras redes de distribución. Solicítalos en tu biblioteca local si todavía no aparecen.
              </p>
            </div>
            <div className="rounded-2xl bg-background/80 p-5 ring-1 ring-inset ring-border">
              <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Contacto directo</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-3 block text-lg font-semibold text-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              <p className="mt-2 text-sm text-muted-foreground">
                Escríbeme para coordinar reseñas, clubes de escucha o distribución adicional en tu plataforma favorita.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
