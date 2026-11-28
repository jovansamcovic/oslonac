import type { FeedItem } from "../model/types";

const at = (days: number, hour: number, minute = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();

/** DEMO PODACI. Kad BE bude gotov: `await getFeed({ cursor })` (paginacija). */
export const getMockFeed = (): FeedItem[] => [
  {
    id: "f-post-1",
    kind: "post",
    authorSlug: "milica-jankovic",
    publishedAt: hoursAgo(2),
    cover: {
      tone: "sage",
      kicker: { sr: "Anksioznost", en: "Anxiety" },
      headline: {
        sr: "Anksioznost nije slabost. To je alarm koji je zaboravio da se ugasi.",
        en: "Anxiety isn't weakness. It's an alarm that forgot to switch off.",
      },
      footnote: { sr: "Tri vežbe za smirivanje →", en: "Three calming exercises →" },
    },
    captionShort: {
      sr: "Kada telo reaguje kao da je opasnost tu, a nje nema, ne znači da nešto nije u redu sa tobom.",
      en: "When your body reacts as if danger is here and it isn't, it doesn't mean something is wrong with you.",
    },
    caption: {
      sr: "Kada telo reaguje kao da je opasnost tu, a nje nema, ne znači da nešto nije u redu sa tobom. Probaj disanje 4-7-8, imenovanje pet stvari koje vidiš i kratku šetnju bez telefona. Ako se alarm pali često, javi se — razgovor pomaže.",
      en: "When your body reacts as if danger is here and it isn't, it doesn't mean something is wrong with you. Try 4-7-8 breathing, naming five things you can see and a short walk without your phone. If the alarm goes off often, reach out — talking helps.",
    },
  },
  {
    id: "f-event-1",
    kind: "event",
    authorSlug: "ana-minatovic",
    publishedAt: hoursAgo(5),
    cover: {
      tone: "navy",
      kicker: { sr: "Webinar · online", en: "Webinar · online" },
      headline: { sr: "Narcisizam: kako ga prepoznati u bliskim odnosima", en: "Narcissism: how to recognise it in close relationships" },
      footnote: { sr: "Ana Minatović", en: "Ana Minatović" },
    },
    startsAt: at(12, 19),
    format: "online",
    place: { sr: "Zoom, link stiže posle prijave", en: "Zoom, link sent after sign-up" },
    price: null,
    captionShort: {
      sr: "Kako izgleda manipulacija iznutra i zašto je tako teško videti je dok si u odnosu.",
      en: "What manipulation looks like from the inside and why it's so hard to see while you're in it.",
    },
    caption: {
      sr: "Kako izgleda manipulacija iznutra i zašto je tako teško videti je dok si u odnosu. Pričaćemo o znacima, postavljanju granica i oporavku. Na kraju pitanja uživo — anonimno, preko četa.",
      en: "What manipulation looks like from the inside and why it's so hard to see while you're in it. We'll talk about signs, setting boundaries and recovery. Live Q&A at the end — anonymous, via chat.",
    },
  },
  {
    id: "f-exercise-1",
    kind: "exercise",
    authorSlug: "milica-jankovic",
    publishedAt: hoursAgo(9),
    title: { sr: "Dnevnik brige, 10 minuta uveče", en: "Worry journal, 10 minutes each evening" },
    steps: {
      sr: [
        "Zapiši sve što te danas brine.",
        "Pored svake brige napiši: mogu li sutra nešto da uradim?",
        "Ako ne mogu — zatvori svesku do sutra.",
      ],
      en: [
        "Write down everything that worried you today.",
        "Next to each worry write: can I do something about it tomorrow?",
        "If not — close the notebook until tomorrow.",
      ],
    },
    captionShort: { sr: "Probaj sedam dana zaredom.", en: "Try it seven days in a row." },
    caption: {
      sr: "Probaj sedam dana zaredom. Cilj nije da brige nestanu, nego da dobiju svoje vreme i mesto, a ne celo veče.",
      en: "Try it seven days in a row. The goal isn't to make worries disappear, but to give them their own time and place instead of the whole evening.",
    },
  },
  {
    id: "f-group-1",
    kind: "group",
    authorSlug: "ana-stojanovic",
    publishedAt: hoursAgo(20),
    cover: {
      tone: "teal",
      kicker: { sr: "Grupni razgovor · besplatno", en: "Group session · free" },
      headline: { sr: "Ispitna anksioznost", en: "Exam anxiety" },
      footnote: { sr: "4 susreta, petkom", en: "4 meetings, on Fridays" },
    },
    startsAt: at(6, 19),
    format: "in-person",
    place: { sr: "Uživo, Centar", en: "In person, city centre" },
    price: null,
    spotsLeft: 2,
    spotsTotal: 8,
    meetings: 4,
    captionShort: {
      sr: "Mala grupa za studente i srednjoškolce kojima ispiti oduzimaju san.",
      en: "A small group for students whose exams are keeping them up at night.",
    },
    caption: {
      sr: "Mala grupa za studente i srednjoškolce kojima ispiti oduzimaju san. Četiri susreta, svakog petka. Ne moraš da pričaš ako ne želiš — dovoljno je da dođeš.",
      en: "A small group for students whose exams are keeping them up at night. Four meetings, every Friday. You don't have to talk if you don't want to — just come.",
    },
  },
  {
    id: "f-reminder-1",
    kind: "reminder",
    authorSlug: "jelena-markovic",
    publishedAt: hoursAgo(26),
    title: { sr: "Deset minuta napolju, bez telefona.", en: "Ten minutes outside, no phone." },
    captionShort: { sr: "Samo hodaj i primećuj.", en: "Just walk and notice." },
    caption: {
      sr: "Samo hodaj i primećuj: zvuke, boje, temperaturu vazduha. Ništa ne mora da bude produktivno.",
      en: "Just walk and notice: sounds, colours, the temperature of the air. Nothing has to be productive.",
    },
  },
  {
    id: "f-group-2",
    kind: "group",
    authorSlug: "stefan-ilic",
    publishedAt: hoursAgo(30),
    cover: {
      tone: "sand",
      kicker: { sr: "Grupni razgovor · plaćeno", en: "Group session · paid" },
      headline: { sr: "Roditelji tinejdžera: kako ostati blizu", en: "Parents of teenagers: how to stay close" },
      footnote: { sr: "6 susreta · do 10 roditelja", en: "6 meetings · up to 10 parents" },
    },
    startsAt: at(10, 18),
    format: "in-person",
    place: { sr: "Uživo, Aerodrom", en: "In person, Aerodrom" },
    price: 1500,
    spotsLeft: 4,
    spotsTotal: 10,
    meetings: 6,
    captionShort: {
      sr: "Za roditelje koji osećaju da su izgubili kontakt sa detetom.",
      en: "For parents who feel they've lost touch with their child.",
    },
    caption: {
      sr: "Za roditelje koji osećaju da su izgubili kontakt sa detetom. Radimo na razgovoru bez svađe, granicama i poverenju. Grupa se zatvara posle prvog susreta.",
      en: "For parents who feel they've lost touch with their child. We work on talking without fighting, boundaries and trust. The group closes after the first meeting.",
    },
  },
  {
    id: "f-post-2",
    kind: "post",
    authorSlug: "jelena-markovic",
    publishedAt: hoursAgo(50),
    cover: {
      tone: "lilac",
      kicker: { sr: "Tugovanje", en: "Grief" },
      headline: { sr: "Tuga nema rok trajanja. Ima samo različite oblike.", en: "Grief has no expiry date. Only different shapes." },
      footnote: { sr: "O gubitku, bez žurbe", en: "On loss, without rushing" },
    },
    captionShort: { sr: "Nije potrebno da „preboliš“ do nekog datuma.", en: "You don't need to \"get over it\" by a certain date." },
    caption: {
      sr: "Nije potrebno da „preboliš“ do nekog datuma. Tuga se menja: nekad je talas, nekad tiha senka. Dozvoli sebi oba.",
      en: "You don't need to \"get over it\" by a certain date. Grief changes: sometimes it's a wave, sometimes a quiet shadow. Allow yourself both.",
    },
  },
  {
    id: "f-post-3",
    kind: "post",
    authorSlug: "nikola-pavlovic",
    publishedAt: hoursAgo(72),
    cover: {
      tone: "clay",
      kicker: { sr: "Izgaranje", en: "Burnout" },
      headline: { sr: "Odmor nije nagrada za završen posao. To je deo posla.", en: "Rest isn't a reward for finished work. It's part of the work." },
    },
    captionShort: { sr: "Tri znaka da ti treba pauza pre nego što telo kaže stop.", en: "Three signs you need a break before your body says stop." },
    caption: {
      sr: "Tri znaka da ti treba pauza pre nego što telo kaže stop: vikend više ne vraća energiju, sitnice te nerviraju i odlažeš stvari koje si nekad voleo/la.",
      en: "Three signs you need a break before your body says stop: weekends no longer restore you, small things irritate you, and you put off things you used to enjoy.",
    },
  },
];
