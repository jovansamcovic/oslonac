import type { GroupTopic } from "../model/types";

const inDays = (days: number, hour: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

/** DEMO PODACI. Kada BE bude gotov: `await getGroupTopics()`. */
export const getMockGroupTopics = (): GroupTopic[] => [
  {
    id: "g1",
    title: { sr: "Ispitna anksioznost", en: "Exam anxiety" },
    description: {
      sr: "Za studente kojima je pred ispitni rok teško da spavaju, uče i dišu normalno.",
      en: "For students who struggle to sleep, study and breathe normally before exams.",
    },
    category: "studies",
    interested: 9,
    threshold: 6,
    status: "scheduled",
    facilitatorSlug: "ana-stojanovic",
    firstMeeting: inDays(6, 18),
  },
  {
    id: "g2",
    title: { sr: "Život posle gubitka roditelja", en: "Life after losing a parent" },
    description: {
      sr: "Mesto da se priča o tuzi sa ljudima koji razumeju kako je.",
      en: "A place to talk about grief with people who know what it's like.",
    },
    category: "grief",
    interested: 5,
    threshold: 6,
    status: "gathering",
  },
  {
    id: "g3",
    title: { sr: "Izgaranje na poslu", en: "Burnout at work" },
    description: {
      sr: "Kada posao uzima više nego što daje — kako postaviti granice.",
      en: "When work takes more than it gives — how to set boundaries.",
    },
    category: "burnout",
    interested: 7,
    threshold: 6,
    status: "forming",
    facilitatorSlug: "nikola-pavlovic",
  },
  {
    id: "g4",
    title: { sr: "Novi u gradu", en: "New in town" },
    description: {
      sr: "Za one koji su se skoro doselili u Kragujevac i još traže svoje ljude.",
      en: "For people who recently moved to Kragujevac and are still finding their people.",
    },
    category: "loneliness",
    interested: 3,
    threshold: 6,
    status: "gathering",
  },
  {
    id: "g5",
    title: { sr: "Roditelji tinejdžera", en: "Parents of teenagers" },
    description: {
      sr: "Razmena iskustava i podrška kada komunikacija kod kuće zapne.",
      en: "Sharing experiences and support when communication at home gets stuck.",
    },
    category: "parenting",
    interested: 4,
    threshold: 6,
    status: "gathering",
  },
];
