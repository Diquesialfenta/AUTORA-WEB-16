export const WORK_CATEGORIES = [
  { id: "historica", label: "Romántica histórica" },
  { id: "suspense", label: "Romántica suspense" },
  { id: "contemporanea", label: "Romántica contemporánea" },
] as const;

export type WorkCategoryId = (typeof WORK_CATEGORIES)[number]["id"];

export type Work = {
  slug: string;
  title: string;
  genre: string;
  date: string;
  synopsis: string;
  category: WorkCategoryId;
};

export const WORKS: Work[] = [
  {
    slug: "juramentos-bajo-estrellas",
    title: "Juramentos bajo estrellas",
    genre: "Romántica histórica",
    date: "2016-05-01",
    synopsis:
      "Una promesa susurrada en otra época los une más allá del deber. Entre bailes, cartas y un secreto que podría cambiar líneas, dos almas se desafían al destino.",
    category: "historica",
  },
  {
    slug: "cartas-a-medianoche",
    title: "Cartas a medianoche",
    genre: "Romántica histórica",
    date: "2017-10-12",
    synopsis:
      "Un intercambio de cartas despierta un amor prohibido. Cuando el pasado sale a la luz, el honor y la lealtad tiemblan.",
    category: "historica",
  },
  {
    slug: "la-dama-del-rio",
    title: "La dama del río",
    genre: "Romántica histórica",
    date: "2018-03-27",
    synopsis:
      "Una joven salva a un desconocido de las aguas y encuentra un legado que la vincula a un linaje olvidado.",
    category: "historica",
  },
  {
    slug: "el-vals-de-1834",
    title: "El vals de 1834",
    genre: "Romántica histórica",
    date: "2019-11-08",
    synopsis:
      "En un salón iluminado por candelabros, dos miradas cambian la coreografía de toda una vida.",
    category: "historica",
  },
  {
    slug: "la-promesa-de-varsovia",
    title: "La promesa de Varsovia",
    genre: "Romántica histórica",
    date: "2021-02-14",
    synopsis:
      "Guerra, huida y un juramento que atraviesa fronteras para sobrevivir al invierno.",
    category: "historica",
  },
  {
    slug: "el-guardian-del-salon",
    title: "El guardián del salón",
    genre: "Romántica histórica",
    date: "2022-09-05",
    synopsis:
      "El hombre que observa desde la puerta esconde el secreto que puede liberar —o romper— un corazón.",
    category: "historica",
  },
  {
    slug: "el-eco-de-la-llave",
    title: "El eco de la llave",
    genre: "Romántica suspense",
    date: "2018-06-09",
    synopsis:
      "Una llave encontrada abre una puerta que nadie recuerda. Entre sospechas y silencios, dos desconocidos corren contra el reloj.",
    category: "suspense",
  },
  {
    slug: "la-ultima-habitacion",
    title: "La última habitación",
    genre: "Romántica suspense",
    date: "2019-01-22",
    synopsis:
      "Un hotel costero, una desaparición y un pacto que no admite testigos.",
    category: "suspense",
  },
  {
    slug: "silencio-de-cristal",
    title: "Silencio de cristal",
    genre: "Romántica suspense",
    date: "2020-07-17",
    synopsis:
      "El caso que hizo quebrarse a la detective vuelve con un nombre nuevo... y una segunda oportunidad.",
    category: "suspense",
  },
  {
    slug: "bajo-juramento",
    title: "Bajo juramento",
    genre: "Romántica suspense",
    date: "2021-12-02",
    synopsis:
      "Entre declaraciones y medias verdades, el amor se convierte en la única coartada creíble.",
    category: "suspense",
  },
  {
    slug: "la-sombra-en-el-muelle",
    title: "La sombra en el muelle",
    genre: "Romántica suspense",
    date: "2023-04-11",
    synopsis:
      "Un puerto envuelto en niebla, pasos a medianoche y un pasado que emerge del agua.",
    category: "suspense",
  },
  {
    slug: "nudo-ciego",
    title: "Nudo ciego",
    genre: "Romántica suspense",
    date: "2024-08-30",
    synopsis:
      "Cuando todo parece atado, una hebra suelta revela el crimen perfecto... y el sentimiento que lo deshace.",
    category: "suspense",
  },
  {
    slug: "neon-y-lluvia",
    title: "Neón y lluvia",
    genre: "Romántica contemporánea",
    date: "2017-04-05",
    synopsis:
      "Dos extraños se encuentran bajo un toldo en mitad de una tormenta. La ciudad brilla; sus historias, también.",
    category: "contemporanea",
  },
  {
    slug: "la-ciudad-que-no-duerme",
    title: "La ciudad que no duerme",
    genre: "Romántica contemporánea",
    date: "2018-09-20",
    synopsis:
      "Ambiciones cruzadas, un ascensor detenido y la conversación que cambia una década.",
    category: "contemporanea",
  },
  {
    slug: "besos-con-cafe",
    title: "Besos con café",
    genre: "Romántica contemporánea",
    date: "2019-02-14",
    synopsis:
      "Entre recetas y playlists compartidas, el amor aprende a hervir a fuego lento.",
    category: "contemporanea",
  },
  {
    slug: "coordenadas-de-tu-nombre",
    title: "Coordenadas de tu nombre",
    genre: "Romántica contemporánea",
    date: "2020-10-10",
    synopsis:
      "Un mapa, cuatro ciudades y una decisión que no cabe en un billete de avión.",
    category: "contemporanea",
  },
  {
    slug: "verano-en-lisboa",
    title: "Verano en Lisboa",
    genre: "Romántica contemporánea",
    date: "2022-06-21",
    synopsis:
      "Fados, miradores y una promesa hecha con sal en la piel.",
    category: "contemporanea",
  },
  {
    slug: "cuarenta-latidos",
    title: "Cuarenta latidos",
    genre: "Romántica contemporánea",
    date: "2023-03-03",
    synopsis:
      "Una carrera contrarreloj hacia el aeropuerto y un mensaje de voz que por fin dice la verdad.",
    category: "contemporanea",
  },
] satisfies Work[];

const CATEGORY_LABELS = WORK_CATEGORIES.reduce<Record<WorkCategoryId, string>>((acc, category) => {
  acc[category.id] = category.label;
  return acc;
}, {} as Record<WorkCategoryId, string>);

export const WORKS_BY_CATEGORY = WORK_CATEGORIES.reduce<Record<WorkCategoryId, Work[]>>((acc, category) => {
  acc[category.id] = WORKS.filter((work) => work.category === category.id);
  return acc;
}, {} as Record<WorkCategoryId, Work[]>);

export function getCategoryLabel(category: WorkCategoryId) {
  return CATEGORY_LABELS[category];
}

export function findWorkBySlug(slug: string) {
  return WORKS.find((work) => work.slug === slug);
}
