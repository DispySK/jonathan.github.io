export const profile = {
  name: "Jonathan Amzalag",
  headline: "Junior software engineer in the Netherlands",
  status: "Open to roles from February 2027.",
  photo: "assets/photo.jpg",
  intro:
    "Hi! I went to a business school in Slovakia, then moved to the Netherlands in 2024 to study Software Engineering at Saxion. " +
    "Now I'm an intern at Tible in Deventer, where I work with Java, Spring Boot and Angular. " +
    "Outside of work I play chess and guitar.",

  about: [
    "I grew up in Kysucké Nové Mesto, a small town in Slovakia.",
    "Most things I build start with something that annoys me. If an app is full of ads or has a daily limit, " +
      "I'd rather build my own and make it work the way I like.",
    "Right now I'm learning Dutch, and in February I start a minor in cybersecurity.",
  ],

  experience: [
    {
      role: "Software intern",
      org: "Tible",
      period: "September 2026 – February 2027",
      summary: [
        "I work on internal web apps in Java, Spring Boot and Angular. " +
          "My biggest project is a sprint dashboard, where I work on both the backend and the frontend.",
        "I write unit tests for my changes, and every change goes through code review and testing before release.",
      ],
    },
  ],

  skills: [
    {
      group: "Use at work",
      items: ["Java", "Spring Boot", "Angular", "JavaScript", "Git", "Jira"],
    },
    {
      group: "Learning by building",
      items: ["Ruby on Rails", "C# / .NET", "React", "TypeScript", "Three.js"],
    },
    {
      group: "Tools",
      items: ["Docker", "GitHub Actions", "Render", "SQLite", "Gemini API"],
    },
  ],

  links: [
    { label: "Email", href: "mailto:amzalagjonatan@gmail.com" },
    { label: "GitHub", href: "https://github.com/DispySK" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jonathan-amzalag/",
    },
  ],

  resume: {
    label: "CV",
    value: "Download the PDF",
    href: "assets/CV-Yonatan-Amzalag.pdf",
    download: true,
  },
};

export const projects = [
  {
    id: "sun-today",
    title: "Sun Today",
    status: "Live",
    summary:
      "Type an address in Deventer and see how much sun your windows get today. " +
      "You can also play the whole day and watch the shadows move in 3D. " +
      "The hosting is free, so the first load can take about a minute.",
    tags: ["C#", ".NET", "React", "TypeScript", "Three.js"],
    image: {
      src: "assets/sun-today.jpg",
      alt: "Sun Today start page: a search bar over a 3D model of Deventer's old town",
    },
    links: {
      demo: "https://sun-today.onrender.com",
      repo: "https://github.com/DispySK/sun-today",
    },
    caseStudy: {
      problem:
        "When you look for a house, you can't tell if the windows get any sun. I wanted to know, so I built this.",
      approach:
        "You type an address and React sends it to my C# API. The API finds the building in open 3D data of the city (3DBAG and PDOK). " +
        "Then it follows the sun in steps of 5 minutes, checks if another building is in the way, and adds the weather forecast.",
      decisions: [
        "All the sun calculations happen in the API. The 3D view uses the same buildings, so the shadows match the number you get.",
        "I cut the map data into small tiles once. That way I don't need a database, and your browser only loads what is close by.",
        "If the weather service is down, you get the last good forecast or a clear sky. You don't get an error page.",
        "There is a limit on address searches per visitor, and the API sends security headers.",
        "The tests are in xUnit, GitHub Actions runs the checks, and it all goes online as a Docker image.",
      ],
      next: "More cities. I also want a better weather source, because the free one is not always steady.",
    },
  },
  {
    id: "snapcards",
    title: "Snapcards",
    status: "Live",
    summary:
      "Take a photo of your notes, or upload a PDF, and get flashcards and a quiz back. " +
      "You study the cards with spaced repetition, like in Anki. " +
      "The hosting is free, so the first load can take about a minute.",
    tags: ["Ruby on Rails", "Hotwire", "SQLite", "AI"],
    image: {
      src: "assets/snapcards.jpg",
      alt: "Snapcards deck page: a demo deck with study and quiz buttons next to its list of cards",
    },
    links: {
      demo: "https://snapcards.onrender.com",
      repo: "https://github.com/DispySK/snapcards",
    },
    caseStudy: {
      problem:
        "Other AI quiz apps stop you after about 3 quizzes a day. I wanted more than that, so I made my own.",
      approach:
        "The Rails app sends your page to Gemini and gets cards and quiz questions back as JSON. " +
        "An algorithm called SM-2 decides when you see each card again.",
      decisions: [
        "The Gemini key stays on the server, so nobody can read it in the browser of course.",
        "Gemini has to answer in a fixed JSON shape, and the app checks that before it saves anything.",
        "There are no accounts yet. You get a signed cookie, and you only see your own decks.",
        "There is a daily limit on scans, per visitor and for the whole app, so nobody can use up my API key.",
        "The tests are in Minitest, and GitHub Actions also runs RuboCop and Brakeman.",
      ],
      next: "User accounts",
    },
  },
];
