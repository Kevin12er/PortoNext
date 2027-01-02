export type CaseStudy = {
  id: string;
  title: string;
  excerpt: string;
  overview: string;
  problem: {
    title: string;
    points: string[];
  };
  solution: {
    title: string;
    points: string[];
  };
  capabilities?: {
    title: string;
    points: string[];
  };
  techStack: {
    frontend: string[];
    backend: string[];
    data: string[];
    deploy: string[];
  };
  impact: string;
  links: {
    label: string;
    url: string;
  }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "learnbridge",
    title: "LearnBridge",
    excerpt:
      "Mastery-based practice exercise LMS for vocational high school students, featuring auto-grading, step-by-step prerequisite checkpoints, and structured progress tracking.",
    overview:
      "LearnBridge is a mastery-based learning management platform designed specifically for vocational high school (SMK) students and educators. The platform addresses a common breakdown in technical education: students advancing into complex topics before fully grasping fundamental prerequisites.",
    problem: {
      title: "The Core Problem",
      points: [
        "In traditional self-paced systems, students frequently skip between chapters without verifying prerequisite understanding. When foundational concepts remain unverified, advanced exercises become overwhelming, leading to low completion rates and disengagement.",
        "Teachers also lack instant visibility into which specific sub-topic caused a student to struggle.",
      ],
    },
    solution: {
      title: "Architectural Solution",
      points: [
        "LearnBridge introduces a mandatory 'Bridge Checkpoint' design to ensure continuous foundational mastery before progression.",
        "Prerequisite Validation - Every curriculum sub-module contains an automated test quest that must be passed before unlocking subsequent chapters.",
        "Immediate Auto-Grading - Algorithm-driven evaluation delivers instant test results and actionable explanations, removing the multi-day grading delay.",
        "Teacher Analytics Dashboard - Real-time progress monitoring provides instructors with immediate insight into individual and class-wide comprehension bottlenecks.",
      ],
    },
    capabilities: {
      title: "Key Capabilities & Workflows",
      points: [
        "Dynamic Curriculum Builder - Enables educators to assemble and update modular quizzes with multiple question types from any device.",
        "Instant Student Feedback - Auto-grading algorithms calculate test scores immediately upon submission with step-by-step answer keys.",
        "Foundation Guardrails - Automated progression gates ensure every student builds solid understanding before tackling complex topics.",
        "RESTful API Contracts - Clean separation between the Next.js frontend client and the NestJS backend service, documented via interactive Swagger endpoints.",
      ],
    },
    techStack: {
      frontend: [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
      ],
      backend: [
        "NestJS",
        "Modular REST API",
        "JWT Authentication",
        "Bcrypt Password Hashing",
      ],
      data: ["PostgreSQL", "Prisma ORM", "Relational Data Schemas"],
      deploy: [
        "Jest Unit Testing",
        "Vercel (Frontend CI/CD)",
        "Railway (Backend Deployment)",
        "Swagger API Documentation",
      ],
    },
    impact:
      "By enforcing structured foundational checkpoints and eliminating manual grading bottlenecks, LearnBridge allows teachers to focus on targeted student interventions rather than repetitive paperwork, while providing students with clear, confidence-building milestone progression.",
    links: [
      { label: "Live Demo", url: "https://www.learnbridge.fun/" },
      {
        label: "API Docs",
        url: "https://crack-be-kevin12er-production.up.railway.app/api/docs",
      },
      {
        label: "DB Schema",
        url: "https://dbdiagram.io/d/6a62dfbf067336e1dee4986f",
      },
      {
        label: "PRD",
        url: "https://drive.google.com/file/d/1jmhUheUohZRcQgqp_sYDKkUnre-nWYr2/view?usp=drive_link",
      },
      {
        label: "Frontend GitHub",
        url: "https://github.com/Kevin12er/crack-fe-Kevin12er.git",
      },
      {
        label: "Backend GitHub",
        url: "https://github.com/Kevin12er/crack-be-Kevin12er.git",
      },
    ],
  },

  {
    id: "qa-forum-api",
    title: "QA Forum API",
    excerpt:
      "A learning project to explore backend development, REST API design, database relationships, authentication, and deployment with AI-assisted development.",

    overview:
      "QA Forum is a simple question-and-answer forum project built as part of my journey in learning backend development. I focused mainly on building the backend API using NestJS, TypeScript, Prisma, and PostgreSQL. The frontend was developed with AI assistance, allowing me to focus more on understanding backend concepts, implementing features, and connecting the application.",

    problem: {
      title: "Learning Challenges",
      points: [
        "Understanding how to structure a backend application using NestJS.",
        "Learning how authentication and authorization work in a real application.",
        "Managing relationships between users, threads, and comments in a relational database.",
        "Understanding how frontend applications communicate with backend APIs.",
      ],
    },

    solution: {
      title: "What I Built",
      points: [
        "Developed REST API endpoints for managing threads and comments.",
        "Implemented JWT authentication and ownership-based authorization.",
        "Used Prisma ORM to manage PostgreSQL database relationships and queries.",
        "Added DTO validation, centralized exception handling, and standardized API responses.",
        "Documented API endpoints using Swagger.",
        "Deployed the backend API to a VPS and connected it to a PostgreSQL database.",
      ],
    },

    capabilities: {
      title: "Key Features",
      points: [
        "User authentication using JWT.",
        "Create, read, update, and delete discussion threads.",
        "Create and retrieve comments on threads.",
        "Thread ownership validation for update and delete operations.",
        "Request validation and consistent error responses.",
        "API documentation through Swagger.",
      ],
    },

    techStack: {
      frontend: ["React", "TypeScript", "Vite", "AI-assisted development"],
      backend: [
        "NestJS",
        "TypeScript",
        "Prisma ORM",
        "JWT",
        "Vitest",
        "Swagger",
      ],
      data: ["PostgreSQL"],
      deploy: ["Vercel", "VPS", "Nginx"],
    },

    impact:
      "This project helped me gain practical experience in backend development, especially in understanding API architecture, authentication, database relationships, validation, and deployment. I also learned how to use AI as a development assistant while reviewing, testing, and understanding the code rather than treating it as a replacement for learning. The frontend was primarily AI-generated, while my main development focus was the backend.",

    links: [
      {
        label: "Live Demo",
        url: "https://qa-forum-frontend-dx1ltppp1-kevin12ers-projects.vercel.app/",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/Kevin12er/qa-forum-api",
      },
      {
        label: "API Documentation",
        url: "https://qa-api.learnbridge.fun/api/docs",
      },
    ],
  },

  {
    id: "revoshop",
    title: "RevoShop",
    excerpt:
      "Modern e-commerce storefront engineered with Next.js 16 and React 19, featuring zero-reload navigation, persistent shopping cart, and product management dashboard.",
    overview:
      "RevoShop is a comprehensive, production-ready e-commerce web application developed with Next.js 16 and React 19. The application emphasizes fluid navigation, rapid item discovery, and reliable checkout preparation, delivering a shopping experience that feels as fast and responsive as a native application.",
    problem: {
      title: "The E-Commerce Challenge",
      points: [
        "E-commerce stores suffer significant bounce rates when page navigation causes full browser reloads, or when cart state is lost during transitions.",
        "Catalog browsing often becomes sluggish when handling extensive product collections without optimized client-side caching.",
      ],
    },
    solution: {
      title: "Architectural Solution",
      points: [
        "RevoShop harnesses Next.js App Router streaming and persistent state to create a seamless customer flow.",
        "Zero-Reload Route Transitions - Instantaneous page navigation without page reloads powered by Next.js client-side streaming.",
        "Resilient Shopping Cart Logic - Stateful cart engine that recalculates totals in real-time, persists selections, and supports instant quantity edits.",
        "Integrated Management Dashboard - Dedicated admin panel enabling store operators to adjust prices, update stock, and audit categories easily.",
      ],
    },
    capabilities: {
      title: "Key Capabilities & Workflows",
      points: [
        "Dynamic Product Discovery Feed - Responsive showcase featuring category filtering, dynamic price badges, and quick-add actions.",
        "Deep-Dive Item Views - Rich product specifications, high-res previews, and related category recommendations.",
        "Interactive Cart Drawer - Slide-over shopping cart providing live subtotal recalculations and smooth item removal animations.",
        "Inventory Control Panel - Streamlined operational interface designed for store administrators to manage item records.",
      ],
    },
    techStack: {
      frontend: [
        "Next.js 16 (App Router)",
        "React 19 Server & Client Components",
        "Tailwind CSS v4",
        "React Icons",
      ],
      backend: [
        "Stateful Shopping Cart Engine",
        "Persistent Client-Side Storage",
        "Zero-Reload Router Transitions",
      ],
      data: [
        "RESTful Product Endpoints",
        "Categorized Product Recommendations",
      ],
      deploy: ["Administrative Inventory Panel"],
    },
    impact:
      "RevoShop delivers high-speed commerce UX by combining React 19 client components with Next.js 16 server-driven routing.",
    links: [
      {
        label: "Live Demo",
        url: "https://milestone-3-kevin12er-ylzm.vercel.app/",
      },
      {
        label: "GitHub",
        url: "https://github.com/Revou-FSSE-Feb26/milestone-3-Kevin12er.git",
      },
    ],
  },
  {
    id: "revofun",
    title: "RevoFun",
    excerpt:
      "Interactive collection of five web arcade games engineered with pure vanilla JavaScript, focusing on event-driven state coordination and zero-dependency performance.",
    overview:
      "RevoFun is an interactive browser-based arcade featuring five fully functional web games. Engineered purely with vanilla JavaScript, HTML5, and CSS3, the project was created to demonstrate deep mastery of core JavaScript fundamentals, browser event loops, DOM manipulation, and state coordination without relying on third-party UI libraries or heavy gaming engines.",
    problem: {
      title: "The Architectural Challenge",
      points: [
        "Modern web development heavily relies on frontend frameworks that abstract away core browser mechanics.",
        "Building multi-state interactive games in vanilla JavaScript demands rigorous architecture to avoid spaghetti DOM queries, memory leaks from uncleaned event listeners, and sluggish frame rendering.",
      ],
    },
    solution: {
      title: "Key Capabilities & Workflows",
      points: [
        "Typing Speed Challenge - Measures words per minute (WPM) and keystroke accuracy via high-resolution timestamp calculations.",
        "Memory Card Game - Card-flipping memory puzzle utilizing randomized array shuffling and non-blocking timeout delays.",
        "Rock Paper Scissors - Algorithmic opponent logic paired with round tracking and winning streak calculations.",
        "Number Guessing - Binary-search style deductive reasoning puzzle with dynamic range indicators and validation bounds.",
        "Whack a Mole - Reflex arcade test featuring randomized pop-up intervals and collision detection under time pressure.",
      ],
    },
    techStack: {
      frontend: [
        "Vanilla JavaScript (ES6+)",
        "Native DOM Event Architecture",
        "High-Resolution Timers",
      ],
      backend: [],
      data: [
        "HTML5 Semantic Structure",
        "CSS3 Grid & Flexbox",
        "Custom Theme Variables",
      ],
      deploy: [
        "Deterministic State Machines",
        "LocalStorage Score Tracking",
        "Responsive Coordinate Mapping",
      ],
    },
    impact:
      "Demonstrates that high-performance, engaging web experiences can be delivered with zero runtime dependencies through disciplined use of native browser APIs, clean event loops, and responsive CSS.",
    links: [
      {
        label: "Live Demo",
        url: "https://revou-fsse-feb26.github.io/milestone-2-Kevin12er/",
      },
      {
        label: "GitHub",
        url: "https://github.com/Revou-FSSE-Feb26/milestone-2-Kevin12er.git",
      },
    ],
  },
  {
    id: "expense-tracker-api",
    title: "Expense Tracker REST API",
    excerpt:
      "A NestJS and TypeScript-based REST API for recording financial transactions, managing expense categories, handling multi-payment accounts, and implementing a JWT-based authentication system..",
    overview:
      "The Expense Tracker API is a backend service designed to facilitate structured financial record-keeping. Built using a modular architecture with NestJS v12 and Prisma ORM v7, and backed by PostgreSQL, the system provides strictly validated and secure CRUD endpoints for managing users, payment accounts, categories, and transaction history.",
    problem: {
      title: "Problems and Challenge",
      points: [
        "Manual recording of financial transactions is often unstructured, as it is difficult to separate sources of funds (cash, bank, or e-wallet) from categories of expenditure.",
        "Strict input data validation is required on the server side to prevent inconsistencies in data relationships or invalid transaction amounts..",
        "The security of user data access must be ensured through modern authentication mechanisms, without compromising request performance.",
      ],
    },
    solution: {
      title: "Architectural Solutions",
      points: [
        "Build a modular architecture using NestJS that cleanly separates Auth, Account, Categories, and Transactions domains.",
        "Implement a relational database schema using PostgreSQL and Prisma ORM with PaymentMethod enum support (CASH, BANK, E_WALLET).",
        "Secure endpoints with JWT Authentication Guard and password encryption using bcryptjs.",
        "Enable global ValidationPipe with class-validator to ensure every DTO payload is validated and sanitized automatically.",
      ],
    },
    capabilities: {
      title: "Key Features",
      points: [
        "User Authentication: Secure registration and login using JSON Web Token (JWT) with 1-day expiry.",
        "Multi-Account Management: Record various payment methods (Cash, Bank, E-Wallet) with optional account numbers.",
        "Transaction Categorization: Manage unique expense categories for easier data grouping.",
        "Relational Transaction Recording: CRUD operations for transactions automatically linked to category and related account data.",
        "Automated Testing: Equipped with unit testing and end-to-end (E2E) testing using Vitest to maintain code reliability.",
      ],
    },
    techStack: {
      frontend: [], // This project is a pure Backend REST API service
      backend: [
        "NestJS v12",
        "TypeScript",
        "JWT Authentication",
        "class-validator",
        "bcryptjs",
        "Vitest",
      ],
      data: ["PostgreSQL", "Prisma ORM v7", "@prisma/adapter-pg"],
      deploy: [], // Deployment configuration not yet listed (such as Docker/cloud) in README
    },
    impact:
      "Produces a standardized, secure, and easily integrable backend foundation for various frontend platforms (web and mobile) thanks to consistent RESTful structure and unit testing coverage using Vitest.",
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/Kevin12er/Expense-Tracker-API",
      },
    ],
  },

  {
    id: "werent",
    title: "WeRent — Rental Marketplace",
    excerpt:
      "A collaborative rental marketplace project focused on product fitting insights, review aggregation, and real-time updates.",

    overview:
      "WeRent is a rental marketplace application developed as part of RevoU's PRD Implementation Project. Working in a cross-functional team, I contributed as a Backend Lead, focusing on review summary APIs, fitting distribution logic, and real-time review updates.",

    problem: {
      title: "The Problem",
      points: [
        "Users need clear fitting insights before deciding to rent a product.",
        "Review counts and fitting distributions need to be calculated accurately.",
        "Users need updated review information without manually refreshing the page.",
      ],
    },

    solution: {
      title: "The Solution",
      points: [
        "Developed RESTful APIs to provide product review summaries.",
        "Implemented fitting aggregation using the Largest Remainder Method to ensure percentage distributions total exactly 100%.",
        "Implemented Server-Sent Events (SSE) to notify clients when review data changes.",
        "Collaborated with frontend developers to align API contracts and response structures.",
      ],
    },

    capabilities: {
      title: "Key Contributions",
      points: [
        "Review count aggregation.",
        "Fitting distribution and overall fitting calculation.",
        "Real-time review update notifications using SSE.",
        "API validation, error handling, and testing.",
      ],
    },

    techStack: {
      frontend: ["Next.js", "React", "TypeScript"],
      backend: ["NestJS", "TypeScript"],
      data: ["Prisma ORM", "PostgreSQL"],
      deploy: ["Vercel"],
    },

    impact:
      "Delivered backend functionality that helps users understand product fitting through aggregated review data and receive timely updates when review information changes.",

    links: [
      {
        label: "Live Demo",
        url: "https://we-rent-frontend-pi.vercel.app/products/00000000-0000-4000-a000-000000000004",
      },
      {
        label: "Backend Repository",
        url: "https://github.com/Kijang-Lari/We-Rent-Backend",
      },
    ],
  },
  {
    id: "indonesian-error-explainer",
    title: "Indonesian Programming Error Explainer",
    excerpt:
      "An open-source TypeScript error explanation engine that helps beginner developers understand programming errors through simple Indonesian explanations.",
    overview:
      "Developed an Indonesian-first TypeScript error explanation engine designed to help beginner developers understand compiler errors instead of simply providing automatic fixes. The project uses TypeScript Compiler API, a rule-based knowledge base, and a modular architecture to collect, recognize, and explain programming diagnostics locally.",
    problem: {
      title: "The Problem",
      points: [
        "Beginner developers often struggle to understand technical TypeScript compiler messages, especially when learning programming concepts in a second language.",
        "Existing development workflows can expose error messages without providing beginner-friendly explanations of the underlying programming concepts.",
        "Automatically fixing errors does not always help beginners understand why their code failed or how to debug similar problems independently.",
      ],
    },
    solution: {
      title: "The Solution",
      points: [
        "Built a TypeScript error explanation engine that collects compiler diagnostics and matches them against a structured, rule-based knowledge base.",
        "Created Indonesian explanations covering error summaries, possible causes, related programming concepts, and debugging hints.",
        "Implemented diagnostic location handling to identify the source file, line, column, and relevant code range when available.",
        "Designed an unknown-error fallback to avoid providing misleading explanations for unsupported diagnostics.",
        "Designed the core engine independently from editor integrations, allowing future CLI and VS Code Extension development.",
      ],
    },
    capabilities: {
      title: "Engineering & AI Collaboration",
      points: [
        "Developed through intensive human-AI collaboration with ChatGPT (GPT by OpenAI), using AI as an active engineering partner throughout the development lifecycle.",
        "Used AI to explore architectural approaches, break down technical requirements, reason about TypeScript Compiler API integration, and evaluate implementation decisions.",
        "Collaborated with AI to investigate debugging issues, review code structure, refine technical explanations, and develop test scenarios.",
        "Used iterative AI-assisted development to accelerate learning, problem-solving, documentation, and implementation while retaining human ownership of technical decisions.",
        "Maintained a transparent development process by documenting AI contributions and distinguishing AI assistance from the product's actual runtime functionality.",
        "Implemented automated tests and package smoke tests to validate the engine and verify that its public package exports can be imported.",
      ],
    },
    techStack: {
      frontend: [],
      backend: ["Node.js", "TypeScript", "TypeScript Compiler API"],
      data: ["Rule-Based Knowledge Base", "JSON"],
      deploy: ["npm Package Build", "GitHub", "Node.js Test Runner"],
    },
    impact:
      "Established a working foundation for an Indonesian-first programming error explanation tool while demonstrating AI-assisted software engineering in practice. The project combines human technical direction with AI-assisted architecture exploration, debugging, implementation support, and testing. It also provides a reusable foundation for future CLI and VS Code integrations, with the core principle of helping developers understand errors rather than replacing their debugging process.",
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/Kevin12er/indonesian-error-explainer",
      },
      {
        label: "PRD V.0.1",
        url: "https://drive.google.com/file/d/1fq4YsnerTKXmkv5opQVFkI47LBOzEqJX/view?usp=sharing",
      },
    ],
  },
];

export function getCaseStudy(id: string) {
  return caseStudies.find((cs) => cs.id === id);
}
