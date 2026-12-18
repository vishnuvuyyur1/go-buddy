import { Injectable, signal } from '@angular/core';

export type Lang = 'pl' | 'en';

const pl = {
  'site.name': 'Velvet Rose',
  'site.tagline': 'Salon masażu · Dyskrecja · Komfort',

  'nav.home': 'Strona główna',
  'nav.about': 'O nas',
  'nav.offer': 'Oferta i cennik',
  'nav.schedule': 'Grafik',
  'nav.angels': 'Aniołki',
  'nav.jobs': 'Praca',
  'nav.book': 'Zarezerwuj wizytę',
  'nav.menu': 'Menu',
  'nav.close': 'Zamknij',

  'footer.tagline':
    'Salon masażu w centrum miasta. Dyskrecja, komfort i atmosfera, do której chce się wracać. Otwarte codziennie 10:00 — 23:00.',
  'footer.page': 'Strona',
  'footer.contact': 'Kontakt',
  'footer.documents': 'Dokumenty',
  'footer.rights': 'Wszelkie prawa zastrzeżone.',
  'footer.privacy': 'Polityka prywatności',
  'footer.terms': 'Regulamin świadczenia usług',

  'home.kicker': 'W Warszawie · Salon masażu',
  'home.title1': 'Sztuka',
  'home.title2': 'przyjemności.',
  'home.subtitle':
    'Masaż erotyczny w pełnym wydaniu — Velvet Rose to miejsce stworzone z myślą o mężczyznach, którzy pragną czegoś więcej niż zwykłego relaksu. Każdy dotyk ma znaczenie. Każda chwila — jest dla Ciebie.',
  'home.cta': 'Zarezerwuj wizytę',
  'home.scroll': 'Przewiń w dół',

  'home.today.title': 'Dostępne Aniołki dziś',
  'home.today.subtitle':
    'Wybierz Aniołka, który Cię zauroczy. Lista aktualizuje się na żywo z grafiku — widzisz dokładnie kto pracuje teraz.',
  'home.today.all': 'Sprawdź PEŁNY GRAFIK',
  'home.today.now': 'Teraz',
  'home.today.hours': 'godz.',
  'home.today.view': 'Zobacz aniołka',

  'home.features.discretion.t': 'Pełna dyskrecja',
  'home.features.discretion.d': 'Wejście od tyłu, brak szyldów, zero pytań.',
  'home.features.rooms.t': 'Klimatyzowane pokoje',
  'home.features.rooms.d': 'Przestronne, prywatne pokoje w komfortowej temperaturze.',
  'home.features.staff.t': 'Doświadczone masażystki',
  'home.features.staff.d': 'Aniołki, które znają się na swoim i dbają o Twój komfort.',
  'home.features.hours.t': 'Otwarte 7 dni. 10-23',
  'home.features.hours.d': 'Codziennie, bez wyjątków — rano i wieczorem.',

  'home.offer.t': 'Jeden wyjątkowy masaż',
  'home.offer.d':
    'Twoje potrzeby. Nasza intuicja. Pozwól nam odczytać to, czego naprawdę potrzebujesz – bez schematów i gotowych scenariuszy. Każde spotkanie to indywidualne doświadczenie tworzone dokładnie pod Ciebie.',
  'home.offer.link': 'Pełny cennik i dodatki',

  'home.loc.kicker': 'W Warszawie · Salon masażu',
  'home.loc.title': 'W sercu miasta.',
  'home.loc.d':
    'Dyskretna lokalizacja w centrum miasta. Wygodny dojazd, parking w okolicy, klimatyzowane pokoje.',
  'home.loc.address': 'Adres',
  'home.loc.hours': 'Godziny otwarcia',
  'home.loc.hours.v': 'Codziennie 10:00 — 23:00',
  'home.loc.hours.v2': '7 dni w tygodniu, bez wyjątków',
  'home.loc.contact': 'Kontakt',
  'home.loc.book': 'Zarezerwuj wizytę',
  'home.loc.route': 'Zobacz trasę',

  'about.kicker': 'O nas',
  'about.title': 'Miejsce, do którego chce się wracać.',
  'about.p1':
    'Velvet Rose to kameralny salon masażu w centrum Warszawy. Powstał z pasji do bliskości, dotyku i chwili, w której czas płynie wolniej. Nie jesteśmy kolejną sieciówką — to przestrzeń stworzona z myślą o Tobie.',
  'about.p2':
    'Każda Aniołka w naszym zespole przechodzi staranny dobór i szkolenia. Dbamy o higienę, komfort i dyskrecję na każdym etapie — od pierwszej wizyty po Twoje stałe wizyty.',
  'about.values.t': 'Nasze wartości',
  'about.values.d': 'Dyskrecja ponad wszystko',
  'about.values.c': 'Komfort i prywatność',
  'about.values.h': 'Higiena i bezpieczeństwo',
  'about.values.a': 'Atmosfera bez napięcia',

  'offer.kicker': 'Oferta i cennik',
  'offer.title': 'Wybierz swój masaż.',
  'offer.subtitle': 'Cennik orientacyjny — ostateczna cena ustalana jest indywidualnie podczas rezerwacji.',
  'offer.duration': 'min',
  'offer.book': 'Zarezerwuj',
  'offer.addons.t': 'Dodatki',
  'offer.addons.s': 'Do każdego masażu możesz dokupić:',

  'schedule.kicker': 'Grafik',
  'schedule.title': 'Kto pracuje i kiedy.',
  'schedule.subtitle': 'Sprawdź, które Aniołki są dostępne w danym dniu i o której godzinie.',
  'schedule.working': 'Pracuje',
  'schedule.off': 'Wolne',
  'schedule.today': 'Dziś',
  'schedule.hours': 'godz.',
  'schedule.view': 'Zobacz',
  'schedule.day.mon': 'Pon',
  'schedule.day.tue': 'Wt',
  'schedule.day.wed': 'Śr',
  'schedule.day.thu': 'Czw',
  'schedule.day.fri': 'Pt',
  'schedule.day.sat': 'Sob',
  'schedule.day.sun': 'Ndz',

  'angels.kicker': 'Aniołki',
  'angels.title': 'Poznaj nasz zespół.',
  'angels.subtitle':
    'Każda z naszych Aniołek ma swój niepowtarzalny styl. Wybierz tę, która najbardziej Ci odpowiada.',
  'angels.now': 'Teraz pracuje',
  'angels.hours': 'godz.',
  'angels.age': 'lat',
  'angels.view': 'Zobacz profil',
  'angels.back': 'Wszystkie Aniołki',
  'angels.about': 'O mnie',
  'angels.services': 'Specjalizacje',
  'angels.hours2': 'Godziny pracy',
  'angels.book': 'Zarezerwuj wizytę',

  'jobs.kicker': 'Praca',
  'jobs.title': 'Dołącz do zespołu.',
  'jobs.subtitle':
    'Szukamy doświadczonych, dyskretnych i uśmiechniętych Aniołek. Oferujemy stabilne grafiki, wysokie zarobki i pełne wsparcie.',
  'jobs.perks.t': 'Dlaczego warto?',
  'jobs.perks.d': 'Elastyczny grafik',
  'jobs.perks.d2': 'Wysokie zarobki + premie',
  'jobs.perks.d3': 'Pełne szkolenie',
  'jobs.perks.d4': 'Dyskretne, komfortowe warunki',
  'jobs.req.t': 'Wymagania',
  'jobs.req.d': 'Wiek 18+',
  'jobs.req.d2': 'Doświadczenie w masażu (mile widziane)',
  'jobs.req.d3': 'Dyskrecja i rzetelność',
  'jobs.req.d4': 'Komunikatywność po polsku i angielsku',
  'jobs.apply': 'Aplikuj przez WhatsApp',
  'jobs.note': 'Rekrutacja prowadzona jest w pełnej dyskrecji.',

  'legal.privacy.title': 'Polityka prywatności',
  'legal.privacy.p1':
    'Administratorem danych osobowych jest Velvet Rose z siedzibą w Warszawie. Dane zbierane są wyłącznie w celach rezerwacji wizyt i kontaktu.',
  'legal.privacy.p2':
    'Strona nie zapisuje danych osobowych formularzy — rezerwacje odbywają się przez WhatsApp. Korzystamy wyłącznie z niezbędnych plików cookies technicznych.',
  'legal.terms.title': 'Regulamin świadczenia usług',
  'legal.terms.p1':
    'Korzystanie z usług salonu jest równoznaczne z akceptacją regulaminu. Usługi świadczone są wyłącznie osobom pełnoletnim.',
  'legal.terms.p2':
    'Rezerwacji dokonuje się przez WhatsApp lub telefonicznie. Odwołanie wizyty możliwe jest do 2 godzin przed terminem bez kosztów.',
  'legal.back': 'Powrót na stronę główną',
} as const;

