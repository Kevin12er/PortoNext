export type Project = {
  id: string;
  title: string;
  category?: string;
  image?: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  frontend?: string;
  backend?: string;
  docsUrl?: string;
  schemaUrl?: string;
  prdUrl?: string;
  problem?: string;
  solution?: string;
};

export const projects: Project[] = [
  {
    id: "learnbridge",
    image: "/images/learningbridge.png",
    title: "LearnBridge",
    category: "Fullstack Platform",
    description:
      "A comprehensive fullstack learning platform designed to connect instructors and students in one interactive experience, featuring class scheduling, learning materials, and student grading systems.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "Prisma ORM",
      "PostgreSQL",
    ],
    problem:
      "Students skip ahead without checking they understood the basics, and teachers can’t see which sub-topic caused the struggle.",
    solution:
      "A mandatory bridge checkpoint: each sub-module ends with an auto-graded quest that must be passed before the next chapter unlocks. Teachers get an analytics dashboard showing where a class is stuck.",
    liveUrl: "https://www.learnbridge.fun/",
    githubUrl: "https://github.com/Kevin12er/learnbridge",
    docsUrl: "https://crack-be-kevin12er-production.up.railway.app/api/docs",
    schemaUrl: "https://dbdiagram.io/d/6a62dfbf067336e1dee4986f",
    prdUrl:
      "https://drive.google.com/file/d/1jmhUheUohZRcQgqp_sYDKkUnre-nWYr2/view?usp=drive_link",
  },

  {
    id: "qa-forum-api",
    image: "/images/qa-forum.png",
    title: "QA Forum API",
    category: "Fullstack Platform",
    description:
      "A RESTful API for a question-and-answer forum platform, built with NestJS and PostgreSQL. Features include authentication, thread and comment management, ownership-based authorization, request validation, and standardized API responses.",
    tech: [
      "Vite",
      "React 19",
      "React Router 7",
      "CSS",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Vitest",
      "Swagger",
      "JWT",
    ],
    liveUrl: "https://qa-forum-frontend.vercel.app/",
    frontend: "https://github.com/Kevin12er/qa-forum-frontend.git",
    backend: "https://github.com/Kevin12er/qa-forum-api.git",
    prdUrl:
      "https://drive.google.com/file/d/1DbQi_hLloUBNpyzbUZLrYEPIWUF2t8YD/view?usp=sharing",
  },
  {
    id: "revoshop",
    image: "/images/revoshop.webp",
    title: "RevoShop",
    category: "E-Commerce App",
    description:
      "E-commerce platform featuring product listings, detailed product views, shopping cart management, a dedicated dashboard for item updates, category-based related products, and seamless client-side navigation.",
    tech: ["Next.js", "React", "Tailwind CSS", "React Icons"],
    liveUrl: "https://milestone-3-kevin12er-ylzm.vercel.app/",
    githubUrl: "https://github.com/Revou-FSSE-Feb26/milestone-3-Kevin12er",
  },
  {
    id: "revofun",
    image: "/images/game.webp",
    title: "RevoFun",
    category: "Interactive Games",
    description:
      "A collection of interactive web-based games including Whack-a-Mole, Typing Game, Guess Number, Rock-Paper-Scissors, and Memory Card Game, featuring real-time timers, score tracking, and responsive design.",
    tech: ["HTML", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://revou-fsse-feb26.github.io/milestone-2-Kevin12er/",
    githubUrl: "https://github.com/Revou-FSSE-Feb26/milestone-2-Kevin12er",
  },
  {
    id: "expense-tracker-api",
    title: "Expense-Tracker-API",
    category: "REST API",
    description:
      "The Expense Tracker API is a NestJS-based (TypeScript) REST API for recording financial transactions, managing categories and accounts, and handling user authentication. It uses a PostgreSQL database via Prisma ORM.",
    tech: ["NestJS", "Prisma ORM", "PostgreSQL", "Vitest"],
    githubUrl: "https://github.com/Kevin12er/Expense-Tracker-API.git",
  },
  {
    id: "werent",
    image: "/images/werent.png",
    title: "WeRent",
    category: "Backend Development | Team Project",
    description:
      "A rental marketplace developed as part of RevoU's PRD Implementation Project. Contributed as Backend Lead, focusing on review summary APIs, fitting aggregation, and real-time updates.",
    tech: [
      "Next.js",
      "React",
      "Typescript",
      "NESTJS",
      "Prisma ORM",
      "PostgreSQL",
      "Server-Sent Events",
    ],
    liveUrl:
      "https://we-rent-frontend-pi.vercel.app/products/00000000-0000-4000-a000-000000000004",
    githubUrl: "https://github.com/Kijang-Lari/We-Rent-Backend",
    problem:
      "Users need fitting information based on product reviews to help them make rental decisions.",
    solution:
      "Developed backend APIs to aggregate review counts and fitting distributions, with SSE notifications for review updates.",
  },
  {
    id: "indonesian-error-explainer",
    title: "Indonesian Programming Error Explainer",
    category: "Open Source | Developer Tools",
    description:
      "An Indonesian-first TypeScript error explanation engine that helps beginner developers understand compiler errors through simple, contextual, and educational explanations.",
    tech: [
      "TypeScript",
      "Node.js",
      "TypeScript Compiler API",
      "JSON",
      "Node.js Test Runner",
    ],
    githubUrl: "https://github.com/Kevin12er/indonesian-error-explainer",
    prdUrl:
      "https://drive.google.com/file/d/1fq4YsnerTKXmkv5opQVFkI47LBOzEqJX/view?usp=sharing",
    problem:
      "Beginner developers often struggle to understand technical TypeScript compiler messages. Existing error messages do not always explain the underlying programming concepts, making it difficult for beginners to learn how to debug independently",
    solution:
      "Built a modular, rule-based TypeScript error explanation engine that collects compiler diagnostics and matches them with a structured knowledge base. It provides Indonesian explanations, possible causes, related programming concepts, and debugging hints. Developed through extensive collaboration with ChatGPT (GPT by OpenAI), which supported architecture exploration, technical problem-solving, debugging, implementation discussions, and test development. The resulting engine runs locally without external AI APIs.",
  },
];
