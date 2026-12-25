// English is the source of truth for the copy's shape: every other language has
// exactly these keys (`Copy`), so a missing string doesn't build.
//
// Strings in `items`, `steps[].text` and `mark.say` may hold a little inline
// HTML (<strong>, <a>, &nbsp;); they're our own words, set as HTML.
// A `lang` next to a string marks words in another language than the page's,
// such as the Serbian tagline on the English page.

export type Copy = {
  meta: { title: string; description: string }
  nav: { main: string; teachers: string; students: string; sharing: string; download: string; language: string }
  hero: {
    eyebrow: { text: string; lang?: string }
    title: string
    lede: string
    download: string
    haveCode: string
    platforms: string
  }
  demo: { course: string; lessons: string; copy: string }
  why: { label: string; cards: { title: string; lang?: string; text: string }[] }
  teachers: { title: string; intro: string; items: string[] }
  students: { title: string; intro: string; items: string[] }
  mark: { label: string; say: string }
  sharing: { title: string; steps: { title: string; text: string }[] }
  band: { title: { text: string; lang?: string }; sub: string; cta: string }
  footer: { label: string; security: string }
}

const seeder = "https://github.com/znamo-app/znamo/tree/main/seeder"

export const en: Copy = {
  meta: {
    title: "Znamo: courses you make, share and keep",
    description:
      "Write a course on your own computer and hand it to your students with a code. No platform in between, no account, and it works offline. Free and open source.",
  },
  nav: {
    main: "Main",
    teachers: "For teachers",
    students: "For students",
    sharing: "How sharing works",
    download: "Download",
    language: "Language",
  },
  hero: {
    eyebrow: { text: "Zajedno znamo više.", lang: "sr-Latn" },
    title: "Together we know more.",
    lede: "Write a course on your own computer and hand it to your students with a code. No platform in between, no account to make, and it keeps working offline.",
    download: "Download for free",
    haveCode: "I have a code",
    platforms: "macOS · Windows · Linux · Android app for students · open source",
  },
  demo: { course: "Fractions, step by step", lessons: "12 lessons", copy: "Copy" },
  why: {
    label: "Why Znamo",
    cards: [
      { title: "Yours, on your disk", text: "Courses are files you keep. Print them, back them up, take them anywhere." },
      {
        title: "Učimo jedni od drugih",
        lang: "sr-Latn",
        text: "Students get the course straight from you and pass it on to each other.",
      },
      { title: "Updates follow", text: "Publish a new version and everyone who has the course is offered it." },
    ],
  },
  teachers: {
    title: "For teachers",
    intro: "Everything stays on your computer until you choose to publish.",
    items: [
      "Lessons and tests with many kinds of exercises: multiple choice, fill in the blanks, matching, maps, written calculation and more.",
      "Every lesson and test prints well, so a class can work on paper too.",
      "Save versions as you go, go back to an earlier one, and publish when you're ready.",
      "Let an AI assistant on your computer help draft lessons and tests. Publishing stays with you.",
    ],
  },
  students: {
    title: "For students",
    intro: "Got a code from your teacher?",
    items: [
      "Download Znamo, choose <strong>Import course</strong> and paste the code. On an Android phone, scan the QR code instead.",
      "Once it's downloaded, the course works offline, and your progress stays on your device.",
      "When your teacher publishes a new version, you're offered it, and you can go back to the one you had.",
    ],
  },
  mark: { label: "The Znamo logo", say: "Said “ZNAH-mo”: Serbian for “we&nbsp;know”." },
  sharing: {
    title: "How sharing works",
    steps: [
      {
        title: "Publish",
        text: "Your course goes online, reachable only with its code. No account, and no Znamo server in between.",
      },
      { title: "Share the code", text: "Send it in a message, or show its QR code in class." },
      {
        title: "Pass it on",
        text: `Everyone who has the course shares it with the next student, so it stays available while you're offline. For always on, run a <a href="${seeder}">seeder</a> on a home server.`,
      },
    ],
  },
  band: {
    title: { text: "Znanje pripada svima.", lang: "sr-Latn" },
    sub: "Knowledge belongs to everyone. Znamo is free and open source.",
    cta: "See the code on GitHub",
  },
  footer: { label: "Footer", security: "Security" },
}
