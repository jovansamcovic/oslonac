import type { AppNotification } from "../model/types";

/** Vremena su vezana za početak današnjeg dana, da bi „pročitano“ ostalo stabilno između rendera. */
const minutesAgo = (minutes: number) => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  return new Date(startOfDay.getTime() - minutes * 60_000).toISOString();
};

/**
 * DEMO PODACI — statična obaveštenja. Dinamična (zahtev poslat, stigao predlog, vaučer)
 * pravi widget iz lokalnog stanja. Kad BE bude gotov: `GET /notifications` + push.
 */
export const getMockNotifications = (): AppNotification[] => [
  {
    id: "n-attendance-1",
    kind: "attendance",
    createdAt: minutesAgo(3),
    actorSlug: "stefan-ilic",
    needsAttendance: true,
    title: { sr: "Sutra u 18:00", en: "Tomorrow at 18:00" },
    body: {
      sr: "imaš razgovor sa Stefanom Ilićem, uživo na Aerodromu. Dolaziš? Ako ne možeš, termin ide nekom drugom.",
      en: "you have a session with Stefan Ilić, in person at Aerodrom. Are you coming? If you can't, the slot goes to someone else.",
    },
  },
  {
    id: "n-event-1",
    kind: "event",
    createdAt: minutesAgo(60 * 20),
    actorSlug: "ana-minatovic",
    title: { sr: "Ana Minatović", en: "Ana Minatović" },
    body: {
      sr: "organizuje webinar „Narcisizam: kako ga prepoznati u bliskim odnosima“.",
      en: "is hosting the webinar \"Narcissism: how to recognise it in close relationships\".",
    },
    href: "/",
    action: { sr: "Pogledaj", en: "View" },
  },
  {
    id: "n-group-1",
    kind: "group",
    createdAt: minutesAgo(60 * 26),
    actorSlug: "ana-stojanovic",
    title: { sr: "Grupa „Ispitna anksioznost“", en: "\"Exam anxiety\" group" },
    body: { sr: "ima još 2 slobodna mesta. Prvi susret je u petak.", en: "has 2 spots left. The first meeting is on Friday." },
    href: "/",
    action: { sr: "Pogledaj", en: "View" },
  },
  {
    id: "n-post-1",
    kind: "post",
    createdAt: minutesAgo(60 * 50),
    actorSlug: "jelena-markovic",
    title: { sr: "Jelena Marković", en: "Jelena Marković" },
    body: { sr: "je objavila novu objavu o tugovanju.", en: "published a new post about grief." },
    href: "/",
  },
];
