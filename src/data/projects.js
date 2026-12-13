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
    description: [
      "KursusCAT is an online learning platform designed to help users prepare for competitive entrance examinations, including Indonesian National Police (POLRI), Indonesian National Armed Forces (TNI), and government academy selections. It provides a structured learning environment where users can practice computer-based tests (CAT) through interactive quizzes and exam simulations.",
      "The platform offers various learning features, including practice tests, exam results, answer reviews, and detailed explanations to help users understand their mistakes and improve their performance. With an intuitive interface and flexible access, KursusCAT aims to make exam preparation more effective, accessible, and convenient.",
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
      "Naralabs began as an Instaward build on Stellar: a $5,000 grant with a clear statement of work. Deliver explorer infrastructure that helps developers read, filter, and reason about on-chain activity, plus the registry plumbing to make semantic decoding repeatable. That is a different bar from a hackathon repo. Reviewers expect milestones, evidence, and something still running after the check clears. We treated the grant like a small product engagement: scope, ship, document, and leave repos a stranger can clone.",
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "kopdes",
    slug: "kopdes",
    title: "Kopdes",
    category: "Government, Cooperative, Web App",
    thumbnail: "/images/projects/kopdes/kopdes.png",
    thumbnailAlt: "Kopdes project 4 cover",
    description: [
      "Kopdes (Koperasi Desa Merah Putih) is a web-based platform designed to support the digitalization and management of village cooperatives in Indonesia. The platform provides an accessible interface for presenting cooperative information, managing website content, and delivering digital services to members.",
      "The system features a public landing page, an admin dashboard for managing content, and a loan management interface that allows members to view loan information and submit loan applications. Built with modern web technologies, Kopdes aims to improve administrative efficiency, simplify cooperative services, and support the development of digitally connected village cooperatives.",
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "apple-store",
    slug: "apple-store",
    title: "Apple Store",
    category: "E-commerce, Web App",
    thumbnail: "/images/projects/apple-store/apple.png",
    thumbnailAlt: "Apple project 5 cover",
    description: [
      "Apple Store is an e-commerce web application designed to provide a seamless online shopping experience for Apple products, including iPhones, iPads, MacBooks, and other Apple devices. The platform features a product catalog with detailed descriptions, pricing, stock availability, and multiple color options, allowing customers to explore and select products easily.",
      "The application includes shopping cart and checkout functionality, enabling users to manage their selected products and complete purchases conveniently. With a clean and intuitive interface, Apple Store aims to deliver a smooth, user-friendly, and modern online shopping experience.",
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
      "ChessMate is a chess game application designed for players to enjoy chess through interactive gameplay and different playing modes. The application allows users to play against a computer-powered opponent or challenge another player locally on the same device, providing an accessible chess experience for both beginners and experienced players.",
      "The application also features an analysis mode powered by a chess engine, which evaluates board positions and suggests the best possible moves using visual arrows. With interactive gameplay and intelligent move recommendations, ChessMate aims to help players improve their strategic thinking, understand chess positions, and develop their playing skills.",
    ],
    liveUrl: "",
    githubUrl: "",
  },

  // {
  //   id: "placeholder-project-6",
  //   slug: "placeholder-project-6",
  //   title: "Coming Soon",
  //   category: "Backend Development",
  //   thumbnail: "/images/projects/none.png",
  //   thumbnailAlt: "Placeholder project 6 cover",
  //   // summary: "[Placeholder] Short summary of this project.",
  //   description: ["[Placeholder] Full description of this project."],
  //   role: "[Placeholder] Your role in this project.",
  //   techStack: ["[Placeholder]"],
  //   keyFeatures: ["[Placeholder] Key feature one"],
  //   challenges: [
  //     {
  //       challenge: "[Placeholder] A technical challenge faced.",
  //       solution: "[Placeholder] How it was solved.",
  //     },
  //   ],
  //   gallery: [
  //     {
  //       src: "/images/projects/placeholder-project-6/shot-1.svg",
  //       alt: "Placeholder project 6 screenshot 1",
  //     },
  //     {
  //       src: "/images/projects/placeholder-project-6/shot-2.svg",
  //       alt: "Placeholder project 6 screenshot 2",
  //     },
  //   ],
  //   liveUrl: "",
  //   githubUrl: "",
  // },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);
