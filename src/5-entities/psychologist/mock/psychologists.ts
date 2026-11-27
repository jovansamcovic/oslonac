import type { Psychologist } from "../model/types";

/**
 * DEMO PODACI — izmišljene osobe. Kad backend bude gotov:
 * `const psychologists = await getPsychologists()`.
 */
export const MOCK_PSYCHOLOGISTS: Psychologist[] = [
  {
    slug: "milica-jankovic",
    name: "Milica Janković",
    color: "#5E8C74",
    topics: ["anxiety", "stress", "self-esteem", "studies"],
    formats: ["online", "in-person"],
    approaches: ["KBT"],
    languages: ["Srpski", "English"],
    freeSlotsPerMonth: 4,
    sessionsHeld: 38,
    practicingSince: 2017,
    location: "Centar, Kragujevac",
    leadsGroups: true,
    content: {
      sr: {
        title: "Psihološkinja, KBT psihoterapeutkinja",
        summary: "Radi sa anksioznošću i stresom, posebno kod studenata i mladih zaposlenih.",
        bio: [
          "Diplomirala je psihologiju na Filozofskom fakultetu, a edukaciju iz kognitivno-bihejvioralne terapije završila je 2019.",
          "Veruje da prvi razgovor ne mora da bude savršen — dovoljno je da počne.",
        ],
        firstSession: "Na prvom susretu upoznajete se, razgovarate o tome šta vas muči i zajedno vidite da li vam ovakav način rada odgovara.",
      },
      en: {
        title: "Psychologist, CBT psychotherapist",
        summary: "Works with anxiety and stress, especially among students and young professionals.",
        bio: [
          "She studied psychology at the Faculty of Philosophy and completed her CBT training in 2019.",
          "She believes the first conversation doesn't have to be perfect — it just has to begin.",
        ],
        firstSession: "In the first session you get to know each other, talk about what's bothering you, and see together whether this way of working suits you.",
      },
    },
  },
  {
    slug: "stefan-ilic",
    name: "Stefan Ilić",
    color: "#C9785A",
    topics: ["relationships", "family", "parenting", "stress"],
    formats: ["in-person"],
    approaches: ["Sistemska porodična terapija"],
    languages: ["Srpski"],
    freeSlotsPerMonth: 3,
    sessionsHeld: 22,
    practicingSince: 2015,
    location: "Aerodrom, Kragujevac",
    leadsGroups: true,
    content: {
      sr: {
        title: "Psiholog, sistemski porodični terapeut",
        summary: "Partnerski odnosi, porodični konflikti i roditeljstvo.",
        bio: [
          "Petnaestak godina radi u savetovalištu za porodicu, a od 2015. i sa pojedincima i parovima.",
          "Voli kada ljudi dođu sa pitanjem „da li je ovo normalno?“ — jer tu obično počinje promena.",
        ],
        firstSession: "Prvi susret je razgovor bez pritiska: šta se dešava, ko je sve uključen i šta biste voleli da bude drugačije.",
      },
      en: {
        title: "Psychologist, systemic family therapist",
        summary: "Couples, family conflicts and parenting.",
        bio: [
          "He has worked at a family counselling centre for about fifteen years, and with individuals and couples since 2015.",
          "He likes it when people come asking \"is this normal?\" — that's usually where change begins.",
        ],
        firstSession: "The first meeting is a no-pressure conversation: what's going on, who's involved, and what you'd like to be different.",
      },
    },
  },
  {
    slug: "jelena-markovic",
    name: "Jelena Marković",
    color: "#4F7A8C",
    topics: ["grief", "loneliness", "anxiety"],
    formats: ["online"],
    approaches: ["Geštalt"],
    languages: ["Srpski", "English"],
    freeSlotsPerMonth: 5,
    sessionsHeld: 51,
    practicingSince: 2012,
    leadsGroups: false,
    content: {
      sr: {
        title: "Psihološkinja, geštalt psihoterapeutkinja",
        summary: "Gubitak, tugovanje i osećaj usamljenosti.",
        bio: [
          "Radi online sa klijentima iz cele Šumadije. Posebno je posvećena ljudima koji prolaze kroz gubitak bliske osobe.",
          "Kaže da tuga nije problem koji treba rešiti, već iskustvo kroz koje ne treba prolaziti sam.",
        ],
        firstSession: "Prvi razgovor traje oko 50 minuta, online. Možete imati uključenu ili isključenu kameru — kako vam je lakše.",
      },
      en: {
        title: "Psychologist, Gestalt psychotherapist",
        summary: "Loss, grief and loneliness.",
        bio: [
          "She works online with clients from across Šumadija, with a special focus on people who have lost someone close.",
          "She says grief isn't a problem to be solved, but an experience no one should go through alone.",
        ],
        firstSession: "The first conversation lasts about 50 minutes, online. Camera on or off — whatever feels easier.",
      },
    },
  },
  {
    slug: "nikola-pavlovic",
    name: "Nikola Pavlović",
    color: "#7A6A9C",
    topics: ["burnout", "stress", "self-esteem"],
    formats: ["online", "in-person"],
    approaches: ["REBT"],
    languages: ["Srpski"],
    freeSlotsPerMonth: 2,
    sessionsHeld: 14,
    practicingSince: 2020,
    location: "Pivara, Kragujevac",
    leadsGroups: true,
    content: {
      sr: {
        title: "Psiholog, REBT savetnik",
        summary: "Izgaranje na poslu, perfekcionizam i samopouzdanje.",
        bio: [
          "Pre psihologije je radio u IT-u, pa iz prve ruke zna kako izgleda izgaranje.",
          "Fokusiran je na konkretne korake koje možete da primenite već sutra.",
        ],
        firstSession: "Na prvom susretu pravite zajedno mapu: šta vas iscrpljuje, a šta vam daje energiju.",
      },
      en: {
        title: "Psychologist, REBT counsellor",
        summary: "Burnout, perfectionism and self-esteem.",
        bio: [
          "Before psychology he worked in IT, so he knows burnout first-hand.",
          "He focuses on concrete steps you can try as soon as tomorrow.",
        ],
        firstSession: "In the first meeting you map out together what drains you and what gives you energy.",
      },
    },
  },
  {
    slug: "ana-stojanovic",
    name: "Ana Stojanović",
    color: "#B5895A",
    topics: ["studies", "anxiety", "family", "loneliness"],
    formats: ["online", "in-person"],
    approaches: ["Transakciona analiza"],
    languages: ["Srpski", "Deutsch"],
    freeSlotsPerMonth: 4,
    sessionsHeld: 29,
    practicingSince: 2018,
    location: "Bubanj, Kragujevac",
    leadsGroups: true,
    content: {
      sr: {
        title: "Psihološkinja, TA psihoterapeutkinja pod supervizijom",
        summary: "Mladi, studenti, ispitna anksioznost i odnosi u porodici.",
        bio: [
          "Volontira u studentskom savetovalištu i vodi radionice o upravljanju stresom pred ispite.",
          "Trudi se da razgovor bude topao i bez osude.",
        ],
        firstSession: "Prvi susret je upoznavanje: pričate koliko želite, a ona postavlja pitanja da bolje razume vašu situaciju.",
      },
      en: {
        title: "Psychologist, TA psychotherapist under supervision",
        summary: "Young people, students, exam anxiety and family relationships.",
        bio: [
          "She volunteers at a student counselling centre and runs workshops on managing exam stress.",
          "She tries to keep conversations warm and judgement-free.",
        ],
        firstSession: "The first meeting is about getting to know each other: you share as much as you like, and she asks questions to understand your situation.",
      },
    },
  },
  {
    slug: "marko-djordjevic",
    name: "Marko Đorđević",
    color: "#3F6B5A",
    topics: ["grief", "parenting", "relationships"],
    formats: ["in-person"],
    approaches: ["Psihodinamska"],
    languages: ["Srpski"],
    freeSlotsPerMonth: 2,
    sessionsHeld: 9,
    practicingSince: 2010,
    location: "Stanovo, Kragujevac",
    leadsGroups: false,
    content: {
      sr: {
        title: "Psiholog, psihodinamski psihoterapeut",
        summary: "Životne krize, gubitak i izazovi roditeljstva.",
        bio: [
          "Dugo je radio u domu zdravlja, a sada ima privatnu praksu i deo vremena poklanja Oslonacu.",
          "Smatra da je dovoljno doći — ostalo se gradi polako.",
        ],
        firstSession: "Na prvom susretu prvenstveno sluša. Nema pripreme, nema „pogrešnog“ načina da počnete.",
      },
      en: {
        title: "Psychologist, psychodynamic psychotherapist",
        summary: "Life crises, loss and the challenges of parenting.",
        bio: [
          "He worked at a public health centre for years; now he runs a private practice and donates part of his time to Oslonac.",
          "He believes that showing up is enough — the rest is built slowly.",
        ],
        firstSession: "In the first meeting he mostly listens. No preparation, no \"wrong\" way to start.",
      },
    },
  },
];
