export type ProjectCategory =
  | "AI & Machine Learning"
  | "Full Stack"
  | "Backend & Infrastructure";

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  color: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  details: string[];
  images: ProjectImage[];
  github: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "hiremeai",
    name: "HireMeAI",
    description:
      "AI-powered recruitment tooling for CV creation, evaluation, and job application assistance.",
    category: "AI & Machine Learning",
    tags: ["Next.js", "Python", "LLMs", "LangChain", "LangGraph"],
    color: "#dff6fb",
    overview:
      "A focused workspace for turning career intent into stronger applications.",
    problem:
      "Job seekers spend too much time translating experience into role-specific applications.",
    solution:
      "A guided product that combines structured CV data with AI-assisted writing and evaluation workflows.",
    architecture:
      "A Next.js interface connects to backend AI services through typed API boundaries and asynchronous job states.",
    details: [
      "Structured CV creation flow",
      "Role-aware evaluation prompts",
      "Human-readable feedback loops",
      "Accessible, responsive application UI",
    ],
    images: [
      {
        src: "/hireme-ai/Screenshot (14).png",
        alt: "",
      },
      {
        src: "/hireme-ai/Screenshot (15).png",
        alt: "",
      },
      {
        src: "/hireme-ai/Screenshot (16).png",
        alt: "",
      },
      {
        src: "/hireme-ai/Screenshot (17).png",
        alt: "",
      },
    ],
    github: "",
  },
  {
    slug: "doctor-ai",
    name: "Doctor AI",
    description:
      "An AI healthcare assistant concept using specialized agents, retrieval, and backend services.",
    category: "AI & Machine Learning",
    tags: ["RAG", "LangGraph", "Agents", "Python", "FastAPI", "NestJS"],
    color: "#e4f1ff",
    overview:
      "A research-driven assistant concept for making health information easier to navigate.",
    problem:
      "General health information can be fragmented, difficult to interpret, and disconnected from context.",
    solution:
      "Specialized AI workflows ground responses in curated information and route tasks to focused services.",
    architecture:
      "Retrieval, orchestration, and application services are separated so each can be evaluated independently.",
    details: [
      "Specialized agent roles",
      "Retrieval-augmented generation",
      "Source-aware response patterns",
      "Backend service boundaries",
    ],
    images: [
      {
        src: "/doctor-ai/Screenshot (5).png",
        alt: "",
      },
      {
        src: "/doctor-ai/Screenshot (6).png",
        alt: "",
      },
      {
        src: "/doctor-ai/Screenshot (7).png",
        alt: "",
      },
      {
        src: "/doctor-ai/Screenshot (8).png",
        alt: "",
      },
      {
        src: "/doctor-ai/Screenshot (9).png",
        alt: "",
      },
      {
        src: "/doctor-ai/Screenshot (10).png",
        alt: "",
      },
      {
        src: "/doctor-ai/Screenshot (11).png",
        alt: "",
      },
      {
        src: "/doctor-ai/Screenshot (12).png",
        alt: "",
      },
    ],
    github: "",
  },
  {
  slug: "reservez-hotel-booking-platform",
  name: "Reservez",
  description:
    "A full-stack hotel booking and management platform built with Vue.js, Express.js, MongoDB, and Socket.IO.",
  category: "Full Stack",
  tags: [
    "Vue.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "Socket.IO",
    "JWT",
    "Google OAuth",
    "Docker",
  ],
  color: "#e8f4f6",
  overview:
    "A hotel booking platform that helps travelers discover and book properties, while giving hotel owners and administrators tools to manage hotels, rooms, reservations, and users.",
  problem:
    "Managing hotel listings, room availability, reservations, customer communication, and booking updates across separate tools can be inefficient and lead to missed or inaccurate information.",
  solution:
    "A centralized web application for hotel discovery and booking, with property and room management, reservation workflows, real-time chat and notifications, and an admin dashboard.",
  architecture:
    "A Vue.js frontend and admin dashboard communicate with an Express.js REST API backed by MongoDB and Mongoose. JWT and Google OAuth provide authentication, Socket.IO handles real-time chat and notifications, and Multer manages image uploads. Docker Compose runs the applications alongside MongoDB.",
  details: [
    "Hotel search with location, price, rating, and room filters",
    "Hotel and room listing management for property owners",
    "Booking requests with confirmation and cancellation workflows",
    "JWT authentication and Google OAuth login",
    "Role-based access for customers, owners, and administrators",
    "Real-time customer and hotel-owner chat with Socket.IO",
    "Notifications for bookings and account updates",
    "Hotel image uploads",
    "Email verification, password reset, and booking emails",
    "Admin dashboard for managing users, hotels, and bookings",
    "MongoDB persistence with Mongoose",
    "Docker Compose setup for the application and database",
  ],
  images: [
      {
        src: "/reservez/Screenshot (10).png",
        alt: "",
      },
      {
        src: "/reservez/Screenshot (11).png",
        alt: "",
      },
      {
        src: "/reservez/Screenshot (12).png",
        alt: "",
      },
      {
        src: "/reservez/Screenshot (13).png",
        alt: "",
      },
      {
        src: "/reservez/Screenshot (14).png",
        alt: "",
      },
      {
        src: "/reservez/Screenshot (15).png",
        alt: "",
      },
    ],
  github: "https://github.com/iskandar-boukhenoufa23/reservez",
},
  {
    slug: "errorsolution",
    name: "ErrorSolution",
    description:
      "Semantic retrieval for finding relevant solutions to programming errors faster.",
    category: "Backend & Infrastructure",
    tags: ["Embeddings", "Search", "TypeScript"],
    color: "#e8f7f4",
    overview:
      "A developer utility that turns opaque error messages into useful search context.",
    problem:
      "Searching exact error text often misses solutions written with different wording.",
    solution:
      "Semantic representations connect an error to related explanations, fixes, and discussions.",
    architecture:
      "A typed ingestion and query pipeline prepares content for embedding search and presents ranked results.",
    details: [
      "Error normalization",
      "Semantic retrieval",
      "Ranked solution cards",
      "Developer-first interaction model",
    ],
    images: [
      {
        src: "/error_solution/Screenshot_20261209-230030.png",
        alt: "",
      },
      {
        src: "/error_solution/Screenshot_20261209-230408.png",
        alt: "",
      },
      {
        src: "/error_solution/Screenshot_20261209-230529.png",
        alt: "",
      },
      {
        src: "/error_solution/Screenshot_20261209-230614.png",
        alt: "",
      },
      {
        src: "/error_solution/Screenshot_20261209-230629.png",
        alt: "",
      },
    ],
    github: "",
  },
  {
    slug: "stocksocean",
    name: "StocksOcean",
    description: "A digital asset marketplace built with Next.js and Supabase.",
    category: "Full Stack",
    tags: ["Next.js", "Supabase", "Marketplace"],
    color: "#eef5ff",
    overview:
      "A polished marketplace foundation for discovering and managing digital assets.",
    problem:
      "Digital asset catalogs need clear discovery, trustworthy metadata, and simple flows.",
    solution:
      "A responsive storefront experience backed by structured data and authenticated operations.",
    architecture:
      "Next.js routes compose the experience while Supabase provides data, auth, and storage primitives.",
    details: [
      "Marketplace browsing",
      "Supabase-backed records",
      "Responsive product surfaces",
      "Reusable catalog components",
    ],
    images: [
      {
        src: "/stock-ocean/Screenshot (34).png",
        alt: "",
      },
      {
        src: "/stock-ocean/Screenshot (35).png",
        alt: "",
      },
      {
        src: "/stock-ocean/Screenshot (36).png",
        alt: "",
      },
      {
        src: "/stock-ocean/Screenshot (37).png",
        alt: "",
      },
      {
        src: "/stock-ocean/Screenshot (38).png",
        alt: "",
      },
      {
        src: "/stock-ocean/Screenshot (39).png",
        alt: "",
      },
    ],
    github: "",
  },
  {
  slug: "venezia-parfum-tracker",
  name: "Venezia Parfum Tracker",
  description:
    "A desktop perfume inventory and point-of-sale management application built with Electron, Vue.js, and Prisma.",
  category: "Full Stack",
  tags: [
    "Electron",
    "Vue.js",
    "JavaScript",
    "Prisma",
    "SQLite",
    "Vite",
    "IPC",
    "Desktop Development",
  ],
  color: "#f8e9ee",
  overview:
    "A desktop management system designed to streamline perfume shop operations through inventory tracking, sales processing, and stock monitoring.",
  problem:
    "Managing perfume oils, bottles, inventory levels, and daily sales manually can lead to stock inaccuracies, calculation errors, and inefficient checkout operations.",
  solution:
    "A desktop application that centralizes product and bottle inventory, provides a point-of-sale interface, automates sales calculations, and monitors stock levels through an integrated notification system.",
  architecture:
    "An Electron desktop architecture with a Vue.js renderer, a secure preload layer using contextBridge, and an Electron main process handling IPC communication. Prisma ORM manages SQLite persistence, while modular IPC handlers separate product, bottle, category, sales, authentication, and notification operations.",
  details: [
    "Desktop application built with Electron and Vue.js",
    "Point-of-sale interface with interactive shopping cart",
    "Perfume oil and bottle inventory management",
    "Automated revenue and product cost calculations",
    "Custom perfume dispensing without bottle stock deduction",
    "Low-stock monitoring and automated notifications",
    "Prisma ORM with SQLite database integration",
    "Modular IPC architecture with secure preload communication",
    "Sales history and inventory tracking",
  ],
  images: [
    {src: "/perfum_stock_management/Screenshot (6).png", alt: "Venezia Parfum Tracker interface screenshot 1"},
    {src: "/perfum_stock_management/Screenshot (7).png", alt: "Venezia Parfum Tracker interface screenshot 2"},
    {src: "/perfum_stock_management/Screenshot (8).png", alt: "Venezia Parfum Tracker interface screenshot 3"},
    {src: "/perfum_stock_management/Screenshot (9).png", alt: "Venezia Parfum Tracker interface screenshot 4"},
  ],
  github: "",
},
  {
    slug: "stock-mlops-pipeline",
    name: "Stock MLOps Pipeline",
    description:
      "A financial time-series pipeline for ingestion, training, tracking, and prediction workflows.",
    category: "Backend & Infrastructure",
    tags: ["Python", "MLflow", "Docker"],
    color: "#e9f8f5",
    overview:
      "An engineering study in making model workflows reproducible and inspectable.",
    problem:
      "Notebook-based experiments make it difficult to compare runs and operationalize predictions.",
    solution:
      "A repeatable pipeline separates ingestion, training, tracking, and inference responsibilities.",
    architecture:
      "Containerized jobs move data through explicit stages with experiment metadata captured alongside outputs.",
    details: [
      "Data ingestion stage",
      "Training and evaluation",
      "Experiment tracking with MLflow",
      "Containerized execution",
    ],
    images: [
    ],
    github: "",
  },
  {
  slug: "finsight-ai",
  name: "FinSight AI",
  description:
    "A multi-agent financial analyst system built with LangGraph and MCP, featuring supervisor orchestration, input guardrails, and human-in-the-loop report approval.",
  category: "AI & Machine Learning",
  tags: [
    "Python",
    "FastAPI",
    "LangGraph",
    "LangChain",
    "Multi-Agent Systems",
    "MCP",
    "Alpha Vantage",
    "Tavily",
  ],
  color: "#e8f1ff",
  overview:
    "An AI-powered financial research assistant that coordinates specialized agents to analyze companies, retrieve market data, and generate reviewable financial reports.",
  problem:
    "Financial research requires gathering information from multiple sources, analyzing market data, and validating findings. Uncontrolled AI-generated reports can also contain inaccurate or unsupported information.",
  solution:
    "A supervisor-based multi-agent architecture that delegates financial research tasks, retrieves external data through MCP integrations, validates user requests with guardrails, and requires human approval before finalizing reports.",
  architecture:
    "A FastAPI backend routes requests through input guardrails into a LangGraph Supervisor that coordinates specialized financial analysis, market data, and research agents. MCP integrations connect agents to Alpha Vantage and Tavily, while persistent conversation threads and human-in-the-loop approval manage report generation and revisions.",
  details: [
    "Supervisor-based multi-agent orchestration with LangGraph",
    "Input guardrails for financial request validation",
    "MCP integrations with Alpha Vantage and Tavily",
    "Specialized financial analysis and research agents",
    "Human-in-the-loop report approval and revision workflows",
    "Persistent conversation threads and FastAPI endpoints",
  ],
  images: [
    {src: "/finsight/Screenshot (2).png", alt: "FinSight AI interface screenshot 1"},
    {src: "/finsight/Screenshot (3).png", alt: "FinSight AI interface screenshot 2"},
    {src: "/finsight/Screenshot (4).png", alt: "FinSight AI interface screenshot 3"},
    {src: "/finsight/Screenshot (5).png", alt: "FinSight AI interface screenshot 4"},
  ],
  github:
    "https://github.com/iskandar-boukhenoufa23/Financial-AI-Assistant",
},
  {
    slug: "flowmind",
    name: "FlowMind",
    description:
      "An intelligent scheduling assistant for calendars, priorities, and conflicts.",
    category: "AI & Machine Learning",
    tags: ["AI", "Scheduling", "Productivity"],
    color: "#e0f5fb",
    overview:
      "A calm planning assistant that helps people make space for meaningful work.",
    problem:
      "Calendars show commitments but rarely help resolve competing priorities.",
    solution:
      "FlowMind analyzes constraints, priorities, and open time to suggest practical schedules.",
    architecture:
      "Calendar data is normalized into scheduling constraints, then surfaced through an explainable assistant UI.",
    details: [
      "Priority-aware planning",
      "Conflict resolution",
      "Explainable suggestions",
      "Calendar-centered interface",
    ],
    images: [],
    github: "",
  },
  {
    slug: "university-rental-platform",
    name: "University Rental Platform",
    description:
      "A platform designed to simplify university accommodation discovery and rental management.",
    category: "Full Stack",
    tags: ["Next.js", "TypeScript", "Database", "Authentication"],
    color: "#f0eaff",
    overview:
      "A digital platform connecting students with available university accommodation and rental opportunities.",
    problem:
      "Finding suitable student accommodation and managing rental information can be fragmented and time-consuming.",
    solution:
      "A centralized platform for browsing accommodation, managing listings, and handling rental-related interactions.",
    architecture:
      "A full-stack application connects a responsive frontend to backend APIs and persistent database services.",
    details: [
      "Accommodation listings",
      "Student-oriented discovery",
      "Rental management workflows",
      "Responsive user interface",
    ],
    images: [
      {
        src: "/rental-university-platform/Screenshot (30).png",
        alt: "University rental platform interface screenshot 1",
      },
      {
        src: "/rental-university-platform/Screenshot (31).png",
        alt: "University rental platform interface screenshot 2",
      },
      {
        src: "/rental-university-platform/Screenshot (32).png",
        alt: "University rental platform interface screenshot 3",
      },
    ],
    github: "https://github.com/iskan-dar05/university_rental_platform",
  },
  {
    slug: "spelling-kids",
    name: "Spelling Kids",
    description:
      "An interactive spelling and vocabulary learning platform for young children.",
    category: "Full Stack",
    tags: ["React Native", "Expo", "NestJS", "Prisma", "PostgreSQL"],
    color: "#fff0e8",
    overview:
      "A child-friendly learning application that makes spelling practice engaging and structured.",
    problem:
      "Young learners need simple, interactive exercises and a way for parents to follow their progress.",
    solution:
      "A mobile learning platform with parent-managed child profiles, spelling exercises, and learning progress tracking.",
    architecture:
      "An Expo React Native application communicates with a NestJS backend using Prisma and PostgreSQL.",
    details: [
      "Parent authentication",
      "Child profile management",
      "Interactive spelling exercises",
      "Learning progress tracking",
    ],
    images: [
      {
        src: "/spelling-kids/1.jpg",
        alt: "Spelling Kids interface screenshot 1",
      },
      {
        src: "/spelling-kids/2.jpg",
        alt: "Spelling Kids interface screenshot 1",
      },
      {
        src: "/spelling-kids/3.jpg",
        alt: "Spelling Kids interface screenshot 1",
      },
      {
        src: "/spelling-kids/4.jpg",
        alt: "Spelling Kids interface screenshot 1",
      },
      {
        src: "/spelling-kids/5.jpg",
        alt: "Spelling Kids interface screenshot 1",
      },
  ],
    github: "",
  },
  {
    slug: "livraison-confirmation",
    name: "Livraison Confirmation",
    description:
      "A delivery confirmation application designed to streamline delivery tracking and status verification.",
    category: "Full Stack",
    tags: ["TypeScript", "React Native", "Backend", "API"],
    color: "#e5f6ee",
    overview:
      "A delivery workflow application focused on making confirmation and status tracking straightforward.",
    problem:
      "Delivery operations need a reliable way to verify completed deliveries and keep status information organized.",
    solution:
      "A digital workflow for recording delivery confirmations and managing delivery status updates.",
    architecture:
      "A frontend application communicates with backend services through API endpoints to manage delivery records and confirmation states.",
    details: [
      "Delivery status management",
      "Delivery confirmation workflow",
      "Structured delivery records",
      "API-based backend integration",
    ],
    images: [],
    github: "",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