export type I18nKey = keyof typeof pl;

const en: Record<I18nKey, string> = {
  'site.name': 'Velvet Rose',
  'site.tagline': 'Massage salon · Discretion · Comfort',

  'nav.home': 'Home',
  'nav.about': 'About us',
  'nav.offer': 'Services & prices',
  'nav.schedule': 'Schedule',
  'nav.angels': 'Angels',
  'nav.jobs': 'Jobs',
  'nav.book': 'Book a visit',
  'nav.menu': 'Menu',
  'nav.close': 'Close',

  'footer.tagline':
    'A massage salon in the city centre. Discretion, comfort and an atmosphere you will want to return to. Open daily 10:00 — 23:00.',
  'footer.page': 'Site',
  'footer.contact': 'Contact',
  'footer.documents': 'Documents',
  'footer.rights': 'All rights reserved.',
  'footer.privacy': 'Privacy policy',
  'footer.terms': 'Terms of service',

  'home.kicker': 'Warsaw · Massage salon',
  'home.title1': 'The art of',
  'home.title2': 'pleasure.',
  'home.subtitle':
    'Erotic massage in full form — Velvet Rose is a place created for men who want more than ordinary relaxation. Every touch matters. Every moment is for you.',
  'home.cta': 'Book a visit',
  'home.scroll': 'Scroll down',

  'home.today.title': 'Available Angels today',
  'home.today.subtitle':
    'Choose the Angel who will charm you. The list updates live from the schedule — you see exactly who is working now.',
  'home.today.all': 'VIEW FULL SCHEDULE',
  'home.today.now': 'Now',
  'home.today.hours': 'hrs',
  'home.today.view': 'View angel',

  'home.features.discretion.t': 'Full discretion',
  'home.features.discretion.d': 'Rear entrance, no signage, zero questions.',
  'home.features.rooms.t': 'Air-conditioned rooms',
  'home.features.rooms.d': 'Spacious, private rooms at a comfortable temperature.',
  'home.features.staff.t': 'Experienced masseuses',
  'home.features.staff.d': 'Angels who know their craft and care about your comfort.',
  'home.features.hours.t': 'Open 7 days. 10am-11pm',
  'home.features.hours.d': 'Every day, no exceptions — mornings and evenings.',

  'home.offer.t': 'One exceptional massage',
  'home.offer.d':
    'Your needs. Our intuition. Let us read what you truly need – no templates, no ready-made scripts. Every meeting is an individual experience created just for you.',
  'home.offer.link': 'Full price list & extras',

  'home.loc.kicker': 'Warsaw · Massage salon',
  'home.loc.title': 'In the heart of the city.',
  'home.loc.d':
    'A discreet location in the city centre. Easy access, parking nearby, air-conditioned rooms.',
  'home.loc.address': 'Address',
  'home.loc.hours': 'Opening hours',
  'home.loc.hours.v': 'Daily 10:00 — 23:00',
  'home.loc.hours.v2': '7 days a week, no exceptions',
  'home.loc.contact': 'Contact',
  'home.loc.book': 'Book a visit',
  'home.loc.route': 'Get directions',

  'about.kicker': 'About us',
  'about.title': 'A place you will want to return to.',
  'about.p1':
    'Velvet Rose is a boutique massage salon in central Warsaw. It was born from a passion for closeness, touch and moments when time slows down. We are not just another chain — this is a space created with you in mind.',
  'about.p2':
    'Every Angel on our team goes through careful selection and training. We care about hygiene, comfort and discretion at every stage — from your first visit to your regular appointments.',
  'about.values.t': 'Our values',
  'about.values.d': 'Discretion above all',
  'about.values.c': 'Comfort and privacy',
  'about.values.h': 'Hygiene and safety',
  'about.values.a': 'An atmosphere without tension',

  'offer.kicker': 'Services & prices',
  'offer.title': 'Choose your massage.',
  'offer.subtitle': 'Indicative pricing — the final price is agreed individually when booking.',
  'offer.duration': 'min',
  'offer.book': 'Book',
  'offer.addons.t': 'Extras',
  'offer.addons.s': 'You can add to any massage:',

  'schedule.kicker': 'Schedule',
  'schedule.title': 'Who works and when.',
  'schedule.subtitle': 'Check which Angels are available on a given day and at what time.',
  'schedule.working': 'Working',
  'schedule.off': 'Off',
  'schedule.today': 'Today',
  'schedule.hours': 'hrs',
  'schedule.view': 'View',
  'schedule.day.mon': 'Mon',
  'schedule.day.tue': 'Tue',
  'schedule.day.wed': 'Wed',
  'schedule.day.thu': 'Thu',
  'schedule.day.fri': 'Fri',
  'schedule.day.sat': 'Sat',
  'schedule.day.sun': 'Sun',

  'angels.kicker': 'Angels',
  'angels.title': 'Meet our team.',
  'angels.subtitle':
    'Each of our Angels has her own unique style. Choose the one that suits you best.',
  'angels.now': 'Working now',
  'angels.hours': 'hrs',
  'angels.age': 'yrs',
  'angels.view': 'View profile',
  'angels.back': 'All Angels',
  'angels.about': 'About me',
  'angels.services': 'Specialisations',
  'angels.hours2': 'Working hours',
  'angels.book': 'Book a visit',

  'jobs.kicker': 'Jobs',
  'jobs.title': 'Join our team.',
  'jobs.subtitle':
    'We are looking for experienced, discreet and smiling Angels. We offer flexible schedules, high earnings and full support.',
  'jobs.perks.t': 'Why join?',
  'jobs.perks.d': 'Flexible schedule',
  'jobs.perks.d2': 'High earnings + bonuses',
  'jobs.perks.d3': 'Full training',
  'jobs.perks.d4': 'Discreet, comfortable conditions',
  'jobs.req.t': 'Requirements',
  'jobs.req.d': 'Age 18+',
  'jobs.req.d2': 'Massage experience (preferred)',
  'jobs.req.d3': 'Discretion and reliability',
  'jobs.req.d4': 'Communication in Polish and English',
  'jobs.apply': 'Apply via WhatsApp',
  'jobs.note': 'Recruitment is conducted in full discretion.',

  'legal.privacy.title': 'Privacy policy',
  'legal.privacy.p1':
    'The data controller is Velvet Rose, Warsaw. Personal data is collected solely for booking appointments and contact purposes.',
  'legal.privacy.p2':
    'The website does not store any personal data from forms — bookings are made via WhatsApp. Only necessary technical cookies are used.',
  'legal.terms.title': 'Terms of service',
  'legal.terms.p1':
    'Using the salon services means accepting these terms. Services are provided exclusively to adults.',
  'legal.terms.p2':
    'Appointments are booked via WhatsApp or by phone. You can cancel up to 2 hours before the appointment at no cost.',
  'legal.back': 'Back to homepage',
};

@Injectable({ providedIn: 'root' })
export class LangService {
  readonly lang = signal<Lang>('pl');
  private readonly dicts: Record<Lang, Record<I18nKey, string>> = { pl, en };

  setLang(lang: Lang): void {
    this.lang.set(lang);
    document.documentElement.lang = lang;
  }

  toggle(): void {
    this.setLang(this.lang() === 'pl' ? 'en' : 'pl');
  }

  t(key: I18nKey, params?: Record<string, string | number>): string {
    let value = this.dicts[this.lang()][key] ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        value = value.replaceAll(`{${k}}`, String(v));
      }
    }
    return value;
  }
}
