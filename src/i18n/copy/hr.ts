// Croatian, ijekavian, with Croatian words (tečaj, računalo, datoteka,
// poslužitelj, mobitel, izbornik). A draft until a native speaker has read it
// and the app speaks Croatian; then set `draft: false` in ../locales.ts.
// The app has no Croatian yet, so "Uvezi tečaj" is the button's future name.

import type { Copy } from "./en"

const seeder = "https://github.com/znamo-app/znamo/tree/main/seeder"

export const hr: Copy = {
  meta: {
    title: "Znamo: tečajevi koje izrađujete, dijelite i čuvate",
    description:
      "Napišite tečaj na svom računalu i dajte ga učenicima putem koda. Bez platforme u sredini, bez korisničkog računa, i radi bez interneta. Besplatno i otvorenog koda.",
  },
  nav: {
    main: "Glavni izbornik",
    teachers: "Za nastavnike",
    students: "Za učenike",
    sharing: "Kako funkcionira dijeljenje",
    download: "Preuzmi",
    language: "Jezik",
  },
  hero: {
    eyebrow: { text: "Besplatno i otvorenog koda" },
    title: "Zajedno znamo više.",
    lede: "Napišite tečaj na svom računalu i dajte ga učenicima putem koda. Bez platforme u sredini, bez korisničkog računa, a radi i bez interneta.",
    download: "Preuzmite besplatno",
    haveCode: "Imam kod",
    platforms: "macOS · Windows · Linux · aplikacija za Android za učenike · otvoreni kod",
  },
  demo: { course: "Razlomci, korak po korak", lessons: "12 lekcija", copy: "Kopiraj" },
  why: {
    label: "Zašto Znamo",
    cards: [
      {
        title: "Vaše, na vašem disku",
        text: "Tečajevi su datoteke koje čuvate. Ispišite ih, napravite sigurnosnu kopiju, ponesite ih bilo kamo.",
      },
      {
        title: "Učimo jedni od drugih",
        text: "Učenici dobivaju tečaj izravno od vas i prosljeđuju ga jedni drugima.",
      },
      {
        title: "Nove verzije stižu same",
        text: "Objavite novu verziju i svatko tko ima tečaj dobit će ponudu da je preuzme.",
      },
    ],
  },
  teachers: {
    title: "Za nastavnike",
    intro: "Sve ostaje na vašem računalu dok ne odlučite objaviti.",
    items: [
      "Lekcije i testovi s mnogo vrsta zadataka: višestruki odabir, nadopunjavanje, spajanje parova, zemljovidi, pisano računanje i još mnogo toga.",
      "Svaka se lekcija i test lijepo ispisuju, pa razred može raditi i na papiru.",
      "Spremajte verzije usput, vratite se na raniju i objavite kad budete spremni.",
      "Neka vam AI pomoćnik na vašem računalu pomogne pripremiti lekcije i testove. Objavljivanje ostaje u vašim rukama.",
    ],
  },
  students: {
    title: "Za učenike",
    intro: "Dobili ste kod od nastavnika?",
    items: [
      "Preuzmite Znamo, odaberite <strong>Uvezi tečaj</strong> i zalijepite kod. Na Android mobitelu umjesto toga skenirajte QR kod.",
      "Kad se tečaj preuzme, radi i bez interneta, a vaš napredak ostaje na vašem uređaju.",
      "Kad nastavnik objavi novu verziju, dobit ćete ponudu da je preuzmete, a uvijek se možete vratiti na onu koju ste imali.",
    ],
  },
  mark: { label: "Logotip Znamo", say: "„Znamo“: ono što zna jedan od nas, možemo naučiti svi." },
  sharing: {
    title: "Kako funkcionira dijeljenje",
    steps: [
      {
        title: "Objavite",
        text: "Vaš tečaj postaje dostupan na internetu, ali samo onima koji imaju njegov kod. Bez korisničkog računa i bez Znamo poslužitelja u sredini.",
      },
      { title: "Podijelite kod", text: "Pošaljite ga u poruci ili pokažite QR kod na satu." },
      {
        title: "Proslijedite dalje",
        text: `Svatko tko ima tečaj dijeli ga sa sljedećim učenikom, pa tečaj ostaje dostupan i kad vi niste na internetu. Da bude stalno dostupan, pokrenite <a href="${seeder}">seeder</a> na kućnom poslužitelju.`,
      },
    ],
  },
  band: {
    title: { text: "Znanje pripada svima." },
    sub: "Znamo je besplatan i otvorenog koda.",
    cta: "Pogledajte kod na GitHubu",
  },
  footer: { label: "Podnožje", security: "Sigurnost" },
}
