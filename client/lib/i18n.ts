export type Language = "es" | "en";

export const translations = {
  es: {
    // Navigation
    nav: {
      biografia: "Biografía",
      obras: "Obras",
      proximamente: "Próximamente",
      lectura: "Lectura",
      audiolibros: "Audiolibros",
      explorarObras: "Explorar obras",
      conocerMas: "Conocer más",
    },
    // Index Page
    index: {
      bienvenida: "Bienvenida",
      bienvenidaCasa: "a la casa de Kaida",
      heading: "KAIDA STERLING",
      subtitle:
        "Bienvenidos al rincón donde las palabras no se quedan quietas. Yo soy Kaida Sterling, y aquí no prometo verdades absolutas, pero sí emociones que tal vez os sacudan más de lo previsto. Pasad, poneos cómodos… y cuidado: en cualquier página podéis perder el corazón.",
      biografia: "Biografía",
      biografiaIntro:
        "Un viaje entre imaginación, lealtad y destinos que cambian.",
      biografiaText1:
        "Desde niña descubrí que mi imaginación tenía más fuerza que la realidad que me rodeaba. Cuando el entorno me resultaba áspero o distante, buscaba consuelo en universos inventados. Durante años pensé que aquello era una carga, que me apartaba de lo que se esperaba de mí, pero con el tiempo comprendí que era un don. Hoy convivo en paz con esa parte de mí y la abrazo como lo que realmente es: mi manera de estar en el mundo.",
      biografiaText2:
        "Nunca planifiqué dedicarme a la escritura. No hubo un día en el que decidiera convertirme en autora. Simplemente escribía porque me hacía feliz, porque me daba libertad, porque me sostenía. Fue una amiga quien me animó a mostrar mis textos y, hasta hoy, sigue siendo mi lectora más exigente y la primera en señalar lo que debo mejorar.",
      biografiaText3:
        "No sé qué me diferencia de otras escritoras, y en realidad no lo busco. Nunca me comparo. Solo deseo que quien me lea descubra algo irrepetible, porque cada obra es distinta a la anterior. Me gusta imaginar que quien se adentra en mis páginas nunca sabe adónde le llevará el viaje: puede encontrarse con una ciudad iluminada por neones, con un salón de 1834 o con un amor imposible que cambia destinos.",
      biografiaText4:
        "La creación de esta página web se debe a mi publicista, Evelyn. Yo no soy amiga de las redes sociales y mantengo TikTok casi por obligación; muchas veces solo lo utilizo para ver fragmentos de series. Sin embargo, sé que mis lectores merecen un espacio propio, un lugar donde encontrarme y donde mi trabajo esté a su alcance sin depender de algoritmos.",
      quote:
        '"Yo soy Kaida Sterling, y aquí no prometo verdades absolutas, pero sí emociones que tal vez os sacudan más de lo previsto."',
      quoteSource: "Mensaje de bienvenida",
      testimonials: [
        "Kaida Sterling no solo escribe historias de amor, crea mundos donde el lector se rinde sin condiciones.",
        "Su pluma es delicada y feroz al mismo tiempo; cada frase suya es un golpe directo al corazón.",
        "Leer a Kaida Sterling es recordar que la lealtad y la pasión pueden cambiar el destino.",
        "En cada novela logra algo casi imposible: hacer que el lector se sienta parte del secreto más íntimo de sus personajes.",
        "Sus historias tienen la fuerza de un juramento y la fragilidad de una caricia. Son inolvidables.",
      ],
      contactoTitle: "Recibe noticias y nuevos lanzamientos",
      contactoSubtitle:
        "Suscríbete para recibir avances, relatos inéditos y fechas de firma.",
      email: "Tu correo electrónico",
      suscribirme: "Suscribirme",
      gracias:
        "¡Gracias por suscribirte! Pronto recibirás noticias.",
    },
    // Obras Page
    obras: {
      explorarObras: "Explorar obras",
      description:
        "Descubre cada novela según su universo. Abre la ficha de la obra que te interese para leer la sinopsis completa, conocer su fecha de publicación y el género al que pertenece.",
      romHistorica: "Romántica histórica",
      romSuspense: "Romántica suspense",
      romContemporanea: "Romántica contemporánea",
      obrasDisponibles: "obras disponibles",
      obraDisponible: "obra disponible",
      verFicha: "Ver ficha completa",
    },
    // Proximamente Page
    proximamente: {
      title: "Próximamente",
      description:
        "Un adelanto de las novelas que verán la luz muy pronto. Guarda tus favoritas y vuelve para conocer su fecha exacta de publicación y portada definitiva.",
      proximamente: "Próximamente",
      noHay: "No hay obras programadas por ahora. Vuelve en breve.",
    },
    // ObraDetalle Page
    obraDetalle: {
      sinopsis: "Sinopsis",
      genero: "Género",
      fecha: "Fecha de publicación",
      enlaces: "Enlaces de compra",
      volver: "Volver a obras",
      publicacion: "Publicación",
    },
    // Lectura Page
    lectura: {
      title: "Lectura",
      description:
        "Descubre dónde puedes leer mis novelas en diferentes plataformas digitales.",
    },
    // Audiolibros Page
    audiolibros: {
      title: "Audio",
      dondePuedes:
        "Dónde escuchar mis libros",
      description:
        "Elige la plataforma que mejor se adapte a tu forma de escuchar historias. Todas las opciones ofrecen reproducción segura y accesible para disfrutar de mis audiolibros.",
      plataformas: "Plataformas de escucha",
      availableLibraries: "Disponibilidad en bibliotecas",
      contactoDirecto: "Contacto directo",
      infoLibraries:
        "Además de las plataformas destacadas, mis audiolibros están presentes en catálogos profesionales como Baker & Taylor, Bibliotheca, Spotify, Spotify Legacy, Walmart, Audiobooks.com y otras redes de distribución. Solicítalos en tu biblioteca local si todavía no aparecen.",
      escribeme:
        "Escríbeme para coordinar reseñas, clubes de escucha o distribución adicional en tu plataforma favorita.",
    },
    // Admin Obras
    admin: {
      titulo: "Administrar obras",
      descripcion:
        "Solo tú puedes crear obras. Introduce tu contraseña de administración para publicar.",
      password: "Contraseña de administración",
      passwordPlaceholder: "Introduce tu contraseña",
      obrasTitle: "Título",
      obrasSinopsis: "Sinopsis",
      fechaPublicacion: "Fecha de publicación",
      estado: "Estado",
      publicada: "Publicada",
      proximamente: "Próximamente",
      mostraraProximamente: "Se mostrará en 'Próximamente'. Usa una fecha futura.",
      mostraraObras: "Se mostrará en 'Obras' si la fecha es hoy o anterior.",
      genero: "Género",
      selectGenero: "Selecciona género",
      portada: "Portada (imagen)",
      enlaces: "Enlaces de compra",
      tienda: "Tienda",
      url: "https://",
      anadirEnlace: "Añadir",
      quitar: "Quitar",
      publicarObra: "Publicar obra",
      publicando: "Publicando...",
      obrasCreadas: "Obras creadas",
      elimina: "Elimina cualquier obra de forma permanente.",
      eliminar: "Eliminar",
      eliminando: "Eliminando...",
      sinObras: "Aún no hay obras creadas.",
      errorPassword: "Contraseña de administración incorrecta",
      futureDate: "Para 'Próximamente', la fecha debe ser futura.",
      obrasCreada: "Obra creada correctamente",
      obraEliminada: "Obra eliminada correctamente",
    },
    // NotFound
    notFound: {
      title: "Página no encontrada",
      description: "Lo sentimos, la página que buscas no existe.",
      volver: "Volver al inicio",
    },
    // Common
    common: {
      donde: "Donde las palabras no se quedan quietas.",
      loading: "Cargando…",
      derechos: "© 2025 Kaida Sterling. Todos los derechos reservados.",
    },
  },
  en: {
    // Navigation
    nav: {
      biografia: "About",
      obras: "Works",
      proximamente: "Coming Soon",
      lectura: "Reading",
      audiolibros: "Audiobooks",
      explorarObras: "Explore works",
      conocerMas: "Learn more",
    },
    // Index Page
    index: {
      bienvenida: "Welcome",
      bienvenidaCasa: "to Kaida's home",
      heading: "KAIDA STERLING",
      subtitle:
        "Welcome to the corner where words don't stay still. I am Kaida Sterling, and here I don't promise absolute truths, but emotions that may shake you more than expected. Come in, get comfortable… and be careful: on any page you might lose your heart.",
      biografia: "About",
      biografiaIntro:
        "A journey between imagination, loyalty, and destinies that change.",
      biografiaText1:
        "Since I was a child, I discovered that my imagination had more power than the reality surrounding me. When my surroundings felt harsh or distant, I sought comfort in invented universes. For years I thought it was a burden, something that separated me from what was expected of me, but over time I understood it was a gift. Today I live in peace with that part of me and embrace it for what it truly is: my way of being in the world.",
      biografiaText2:
        "I never planned to dedicate myself to writing. There was no day when I decided to become an author. I simply wrote because it made me happy, because it gave me freedom, because it sustained me. It was a friend who encouraged me to show my texts, and to this day, she remains my most demanding reader and the first to point out what I need to improve.",
      biografiaText3:
        "I don't know what sets me apart from other writers, and really, I don't seek it. I never compare myself. I only want whoever reads me to discover something unique, because each work is different from the last. I like to imagine that whoever enters my pages never knows where the journey will take them: they might find a city lit by neon, a 1834 salon, or an impossible love that changes destinies.",
      biografiaText4:
        "The creation of this website is thanks to my publicist, Evelyn. I'm not a fan of social media and I maintain TikTok almost out of obligation; most of the time I only use it to watch TV show clips. However, I know my readers deserve their own space, a place where they can find me and where my work is accessible without depending on algorithms.",
      quote:
        '"I am Kaida Sterling, and I don\'t promise absolute truths here, but emotions that may shake you more than expected."',
      quoteSource: "Welcome message",
      testimonials: [
        "Kaida Sterling doesn't just write love stories; she creates worlds where the reader surrenders unconditionally.",
        "Her pen is delicate and fierce at the same time; every phrase she writes is a direct blow to the heart.",
        "Reading Kaida Sterling is remembering that loyalty and passion can change destiny.",
        "In each novel she achieves something almost impossible: making the reader feel part of the most intimate secret of her characters.",
        "Her stories have the strength of an oath and the fragility of a caress. They are unforgettable.",
      ],
      contactoTitle: "Get news and new releases",
      contactoSubtitle:
        "Subscribe to receive previews, unpublished stories, and signing dates.",
      email: "Your email address",
      suscribirme: "Subscribe",
      gracias:
        "Thank you for subscribing! You'll hear from us soon.",
    },
    // Obras Page
    obras: {
      explorarObras: "Explore works",
      description:
        "Discover each novel according to its universe. Open the details of the work you're interested in to read the full synopsis, publication date, and genre.",
      romHistorica: "Historical Romance",
      romSuspense: "Suspense Romance",
      romContemporanea: "Contemporary Romance",
      obrasDisponibles: "available works",
      obraDisponible: "available work",
      verFicha: "View full details",
    },
    // Proximamente Page
    proximamente: {
      title: "Coming Soon",
      description:
        "A preview of novels that will see the light very soon. Save your favorites and come back to find out their exact publication date and final cover.",
      proximamente: "Coming Soon",
      noHay: "No works scheduled right now. Come back soon.",
    },
    // ObraDetalle Page
    obraDetalle: {
      sinopsis: "Synopsis",
      genero: "Genre",
      fecha: "Publication date",
      enlaces: "Purchase links",
      volver: "Back to works",
      publicacion: "Publication",
    },
    // Lectura Page
    lectura: {
      title: "Reading",
      description:
        "Discover where you can read my novels on different digital platforms.",
    },
    // Audiolibros Page
    audiolibros: {
      title: "Audio",
      dondePuedes: "Where to listen to my books",
      description:
        "Choose the platform that best suits your way of listening to stories. All options offer safe and accessible playback to enjoy my audiobooks.",
      plataformas: "Listening platforms",
      availableLibraries: "Library availability",
      contactoDirecto: "Direct contact",
      infoLibraries:
        "In addition to the featured platforms, my audiobooks are present in professional catalogs such as Baker & Taylor, Bibliotheca, Spotify, Spotify Legacy, Walmart, Audiobooks.com and other distribution networks. Request them at your local library if they don't appear yet.",
      escribeme:
        "Write me to coordinate reviews, listening clubs or additional distribution on your favorite platform.",
    },
    // Admin Obras
    admin: {
      titulo: "Manage works",
      descripcion:
        "Only you can create works. Enter your admin password to publish.",
      password: "Admin password",
      passwordPlaceholder: "Enter your password",
      obrasTitle: "Title",
      obrasSinopsis: "Synopsis",
      fechaPublicacion: "Publication date",
      estado: "Status",
      publicada: "Published",
      proximamente: "Coming Soon",
      mostraraProximamente: "Will be shown in 'Coming Soon'. Use a future date.",
      mostraraObras: "Will be shown in 'Works' if the date is today or earlier.",
      genero: "Genre",
      selectGenero: "Select genre",
      portada: "Cover (image)",
      enlaces: "Purchase links",
      tienda: "Store",
      url: "https://",
      anadirEnlace: "Add",
      quitar: "Remove",
      publicarObra: "Publish work",
      publicando: "Publishing...",
      obrasCreadas: "Created works",
      elimina: "Permanently delete any work.",
      eliminar: "Delete",
      eliminando: "Deleting...",
      sinObras: "No works created yet.",
      errorPassword: "Incorrect admin password",
      futureDate: "For 'Coming Soon', the date must be in the future.",
      obrasCreada: "Work created successfully",
      obraEliminada: "Work deleted successfully",
    },
    // NotFound
    notFound: {
      title: "Page not found",
      description: "Sorry, the page you're looking for doesn't exist.",
      volver: "Back to home",
    },
    // Common
    common: {
      donde: "Where words don't stay still.",
      loading: "Loading…",
      derechos: "© 2025 Kaida Sterling. All rights reserved.",
    },
  },
};
