// English is the source of truth for the copy's shape: every other language has
// exactly these keys (`Copy`), so a missing string doesn't build.
//
// Strings in lists (`items`, `others`), FAQ answers, `students.parents` and
// `mission.name` may hold a little inline HTML (<strong>, <em>, <a>); they're
// our own words, set as HTML. A `lang` next to a string marks words in another
// language than the page's, such as the Serbian tagline on the English page.
//
// Claims must stay true to the app. Published versions are signed (the
// peer-to-peer layer signs and checks every version), so "signed" and "nobody
// can change it on the way" are fair; proof of who made a course, also for
// copies on a USB stick, is SLJ-18: say "coming soon" until it ships.

type Titled = { title: string; text: string }
type Foreign = { text: string; lang?: string }

export type Copy = {
  meta: { title: string; description: string }
  // The name in the header: Cyrillic on the Cyrillic page.
  wordmark: string
  nav: { main: string; how: string; teachers: string; students: string; faq: string; download: string; language: string }
  hero: {
    eyebrow: string
    title: string
    lede: string
    download: string
    how: string
    haveCode: string
    platforms: string
  }
  demo: { course: string; lessons: string; copy: string }
  facts: { label: string; items: string[] }
  how: { title: string; steps: Titled[] }
  teachers: { title: string; intro: string; items: string[] }
  highlights: { label: string; items: Titled[] }
  students: { title: string; intro: string; items: string[]; parents: string }
  safety: { title: string; intro: string; items: Titled[]; footnote: string }
  schools: { title: string; items: string[] }
  mission: { title: Foreign; body: string; name: string; cta: string }
  faq: { title: string; items: { q: string; a: string }[] }
  join: {
    title: string
    founding: { title: string; text: string; cta: string; subject: string }
    othersTitle: string
    others: string[]
  }
  final: { tagline: Foreign; title: string; cta: string }
  footer: { label: string; security: string }
}

const seeder = "https://github.com/znamo-app/znamo/tree/main/seeder"
const repo = "https://github.com/znamo-app/znamo"

