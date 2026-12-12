// Portfolio projects. Each entry powers a card on the Home page and a detail page at /projects/<slug>.
// Fields left as '' (liveUrl, githubUrl) hide their link.
// Text wrapped in [brackets] is placeholder content to replace with real project details.

export const projects = [
  {
    id: "cat",
    slug: "cat",
    title: "Kursus CAT",
    category: "Education, Exam Preparation, Web App",
    thumbnail: "/images/projects/cat/cat.png",
    thumbnailAlt: "Kursus CAT project cover",
    // summary: "[Placeholder] Short summary of the Kopdes project.",
    description: [
      "[Placeholder] Full description of the project, its purpose, and who it serves.",
      "[Placeholder] Additional paragraph describing the architecture or main workflows.",
    ],
    role: "[Placeholder] Your role in this project.",
    techStack: ["[Placeholder]", "[Placeholder]"],
    keyFeatures: [
      "[Placeholder] Key feature one",
      "[Placeholder] Key feature two",
    ],
    challenges: [
      {
        challenge: "[Placeholder] A technical challenge faced.",
        solution: "[Placeholder] How it was solved.",
      },
    ],
    gallery: [
      { src: "/images/projects/kopdes/shot-1.svg", alt: "Kopdes screenshot 1" },
      { src: "/images/projects/kopdes/shot-2.svg", alt: "Kopdes screenshot 2" },
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "Naralabs",
    slug: "Naralabs",
    title: "Naralabs",
    category: "Stellar, Web3, Dev Tooling",
    thumbnail: "/images/projects/naralabs/naralabs.png",
    thumbnailAlt: "Casis project cover",
    description: [
      "If you have ever opened a Soroban contract on Stellar and stopped at a wall of XDR, you already know the problem Naralabs is trying to solve. Chain data is public, but it is not always legible, and legibility is what turns a protocol into a product people can ship on. Explorers that only show hashes and hex leave the hard work to the reader. We wanted the opposite: a place where events read like events, contracts feel inspectable, and decoding is a first-class feature instead of a weekend script.",
    ],

    techStack: ["[Placeholder]", "[Placeholder]"],
    keyFeatures: [
      "[Placeholder] Key feature one",
      "[Placeholder] Key feature two",
    ],
    challenges: [
      {
        challenge: "[Placeholder] A technical challenge faced.",
        solution: "[Placeholder] How it was solved.",
      },
    ],
    gallery: [
      { src: "/images/projects/casis/shot-1.svg", alt: "Casis screenshot 1" },
      { src: "/images/projects/casis/shot-2.svg", alt: "Casis screenshot 2" },
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "Psychotes",
    slug: "chess-mate",
    title: "Chess Mate",
    category: "Game, Engine Analysis, Web App",
    thumbnail: "/images/projects/chess-mate/chess.png",
    thumbnailAlt: "Chess Mate project cover",
    // summary: "[Placeholder] Short summary of the Chess Mate project.",
    description: [
      "[Placeholder] Full description of the project, its purpose, and who it serves.",
      "[Placeholder] Additional paragraph describing the architecture or main workflows.",
    ],
    role: "[Placeholder] Your role in this project.",
    techStack: ["[Placeholder]", "[Placeholder]"],
    keyFeatures: [
      "[Placeholder] Key feature one",
      "[Placeholder] Key feature two",
    ],
    challenges: [
      {
        challenge: "[Placeholder] A technical challenge faced.",
        solution: "[Placeholder] How it was solved.",
      },
    ],
    gallery: [
      {
        src: "/images/projects/kas-saku/shot-1.svg",
        alt: "Kas Saku screenshot 1",
      },
      {
        src: "/images/projects/kas-saku/shot-2.svg",
        alt: "Kas Saku screenshot 2",
      },
    ],
    liveUrl: "",
    githubUrl: "",
  },

  {
    id: "chess-mate",
    slug: "chess-mate",
    title: "Coming Soon",
    category: "Full Stack Development",
    thumbnail: "/images/projects/none.png",
    thumbnailAlt: "Placeholder project 4 cover",
    // summary: "[Placeholder] Short summary of this project.",
    description: ["[Placeholder] Full description of this project."],
    role: "[Placeholder] Your role in this project.",
    techStack: ["[Placeholder]"],
    keyFeatures: ["[Placeholder] Key feature one"],
    challenges: [
      {
        challenge: "[Placeholder] A technical challenge faced.",
        solution: "[Placeholder] How it was solved.",
      },
    ],
    gallery: [
      {
        src: "/images/projects/placeholder-project-4/shot-1.svg",
        alt: "Placeholder project 4 screenshot 1",
      },
      {
        src: "/images/projects/placeholder-project-4/shot-2.svg",
        alt: "Placeholder project 4 screenshot 2",
      },
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "placeholder-project-5",
    slug: "placeholder-project-5",
    title: "Coming Soon",
    category: "Frontend Development",
    thumbnail: "/images/projects/none.png",
    thumbnailAlt: "Placeholder project 5 cover",
    // summary: "[Placeholder] Short summary of this project.",
    description: ["[Placeholder] Full description of this project."],
    role: "[Placeholder] Your role in this project.",
    techStack: ["[Placeholder]"],
    keyFeatures: ["[Placeholder] Key feature one"],
    challenges: [
      {
        challenge: "[Placeholder] A technical challenge faced.",
        solution: "[Placeholder] How it was solved.",
      },
    ],
    gallery: [
      {
        src: "/images/projects/placeholder-project-5/shot-1.svg",
        alt: "Placeholder project 5 screenshot 1",
      },
      {
        src: "/images/projects/placeholder-project-5/shot-2.svg",
        alt: "Placeholder project 5 screenshot 2",
      },
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "placeholder-project-6",
    slug: "placeholder-project-6",
    title: "Coming Soon",
    category: "Backend Development",
    thumbnail: "/images/projects/none.png",
    thumbnailAlt: "Placeholder project 6 cover",
    // summary: "[Placeholder] Short summary of this project.",
    description: ["[Placeholder] Full description of this project."],
    role: "[Placeholder] Your role in this project.",
    techStack: ["[Placeholder]"],
    keyFeatures: ["[Placeholder] Key feature one"],
    challenges: [
      {
        challenge: "[Placeholder] A technical challenge faced.",
        solution: "[Placeholder] How it was solved.",
      },
    ],
    gallery: [
      {
        src: "/images/projects/placeholder-project-6/shot-1.svg",
        alt: "Placeholder project 6 screenshot 1",
      },
      {
        src: "/images/projects/placeholder-project-6/shot-2.svg",
        alt: "Placeholder project 6 screenshot 2",
      },
    ],
    liveUrl: "",
    githubUrl: "",
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);
