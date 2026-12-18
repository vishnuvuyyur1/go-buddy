export interface SiteInfo {
  name: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsapp: string;
  address: string;
  city: string;
  postalCode: string;
  mapsUrl: string;
  hours: string;
}

export const site: SiteInfo = {
  name: 'Velvet Rose',
  phoneDisplay: '+48 600 000 000',
  phoneRaw: '48600000000',
  whatsapp: 'https://wa.me/48600000000?text=Hi%2C%20I%27d%20like%20to%20book%20a%20visit',
  address: 'ul. Przykładowa 1',
  city: 'Warszawa',
  postalCode: '00-001',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Warszawa+centrum',
  hours: '10:00 — 23:00',
};

export interface Service {
  name: { pl: string; en: string };
  desc: { pl: string; en: string };
  duration: number;
  price: number;
}

export const services: Service[] = [
  {
    name: { pl: 'Masaż klasyczny', en: 'Classic massage' },
    desc: {
      pl: 'Głęboki relaks i rozluźnienie mięśni. Idealny na start.',
      en: 'Deep relaxation and muscle release. Perfect to start with.',
    },
    duration: 60,
    price: 250,
  },
  {
    name: { pl: 'Masaż erotyczny', en: 'Erotic massage' },
    desc: {
      pl: 'Indywidualna sesja dopasowana do Twoich potrzeb i nastroju.',
      en: 'An individual session tailored to your needs and mood.',
    },
    duration: 90,
    price: 450,
  },
  {
    name: { pl: 'Masaż gorącymi olejkami', en: 'Hot oil massage' },
    desc: {
      pl: 'Delikatny dotyk i aromaterapia. Ciepło, spokój, bliskość.',
      en: 'Gentle touch and aromatherapy. Warmth, calm, closeness.',
    },
    duration: 60,
    price: 350,
  },
  {
    name: { pl: 'Masaż duo', en: 'Duo massage' },
    desc: {
      pl: 'Dwie Aniołki, jedna sesja. Podwójna uwaga, podwójna przyjemność.',
      en: 'Two Angels, one session. Double attention, double pleasure.',
    },
    duration: 90,
    price: 800,
  },
  {
    name: { pl: 'Masaż VIP', en: 'VIP massage' },
    desc: {
      pl: 'Premium sesja w prywatnym apartamencie z szampanem i przekąskami.',
      en: 'Premium session in a private apartment with champagne and snacks.',
    },
    duration: 120,
    price: 1200,
  },
];

export const addons = [
  { pl: 'Przedłużenie o 30 min', en: 'Extension by 30 min', price: 150 },
  { pl: 'Olejki eteryczne', en: 'Essential oils', price: 50 },
  { pl: 'Szampan', en: 'Champagne', price: 120 },
  { pl: 'Wieczorne wejście (po 21:00)', en: 'Evening entrance (after 21:00)', price: 0 },
];

export interface Angel {
  id: string;
  name: string;
  age: number;
  about: { pl: string; en: string };
  specs: { pl: string[]; en: string[] };
  photo: string; // css gradient seed / initials
  shift: { start: string; end: string } | null; // today's shift, null = off
}

