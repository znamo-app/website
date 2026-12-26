// Croatian, ijekavian, with Croatian words (tečaj, računalo, datoteka,
// poslužitelj, mobitel, izbornik, radni listići). A draft until a native
// speaker has read it and the app speaks Croatian; then set `draft: false` in
// ../locales.ts. The app has no Croatian yet, so "Uvezi tečaj" is the button's
// future name.

import type { Copy } from "./en"

const seeder = "https://github.com/znamo-app/znamo/tree/main/seeder"
const repo = "https://github.com/znamo-app/znamo"

export const hr: Copy = {
  meta: {
    title: "Znamo: besplatna aplikacija za tečajeve, testove i radne listiće",
    description:
      "Izradite tečaj jednom i dajte ga cijelom razredu jednim kodom. Učenici ga otvaraju na internetu, bez interneta ili na papiru. Bez korisničkih računa, bez oglasa, bez praćenja. Besplatno i otvorenog koda.",
  },
  wordmark: "znamo.",
  nav: {
    main: "Glavni izbornik",
    how: "Kako funkcionira",
    teachers: "Za nastavnike",
    students: "Za učenike",
    faq: "Pitanja",
    download: "Preuzmi",
    language: "Jezik",
  },
  hero: {
    eyebrow: "Besplatno i otvorenog koda",
    title: "Izradite tečaj jednom. Dajte ga cijelom razredu jednim kodom.",
    lede: "Pišite lekcije i testove na svom računalu. Učenici ih otvaraju na internetu, bez interneta ili na papiru. Bez korisničkih računa, bez oglasa, bez praćenja.",
    download: "Preuzmite besplatno",
    how: "Pogledajte kako radi",
    haveCode: "Dobili ste kod od nastavnika?",
    platforms: "macOS · Windows · Linux · rana aplikacija za Android za učenike",
  },
  demo: { course: "Razlomci, korak po korak", lessons: "12 lekcija", copy: "Kopiraj" },
  facts: {
    label: "Ukratko",
    items: ["Besplatno", "Bez korisničkog računa", "Radi bez interneta", "Može se ispisati", "Otvoreni kod"],
  },
  how: {
    title: "Kako funkcionira",
    steps: [
      {
        title: "Napišite",
        text: "Lekcije i testove na svom računalu, u ugrađenom uređivaču jednostavnom kao program za pisanje teksta. Slike, video i zvuk mogu ići ravno u lekciju.",
      },
      {
        title: "Podijelite",
        text: "Pokažite QR kod na satu ili pošaljite kod u poruci. Nitko se ne registrira: nema korisničkog računa, nema e-pošte. Učenicima ne treba čak ni lozinka.",
      },
      {
        title: "Učite bilo gdje",
        text: "Tečaj se preuzme jednom i poslije radi bez interneta. Učenici ga prosljeđuju jedni drugima, pa se širi bez središnjeg poslužitelja, i kad vi niste na internetu.",
      },
    ],
  },
  teachers: {
    title: "Za nastavnike",
    intro: "Sve ostaje na vašem računalu dok ne odlučite objaviti.",
    items: [
      "Lekcije s tekstom, slikama, videom i zvukom, i pitanjima usred gradiva.",
      "Testovi s 15 vrsta zadataka: višestruki odabir, nadopunjavanje, zemljovidi, pisano računanje, vrste riječi, slušanje i odabir i još mnogo toga.",
      "Spremajte verzije usput, vratite se na raniju i objavite kad budete spremni. Svaka objavljena verzija automatski se potpisuje, pa je nitko ne može izmijeniti na putu do vaših učenika.",
      "Po želji, u aplikaciji za računalo: povežite AI pomoćnika poput Claudea (putem MCP-a) da vam pomogne u pripremi lekcija i testova. Nikad ne objavljuje umjesto vas.",
    ],
  },
  highlights: {
    label: "Izdvajamo",
    items: [
      {
        title: "Nema ekrana? Nema problema.",
        text: "Svaka lekcija i test koje izradite prilagođeni su za ispis i rad na papiru. Razred može raditi samo na papiru, a da nitko ne otvara aplikaciju.",
      },
      {
        title: "Nijedan test isti.",
        text: "Pitanja i vrijednosti u testu mijenjaju se pri svakom pokušaju, pa prepisivanje od susjeda u klupi više ne pomaže. Spremite kod testa i dobit ćete isti test ponovno, s istim pitanjima i vrijednostima.",
      },
    ],
  },
  students: {
    title: "Za učenike i roditelje",
    intro: "Dobili ste kod od nastavnika?",
    items: [
      "Preuzmite Znamo na računalo ili Android mobitel. Odaberite <strong>Uvezi tečaj</strong> i unesite kod, ili na mobitelu skenirajte QR kod tečaja.",
      "Kad se preuzme, tečaj radi bez interneta.",
      "Kad nastavnik objavi novu verziju tečaja, dobit ćete ponudu da je preuzmete, a uvijek se možete vratiti na onu koju ste imali. Programi, nizovi tečajeva koje nastavnik složi, ažuriraju se sami.",
    ],
    parents:
      "<strong>Za roditelje:</strong> odgovori i napredak vašeg djeteta ostaju na vašem uređaju. Bez korisničkog računa, bez oglasa, bez prijave.",
  },
  safety: {
    title: "Bez korisničkih računa. Bez praćenja. Bez oglasa.",
    intro:
      "Između vas i učenika nema Znamo poslužitelja koji išta prikuplja. Vaši tečajevi su obične datoteke na vašem računalu, a rad učenika ostaje na njihovima.",
    items: [
      {
        title: "Samo vi mijenjate svoj tečaj",
        text: "Svaka objavljena verzija automatski se potpisuje i provjerava kad stigne putem interneta. Učenici i poslužitelji koji tečaj prosljeđuju ne mogu promijeniti ni riječ.",
      },
      {
        title: "Tečajevi ne pokreću programe",
        text: "Tečaj je tekst, slike, zvuk i video. Ne može nositi programe, pa je otvaranje sigurno.",
      },
      { title: "Tečajevi samo za pozvane", text: "Podijelite tečaj samo s učenicima koje pozovete." },
      { title: "Anonimno", text: "Vidite koliko je učenika započelo i završilo tečaj, a nikad tko." },
    ],
    footnote:
      "Da Znamo sutra nestane, vaši tečajevi i dalje bi bili vaši: obične datoteke koje možete čuvati i kopirati.",
  },
  schools: {
    title: "Za škole i timove nastavnika",
    items: [
      "Složite tečajeve u program, na primjer cijelu godinu jednog predmeta, i podijelite ga jednim kodom.",
      "Više nastavnika može zajedno voditi jedan tečaj. Nova verzija izlazi tek kad je odobri većina njih.",
      "Držite tečajeve dostupnima danonoćno, s malog kućnog poslužitelja ili računala Raspberry Pi.",
    ],
  },
  mission: {
    title: { text: "Znanje pripada svima." },
    body: "Znamo je besplatan i otvorenog koda, bez ulagača kojima treba ugoditi. Tečajeve dijele ljudi koji ih koriste, a ne poslužitelji neke tvrtke.",
    name: "„Znamo“: ono što zna jedan od nas, možemo naučiti svi.",
    cta: "Pogledajte kod na GitHubu",
  },
  faq: {
    title: "Česta pitanja",
    items: [
      {
        q: "Je li zaista besplatno? Hoće li ostati besplatno?",
        a: "Da. Znamo je otvorenog koda (AGPL), bez oglasa, bez pretplata i bez prodaje podataka o vama. Budući da je kod javan, nitko ga ne može oduzeti.",
      },
      {
        q: "Trebaju li učenici internet?",
        a: "Samo da prvi put preuzmu tečaj ili novu verziju. Nakon toga radi bez interneta. Tečaj se može i kopirati na USB stick ili ispisati.",
      },
      {
        q: "Radi li na iPhoneu?",
        a: "Još ne. Znamo radi na macOS-u, Windowsima i Linuxu, a za učenike postoji rana aplikacija za Android.",
      },
      {
        q: "Je li sigurno za djecu?",
        a: "Znamo ne traži korisnički račun, e-poštu ni ime i ništa ne prikuplja. Tečajevi ne mogu pokretati programe, a ploča tečaja, gdje učenici i nastavnik razmjenjuju kratke poruke, isključena je dok je nastavnik ne uključi i ne moderira.",
      },
      {
        q: "Mogu li učenici biti sigurni da tečaj zaista dolazi od mene?",
        a: "Putem interneta da: svaka objavljena verzija automatski se potpisuje i provjerava kad stigne, pa je nitko tko tečaj prosljeđuje ne može izmijeniti. Uskoro stižu i potpisi koji dokazuju tko je izradio tečaj i koji se mogu provjeriti svugdje, čak i na USB sticku.",
      },
      {
        q: "Moram li se dobro snalaziti s računalom?",
        a: "Ne. Ako znate napisati dokument, znate izraditi i tečaj. Za početak je dovoljan nadimak, a dijeljenje postavljate tek kad budete spremni objaviti.",
      },
      {
        q: "Što se događa s mojim tečajevima ako Znamo prestane postojati?",
        a: "Ništa. Ostaju na vašem računalu kao obične datoteke koje čuvate i kopirate, a format tečaja je otvoren, pa ih i druge aplikacije mogu čitati.",
      },
      {
        q: "Kako da tečaj ostane dostupan kad mi je računalo isključeno?",
        a: `Učenici koji imaju tečaj dijele ga dok im je aplikacija otvorena. Da bude stalno dostupan, pokrenite besplatni <a href="${seeder}">seeder</a> na kućnom poslužitelju, računalu Raspberry Pi ili malom VPS-u.`,
      },
    ],
  },
  join: {
    title: "Pomozite da Znamo raste",
    founding: {
      title: "Postanite nastavnik osnivač",
      text: "Tražimo 20 nastavnika koji će isprobati Znamo u svojim razredima i reći nam što radi, a što ne. Pomoći ćemo vam izraditi prvi tečaj.",
      cta: "Pišite nam",
      subject: "Nastavnik osnivač",
    },
    othersTitle: "Drugi načini da pomognete",
    others: [
      `Prevedite Znamo na svoj jezik: <a href="mailto:hello@znamo.app">pišite nam</a>.`,
      "Napišite tečaj i podijelite ga sa svima.",
      `Prijavite pogreške i pridonesite kodu na <a href="${repo}">GitHubu</a>.`,
    ],
  },
  final: {
    tagline: { text: "Zajedno znamo više." },
    title: "Vaš prvi tečaj udaljen je jednu večer.",
    cta: "Preuzmite besplatno",
  },
  footer: { label: "Podnožje", security: "Sigurnost" },
}
