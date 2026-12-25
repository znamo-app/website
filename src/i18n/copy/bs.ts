// Bosnian, ijekavian (kurs, računar, fajl, telefon, sljedeći). A draft until a
// native speaker has read it and the app speaks Bosnian; then set
// `draft: false` in ../locales.ts.

import type { Copy } from "./en"

const seeder = "https://github.com/znamo-app/znamo/tree/main/seeder"

export const bs: Copy = {
  meta: {
    title: "Znamo: kursevi koje pravite, dijelite i čuvate",
    description:
      "Napišite kurs na svom računaru i dajte ga učenicima putem koda. Bez platforme između, bez korisničkog računa, i radi bez interneta. Besplatno i otvorenog koda.",
  },
  nav: {
    main: "Glavni meni",
    teachers: "Za nastavnike",
    students: "Za učenike",
    sharing: "Kako funkcioniše dijeljenje",
    download: "Preuzmi",
    language: "Jezik",
  },
  hero: {
    eyebrow: { text: "Besplatno i otvorenog koda" },
    title: "Zajedno znamo više.",
    lede: "Napišite kurs na svom računaru i dajte ga učenicima putem koda. Bez platforme između, bez korisničkog računa, a radi i bez interneta.",
    download: "Preuzmite besplatno",
    haveCode: "Imam kod",
    platforms: "macOS · Windows · Linux · Android aplikacija za učenike · otvoreni kod",
  },
  demo: { course: "Razlomci, korak po korak", lessons: "12 lekcija", copy: "Kopiraj" },
  why: {
    label: "Zašto Znamo",
    cards: [
      {
        title: "Vaše, na vašem disku",
        text: "Kursevi su fajlovi koje čuvate. Odštampajte ih, napravite rezervnu kopiju, ponesite ih bilo gdje.",
      },
      {
        title: "Učimo jedni od drugih",
        text: "Učenici dobijaju kurs direktno od vas i prosljeđuju ga jedni drugima.",
      },
      {
        title: "Nove verzije stižu same",
        text: "Objavite novu verziju i svako ko ima kurs dobit će ponudu da je preuzme.",
      },
    ],
  },
  teachers: {
    title: "Za nastavnike",
    intro: "Sve ostaje na vašem računaru dok ne odlučite objaviti.",
    items: [
      "Lekcije i testovi s mnogo vrsta zadataka: višestruki izbor, dopunjavanje, spajanje parova, geografske karte, pismeno računanje i još mnogo toga.",
      "Svaka lekcija i test lijepo se štampaju, pa odjeljenje može raditi i na papiru.",
      "Čuvajte verzije usput, vratite se na raniju i objavite kad budete spremni.",
      "Neka vam AI asistent na vašem računaru pomogne pripremiti lekcije i testove. Objavljivanje ostaje u vašim rukama.",
    ],
  },
  students: {
    title: "Za učenike",
    intro: "Dobili ste kod od nastavnika?",
    items: [
      "Preuzmite Znamo, izaberite <strong>Uvezi kurs</strong> i zalijepite kod. Na Android telefonu umjesto toga skenirajte QR kod.",
      "Kad se kurs preuzme, radi i bez interneta, a vaš napredak ostaje na vašem uređaju.",
      "Kad nastavnik objavi novu verziju, dobit ćete ponudu da je preuzmete, a uvijek se možete vratiti na onu koju ste imali.",
    ],
  },
  mark: { label: "Znamo logo", say: "„Znamo“: ono što zna jedan od nas, možemo naučiti svi." },
  sharing: {
    title: "Kako funkcioniše dijeljenje",
    steps: [
      {
        title: "Objavite",
        text: "Vaš kurs postaje dostupan na mreži, ali samo onima koji imaju njegov kod. Bez korisničkog računa i bez Znamo servera između.",
      },
      { title: "Podijelite kod", text: "Pošaljite ga u poruci ili pokažite QR kod na času." },
      {
        title: "Proslijedite dalje",
        text: `Svako ko ima kurs dijeli ga sa sljedećim učenikom, pa kurs ostaje dostupan i kad vi niste na mreži. Da bude stalno dostupan, pokrenite <a href="${seeder}">seeder</a> na kućnom serveru.`,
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