export const angels: Angel[] = [
  {
    id: 'emma',
    name: 'Emma',
    age: 24,
    about: {
      pl: 'Uwielbiam długie, spokojne sesje. Lubię bawić się dotykiem i obserwować reakcje partnera. Zawsze staram się, by każda wizyta była wyjątkowa.',
      en: 'I love long, calm sessions. I enjoy playing with touch and observing my partner\u2019s reactions. I always strive to make every visit special.',
    },
    specs: {
      pl: ['Masaż erotyczny', 'Olejki eteryczne', 'Język angielski', 'Uśmiech'],
      en: ['Erotic massage', 'Essential oils', 'English', 'Smile'],
    },
    photo: 'linear-gradient(135deg,#3d1f2e,#8a4a5f)',
    shift: { start: '10:00', end: '17:00' },
  },
  {
    id: 'hania',
    name: 'Hania',
    age: 22,
    about: {
      pl: 'Jestem energiczna i spontaniczna. Uwielbiam masaż gorącymi olejkami i wieczorne, kameralne spotkania.',
      en: 'I am energetic and spontaneous. I love hot oil massages and intimate evening meetings.',
    },
    specs: {
      pl: ['Masaż gorącymi olejkami', 'Wieczorne wizyty', 'Język polski', 'Taniec'],
      en: ['Hot oil massage', 'Evening visits', 'Polish', 'Dance'],
    },
    photo: 'linear-gradient(135deg,#2a1f3d,#6a4a8a)',
    shift: { start: '10:00', end: '17:00' },
  },
  {
    id: 'ela',
    name: 'Ela',
    age: 27,
    about: {
      pl: 'Doświadczona masażystka z trzema latami stażu. Specjalizuję się w masażach klasycznych i dopasowanych scenariuszach.',
      en: 'An experienced masseuse with three years of experience. I specialise in classic and tailored massage scenarios.',
    },
    specs: {
      pl: ['Masaż klasyczny', 'Scenariusze VIP', 'Język angielski', 'Dyskusja'],
      en: ['Classic massage', 'VIP scenarios', 'English', 'Conversation'],
    },
    photo: 'linear-gradient(135deg,#3d2a1f,#8a6a4a)',
    shift: { start: '10:00', end: '21:00' },
  },
  {
    id: 'wiki',
    name: 'Wiki',
    age: 21,
    about: {
      pl: 'Młoda, pełna uroku i ciekawości. Uwielbiam wieczorne zmiany — wtedy atmosfera jest najbardziej klimatyczna.',
      en: 'Young, charming and curious. I love evening shifts — that is when the atmosphere is at its best.',
    },
    specs: {
      pl: ['Masaż erotyczny', 'Wieczorne wizyty', 'Język polski', 'Muzyka'],
      en: ['Erotic massage', 'Evening visits', 'Polish', 'Music'],
    },
    photo: 'linear-gradient(135deg,#1f3d33,#4a8a6a)',
    shift: { start: '17:00', end: '23:00' },
  },
  {
    id: 'dalia',
    name: 'Dalia',
    age: 23,
    about: {
      pl: 'Spokojna, cierpliwa, doskonała w długich sesjach. Lubię delikatność i powolne budowanie nastroju.',
      en: 'Calm, patient, perfect for long sessions. I love gentleness and slowly building the mood.',
    },
    specs: {
      pl: ['Masaż erotyczny', 'Sesje długie', 'Język angielski', 'Aromaterapia'],
      en: ['Erotic massage', 'Long sessions', 'English', 'Aromatherapy'],
    },
    photo: 'linear-gradient(135deg,#3d1f2e,#a04a6a)',
    shift: { start: '17:00', end: '23:00' },
  },
];

// Weekly schedule: day index (0=Mon..6=Sun) -> angelId -> shift or null (off)
export const weeklySchedule: Record<number, Record<string, { start: string; end: string } | null>> = {
  0: { emma: { start: '10:00', end: '17:00' }, hania: { start: '10:00', end: '17:00' }, ela: { start: '10:00', end: '21:00' }, wiki: null, dalia: null },
  1: { emma: { start: '10:00', end: '17:00' }, hania: { start: '10:00', end: '17:00' }, ela: { start: '10:00', end: '21:00' }, wiki: null, dalia: null },
  2: { emma: { start: '10:00', end: '17:00' }, hania: { start: '10:00', end: '17:00' }, ela: { start: '10:00', end: '21:00' }, wiki: { start: '17:00', end: '23:00' }, dalia: { start: '17:00', end: '23:00' } },
  3: { emma: { start: '10:00', end: '17:00' }, hania: { start: '10:00', end: '17:00' }, ela: { start: '10:00', end: '21:00' }, wiki: { start: '17:00', end: '23:00' }, dalia: { start: '17:00', end: '23:00' } },
  4: { emma: { start: '10:00', end: '17:00' }, hania: { start: '10:00', end: '17:00' }, ela: { start: '10:00', end: '21:00' }, wiki: { start: '17:00', end: '23:00' }, dalia: { start: '17:00', end: '23:00' } },
  5: { emma: null, hania: null, ela: { start: '12:00', end: '21:00' }, wiki: { start: '14:00', end: '23:00' }, dalia: { start: '14:00', end: '23:00' } },
  6: { emma: null, hania: null, ela: { start: '12:00', end: '21:00' }, wiki: { start: '14:00', end: '23:00' }, dalia: { start: '14:00', end: '23:00' } },
};