export const en: Copy = {
  meta: {
    title: "Znamo: free app for courses, tests and worksheets",
    description:
      "Make a course once and give it to your whole class with one code. Students open it online, offline or on paper. No accounts, no ads, no tracking. Free and open source.",
  },
  wordmark: "znamo.",
  nav: {
    main: "Main",
    how: "How it works",
    teachers: "For teachers",
    students: "For students",
    faq: "FAQ",
    download: "Download",
    language: "Language",
  },
  hero: {
    eyebrow: "Free and open source",
    title: "Make a course once. Give it to your whole class with one code.",
    lede: "Write lessons and tests on your computer. Students open them online, offline or on paper. No accounts, no ads, no tracking.",
    download: "Download free",
    how: "See how it works",
    haveCode: "Got a code from your teacher?",
    platforms: "macOS · Windows · Linux · early Android app for students",
  },
  demo: { course: "Fractions, step by step", lessons: "12 lessons", copy: "Copy" },
  facts: { label: "In short", items: ["Free", "No account", "Works offline", "Prints", "Open source"] },
  how: {
    title: "How it works",
    steps: [
      { title: "Write", text: "Lessons and tests on your own computer, in a built-in editor as easy as a word processor. Pictures, video and sound can go right into the lesson." },
      {
        title: "Share",
        text: "Show the QR code in class, or send the code in a message. Nobody signs up: no account, no email. Your students don't even need a password.",
      },
      {
        title: "Learn anywhere",
        text: "The course downloads once, then works without internet. Students pass it on to each other, so it keeps spreading without a central server, even when you're offline.",
      },
    ],
  },
  teachers: {
    title: "For teachers",
    intro: "Everything stays on your computer until you choose to publish.",
    items: [
      "Lessons with text, pictures, video and sound, and questions right in the middle of the material.",
      "Tests with 15 kinds of exercises: multiple choice, fill in the blanks, maps, written calculation, word types, listen and choose, and more.",
      "Save versions as you go, go back to an earlier one, and publish when you're ready. Every published version is signed automatically, so nobody can change it on its way to your students.",
      "Optional, in the desktop app: connect an AI assistant such as Claude (over MCP) to help draft lessons and tests. It never publishes for you.",
    ],
  },
  highlights: {
    label: "Highlights",
    items: [
      {
        title: "No screens? No problem.",
        text: "Every lesson and test you make is ready for printing and working on paper. A class can work entirely on paper, without anyone opening the app.",
      },
      {
        title: "No two tests the same.",
        text: "Questions and values change on every attempt, so copying from a neighbour stops working. Keep the test's code and you can bring back exactly the same test, with the same questions and values.",
      },
    ],
  },
  students: {
    title: "For students and parents",
    intro: "Got a code from your teacher?",
    items: [
      "Download Znamo on your computer or Android phone. Choose <strong>Import course</strong> and enter the code, or scan the course's QR code on your phone.",
      "Once it's downloaded, the course works without internet.",
      "When your teacher publishes a new version of a course, you're offered it, and you can always go back to the one you had. Programs, the series of courses a teacher puts together, update on their own.",
    ],
    parents:
      "<strong>For parents:</strong> your child's answers and progress stay on your device. No account, no ads, nothing to sign up for.",
  },
  safety: {
    title: "No accounts. No tracking. No ads.",
    intro:
      "There's no Znamo server in between collecting anything. Your courses are ordinary files on your computer, and your students' work stays on theirs.",
    items: [
      {
        title: "Only you can change your course",
        text: "Every published version is signed automatically and checked when it arrives over the network. Students and servers that pass a course on can't change a word.",
      },
      {
        title: "Courses can't run code",
        text: "A course is text, pictures, sound and video. It can't carry programs, so opening one is safe.",
      },
      { title: "Invite-only courses", text: "Share a course only with the students you invite." },
      { title: "Anonymous by design", text: "You see how many students started and finished a course, never who." },
    ],
    footnote:
      "If Znamo disappeared tomorrow, your courses would still be yours: ordinary files you can keep and copy.",
  },
  schools: {
    title: "For schools and teaching teams",
    items: [
      "Put courses together into a program, such as a whole year of a subject, and share it with one code.",
      "Several teachers can run one course together. A new version goes out only when most of them approve.",
      "Keep your courses online around the clock from a small home server or a Raspberry Pi.",
    ],
  },
  mission: {
    title: { text: "Znanje pripada svima.", lang: "sr-Latn" },
    body: "Knowledge belongs to everyone. Znamo is free and open source, with no investors to please. Courses are shared by the people who use them, not by a company's servers.",
    name: "<em>Znamo</em> (said “ZNAH-mo”) is Serbian for “we know”: what one of us knows, we can all learn.",
    cta: "See the code on GitHub",
  },
  faq: {
    title: "Questions",
    items: [
      {
        q: "Is it really free? Will it stay free?",
        a: "Yes. Znamo is open source (AGPL), with no ads, no subscriptions and nothing sold about you. Because the code is public, nobody can take it away.",
      },
      {
        q: "Do my students need internet?",
        a: "Only to download a course the first time, or a new version. After that it works offline. A course can also be copied on a USB stick or printed.",
      },
      {
        q: "Does it work on iPhone?",
        a: "Not yet. Znamo runs on macOS, Windows and Linux, and there's an early Android app for students.",
      },
      {
        q: "Is it safe for children?",
        a: "Znamo asks for no account, no email and no name, and collects nothing. Courses can't run code, and a course's board, where students and the teacher exchange short messages, is off until the teacher turns it on and moderates it.",
      },
      {
        q: "Can students be sure a course really comes from me?",
        a: "Over the network, yes: every published version is signed automatically and checked when it arrives, so nobody passing it on can alter it. Signatures that also prove who made a course, and can be checked anywhere, even on a USB stick, are coming soon.",
      },
      {
        q: "Do I need to be good with computers?",
        a: "No. If you can write a document, you can write a course. Getting started takes only a nickname; you set up sharing only when you're ready to publish.",
      },
      {
        q: "What happens to my courses if Znamo stops?",
        a: "Nothing. They stay on your computer as ordinary files you keep and copy, and the course format is open, so other apps can read them too.",
      },
      {
        q: "How do I keep a course available when my computer is off?",
        a: `Students who have the course share it while their app is open. For always on, run the free <a href="${seeder}">seeder</a> on a home server, a Raspberry Pi or a small VPS.`,
      },
    ],
  },
  join: {
    title: "Help shape Znamo",
    founding: {
      title: "Become a founding teacher",
      text: "We're looking for 20 teachers to try Znamo in their classes and tell us what works and what doesn't. We'll help you build your first course.",
      cta: "Write to us",
      subject: "Founding teacher",
    },
    othersTitle: "Other ways to help",
    others: [
      `Translate Znamo into your language: <a href="mailto:hello@znamo.app">write to us</a>.`,
      "Write a course and share it with everyone.",
      `Report bugs and contribute code on <a href="${repo}">GitHub</a>.`,
    ],
  },
  final: {
    tagline: { text: "Zajedno znamo više.", lang: "sr-Latn" },
    title: "Your first course is one evening away.",
    cta: "Download free",
  },
  footer: { label: "Footer", security: "Security" },
}
