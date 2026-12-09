export const profile = {
  name: "Jonathan Amzalag",
  headline: "Junior developer. I build web apps.",
  status: "Interning now. Open to roles from February 2027.",
  location: "the Netherlands",
  photo: "assets/photo.jpg",
  intro:
    "I like working with Java, Python, learning Ruby and anything else really, I am always up to learn new languages. " +
    "Right now I am building a study app that turns any page of notes into quiz cards.",

  about: [
    "I am a developer finishing an internship and looking for role that I can fit in. " +
      "I like both the frontend and backend work, and I like understanding what happens behind the screen.",
  ],

  experience: [
    {
      role: "Software intern",
      org: "Tible",
      period: "2026 – now",
      summary:
        "Built a sprint dashboard with deadline chips for the team. " +
        "Fixed bugs while learning a large codebase that kept changing.",
    },
  ],

  skills: [
    {
      group: "Use at work",
      items: ["Java", "Angular", "JavaScript", "Git"],
    },
    { group: "Learning", items: ["Python", "FastAPI", "SQL"] },
  ],

  links: [
    { label: "Email", href: "mailto:amzalagjonatan@gmail.com" },
    { label: "GitHub", href: "https://github.com/DispySK" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jonathan-amzalag/",
    },
  ],

  resume: null,
};

export const projects = [
  {
    id: "snapcards",
    title: "Snapcards",
    status: "In progress",
    summary:
      "Take a photo or PDF of your notes and get flashcards and a quiz back. " +
      "Study the cards with spaced repetition, like Anki." +
      "I am using free hosting, so the first load can take about a minute.",
    tags: ["Ruby on Rails", "Hotwire", "SQLite", "AI"],
    links: {
      demo: "https://snapcards.onrender.com",
      repo: "https://github.com/DispySK/snapcards",
    },
    caseStudy: {
      problem:
        "Other AI quiz apps limit you to about 3 quizzes a day, so I built my own.",
      approach:
        "A Rails 8 app sends the uploaded page to Gemini, which returns cards and quiz questions as JSON. " +
        "The SM-2 algorithm decides when each card comes back.",
      decisions: [
        "The Gemini key stays on the server, so it never reaches the browser.",
        "Gemini must answer in a fixed JSON shape, and the app checks it before saving.",
        "No accounts yet: each visitor gets a signed cookie and only sees their own decks.",
        "Daily scan limits per visitor and for the whole app, so the API key cannot be abused.",
        "Tested with Minitest, checked by RuboCop and Brakeman in GitHub Actions CI.",
      ],
      next: "User accounts, a background job for the Gemini call, and a live demo.",
    },
  },
];
