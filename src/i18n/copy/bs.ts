// Bosnian, ijekavian (kurs, računar, fajl, telefon, sljedeći). A draft until a
// native speaker has read it and the app speaks Bosnian; then set
// `draft: false` in ../locales.ts.

import type { Copy } from "./en"

const seeder = "https://github.com/znamo-app/znamo/tree/main/seeder"
const repo = "https://github.com/znamo-app/znamo"

export const bs: Copy = {
  meta: {
    title: "Znamo: besplatna aplikacija za kurseve, testove i radne listove",
    description:
      "Napravite kurs jednom i dajte ga cijelom odjeljenju jednim kodom. Učenici ga otvaraju na mreži, bez interneta ili na papiru. Bez korisničkih računa, bez reklama, bez praćenja. Besplatno i otvorenog koda.",
  },
  wordmark: "znamo.",
  nav: {
    main: "Glavni meni",
    how: "Kako funkcioniše",
    teachers: "Za nastavnike",
    students: "Za učenike",
    faq: "Pitanja",
    download: "Preuzmi",
    language: "Jezik",
  },
  hero: {
    eyebrow: "Besplatno i otvorenog koda",
    title: "Napravite kurs jednom. Dajte ga cijelom odjeljenju jednim kodom.",
    lede: "Pišite lekcije i testove na svom računaru. Učenici ih otvaraju na mreži, bez interneta ili na papiru. Bez korisničkih računa, bez reklama, bez praćenja.",
    download: "Preuzmite besplatno",
    how: "Pogledajte kako radi",
    haveCode: "Dobili ste kod od nastavnika?",
    platforms: "macOS · Windows · Linux · rana Android aplikacija za učenike",
  },
  demo: { course: "Razlomci, korak po korak", lessons: "12 lekcija", copy: "Kopiraj" },
  facts: {
    label: "Ukratko",
    items: ["Besplatno", "Bez korisničkog računa", "Radi bez interneta", "Može se štampati", "Otvoreni kod"],
  },
  how: {
    title: "Kako funkcioniše",
    steps: [
      {
        title: "Napišite",
        text: "Lekcije i testove na svom računaru, u ugrađenom uređivaču jednostavnom kao program za pisanje teksta. Slike, video i zvuk mogu ići pravo u lekciju.",
      },
      {
        title: "Podijelite",
        text: "Pokažite QR kod na času ili pošaljite kod u poruci. Niko se ne registruje: nema korisničkog računa, nema e-maila. Učenicima ne treba čak ni lozinka.",
      },
      {
        title: "Učite bilo gdje",
        text: "Kurs se preuzme jednom i poslije radi bez interneta. Učenici ga prosljeđuju jedni drugima, pa se širi bez centralnog servera, i kad vi niste na mreži.",
      },
    ],
  },
  teachers: {
    title: "Za nastavnike",
    intro: "Sve ostaje na vašem računaru dok ne odlučite objaviti.",
    items: [
      "Lekcije s tekstom, slikama, videom i zvukom, i pitanjima usred gradiva.",
      "Testovi s 15 vrsta zadataka: višestruki izbor, dopunjavanje, geografske karte, pismeno računanje, vrste riječi, slušanje i biranje i još mnogo toga.",
      "Čuvajte verzije usput, vratite se na raniju i objavite kad budete spremni. Svaka objavljena verzija se automatski potpisuje, pa je niko ne može izmijeniti na putu do vaših učenika.",
      "Po želji, u aplikaciji za računar: povežite AI asistenta kao što je Claude (preko MCP-a) da vam pomogne u pripremi lekcija i testova. Nikad ne objavljuje umjesto vas.",
    ],
  },
  highlights: {
    label: "Izdvajamo",
    items: [
      {
        title: "Nema ekrana? Nema problema.",
        text: "Svaka lekcija i test koje napravite prilagođeni su za štampu i rad na papiru. Odjeljenje može raditi samo na papiru, a da niko ne otvara aplikaciju.",
      },
      {
        title: "Nijedan test isti.",
        text: "Pitanja i vrijednosti u testu mijenjaju se pri svakom pokušaju, pa prepisivanje od druga iz klupe više ne pomaže. Sačuvajte kod testa i dobit ćete isti test ponovo, s istim pitanjima i vrijednostima.",
      },
    ],
  },
  students: {
    title: "Za učenike i roditelje",
    intro: "Dobili ste kod od nastavnika?",
    items: [
      "Preuzmite Znamo na računar ili Android telefon. Izaberite <strong>Uvezi kurs</strong> i unesite kod, ili na telefonu skenirajte QR kod kursa.",
      "Kad se preuzme, kurs radi bez interneta.",
      "Kad nastavnik objavi novu verziju kursa, dobit ćete ponudu da je preuzmete, a uvijek se možete vratiti na onu koju ste imali. Programi, nizovi kurseva koje nastavnik složi, ažuriraju se sami.",
    ],
    parents:
      "<strong>Za roditelje:</strong> odgovori i napredak vašeg djeteta ostaju na vašem uređaju. Bez korisničkog računa, bez reklama, bez prijave.",
  },
  safety: {
    title: "Bez korisničkih računa. Bez praćenja. Bez reklama.",
    intro:
      "Između vas i učenika nema Znamo servera koji išta prikuplja. Vaši kursevi su obični fajlovi na vašem računaru, a rad učenika ostaje na njihovim.",
    items: [
      {
        title: "Samo vi mijenjate svoj kurs",
        text: "Svaka objavljena verzija se automatski potpisuje i provjerava kad stigne preko mreže. Učenici i serveri koji kurs prosljeđuju ne mogu promijeniti ni riječ.",
      },
      {
        title: "Kursevi ne pokreću programe",
        text: "Kurs je tekst, slike, zvuk i video. Ne može nositi programe, pa je otvaranje sigurno.",
      },
      { title: "Kursevi samo za pozvane", text: "Podijelite kurs samo s učenicima koje pozovete." },
      { title: "Anonimno", text: "Vidite koliko je učenika počelo i završilo kurs, a nikad ko." },
    ],
    footnote:
      "Da Znamo sutra nestane, vaši kursevi bi i dalje bili vaši: obični fajlovi koje možete čuvati i kopirati.",
  },
  schools: {
    title: "Za škole i timove nastavnika",
    items: [
      "Složite kurseve u program, na primjer cijelu godinu jednog predmeta, i podijelite ga jednim kodom.",
      "Više nastavnika može zajedno voditi jedan kurs. Nova verzija izlazi tek kad je odobri većina njih.",
      "Držite kurseve na mreži danonoćno, s malog kućnog servera ili Raspberry Pi računara.",
    ],
  },
  mission: {
    title: { text: "Znanje pripada svima." },
    body: "Znamo je besplatan i otvorenog koda, bez investitora kojima treba ugoditi. Kurseve dijele ljudi koji ih koriste, a ne serveri neke kompanije.",
    name: "„Znamo“: ono što zna jedan od nas, možemo naučiti svi.",
    cta: "Pogledajte kod na GitHubu",
  },
  faq: {
    title: "Česta pitanja",
    items: [
      {
        q: "Da li je zaista besplatno? Hoće li ostati besplatno?",
        a: "Da. Znamo je otvorenog koda (AGPL), bez reklama, bez pretplata i bez prodaje podataka o vama. Pošto je kod javan, niko ga ne može oduzeti.",
      },
      {
        q: "Da li učenicima treba internet?",
        a: "Samo da prvi put preuzmu kurs ili novu verziju. Nakon toga radi bez interneta. Kurs se može i kopirati na USB ili odštampati.",
      },
      {
        q: "Radi li na iPhoneu?",
        a: "Još ne. Znamo radi na macOS-u, Windowsu i Linuxu, a za učenike postoji rana Android aplikacija.",
      },
      {
        q: "Da li je sigurno za djecu?",
        a: "Znamo ne traži korisnički račun, e-mail ni ime i ništa ne prikuplja. Kursevi ne mogu pokretati programe, a tabla kursa, gdje učenici i nastavnik razmjenjuju kratke poruke, isključena je dok je nastavnik ne uključi i ne moderira.",
      },
      {
        q: "Mogu li učenici biti sigurni da kurs zaista dolazi od mene?",
        a: "Preko mreže da: svaka objavljena verzija se automatski potpisuje i provjerava kad stigne, pa je niko ko kurs prosljeđuje ne može izmijeniti. Uskoro stižu i potpisi koji dokazuju ko je napravio kurs i koji se mogu provjeriti svugdje, čak i na USB-u.",
      },
      {
        q: "Moram li se dobro snalaziti s računarom?",
        a: "Ne. Ako znate napisati dokument, znate napraviti i kurs. Za početak je dovoljan nadimak, a dijeljenje podešavate tek kad budete spremni objaviti.",
      },
      {
        q: "Šta se dešava s mojim kursevima ako Znamo prestane postojati?",
        a: "Ništa. Ostaju na vašem računaru kao obični fajlovi koje čuvate i kopirate, a format kursa je otvoren, pa ih i druge aplikacije mogu čitati.",
      },
      {
        q: "Kako da kurs ostane dostupan kad mi je računar isključen?",
        a: `Učenici koji imaju kurs dijele ga dok im je aplikacija otvorena. Da bude stalno dostupan, pokrenite besplatni <a href="${seeder}">seeder</a> na kućnom serveru, Raspberry Pi računaru ili malom VPS-u.`,
      },
    ],
  },
  join: {
    title: "Pomozite da Znamo raste",
    founding: {
      title: "Postanite nastavnik osnivač",
      text: "Tražimo 20 nastavnika koji će isprobati Znamo u svojim odjeljenjima i reći nam šta radi, a šta ne. Pomoći ćemo vam napraviti prvi kurs.",
      cta: "Pišite nam",
      subject: "Nastavnik osnivač",
    },
    othersTitle: "Drugi načini da pomognete",
    others: [
      `Prevedite Znamo na svoj jezik: <a href="mailto:hello@znamo.app">pišite nam</a>.`,
      "Napišite kurs i podijelite ga sa svima.",
      `Prijavite greške i doprinesite kodu na <a href="${repo}">GitHubu</a>.`,
    ],
  },
  final: {
    tagline: { text: "Zajedno znamo više." },
    title: "Vaš prvi kurs udaljen je jednu večer.",
    cta: "Preuzmite besplatno",
  },
  footer: { label: "Podnožje", security: "Sigurnost" },
}
