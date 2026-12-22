export type NavLink = {
  label: string;
  href: string;
};

export type ProjectCategory = "ai" | "web" | "design";

export const projectCategories: { value: ProjectCategory; label: string }[] = [
  { value: "ai", label: "AI & Automation" },
  { value: "web", label: "Web" },
  { value: "design", label: "Design" }
];

export type Project = {
  title: string;
  slug: string;
  /** Filter category; mirrors the category column in REQUIREMENTS.md §3. */
  category: ProjectCategory;
  subtitle: string;
  role: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  techStack: string[];
  result?: string;
  demoLinks?: { label: string; href: string }[];
  websiteLinks?: { label: string; href: string }[];
  prototypeLinks?: { label: string; href: string }[];
  sourceLinks?: { label: string; href: string }[];
  /** Real captures of the product (live site, local run or demo video), in public/projects. The first one is the row thumbnail. */
  snapshots?: { src: string; width: number; height: number; alt: string; caption: string }[];
  /** One short word shown as a glass badge on the project row (use on one project at most). */
  badge?: string;
  embedUrl?: string;
  embedTitle?: string;
  architecture?: string;
  caseStudySections?: { title: string; content: string }[];
};

export type Experience = {
  title: string;
  company: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  tags?: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Education = {
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  focusAreas: string[];
};

export type Organization = {
  title: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
};

export type Patent = {
  title: string;
  name: string;
  status: string;
  year: string;
  description: string;
};

export type SocialLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const personalInfo = {
  name: "Ridho Muhammad Dafi",
  shortName: "Ridho",
  role: "Fullstack & AI Developer",
  headline:
    "Building full-stack applications, AI agents, and on-premise healthcare systems.",
  description:
    "Fullstack & AI Developer focused on full-stack web development, AI agents, local LLM deployment, and data-driven systems. I build practical digital solutions using Next.js, TypeScript, PostgreSQL, Ollama, VoltAgent, RAG, and on-premise infrastructure.",
  currentRole: "AI Developer at PT Mustika Ratu Tbk",
  location: "DKI Jakarta, Indonesia",
  timeZone: "Asia/Jakarta",
  education: "B.A.Sc. Computer, Multimedia Engineering Technology, PENS (2022 - 2026)",
  availability: "Open to Internship, Full-time, Freelance, and Collaboration opportunities",
  email: "eridhooo19@gmail.com",
  phone: "089684044070",
  showPublicPhone: true,
  cvPath: "/cv.pdf",
  siteUrl: "https://portfolioridho-sandy.vercel.app"
};

/** Short facts for the About list; every line is taken from the CV. */
export const aboutPoints: { icon: "user" | "briefcase" | "health" | "patent" | "education" | "open"; text: string }[] = [
  { icon: "user", text: personalInfo.description },
  {
    icon: "briefcase",
    text: "Currently an AI Developer at PT Mustika Ratu Tbk (MagangHub Internship Program), building an enterprise AI agent system with VoltAgent, Next.js, and TypeScript."
  },
  {
    icon: "health",
    text: "Led DARSI Nurse, an on-premise generative AI nurse assistant evaluated with 150 automated test scenarios across five workflows."
  },
  {
    icon: "patent",
    text: "Patent claim pending (2025): automatic digital form filling through voice transcription and context interpretation using STT and LLMs."
  },
  {
    icon: "education",
    text: "Computer, Multimedia Engineering Technology at Politeknik Elektronika Negeri Surabaya (2022 - 2026), GPA 3.7 / 4.0."
  },
  { icon: "open", text: "Open to internship, full-time, freelance, and collaboration opportunities." }
];

export const navLinks: NavLink[] = [
  // `#home` remains a valid anchor on the profile section; the monogram links home.
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export const projects: Project[] = [
  {
    title: "Ratu AI",
    slug: "ratu-ai",
    category: "ai",
    badge: "New",
    subtitle: "Enterprise AI Agent Platform for Mustika Ratu",
    role: "AI Developer",
    shortDescription:
      "An enterprise AI agent platform integrating internal company databases, business tools, and knowledge retrieval through web and WhatsApp interfaces.",
    fullDescription:
      "Ratu AI was built for PT Mustika Ratu Tbk so employees can interact with company knowledge and internal systems, with controlled database access and human approval for sensitive actions.",
    features: [
      "Web and WhatsApp AI agent interfaces",
      "AI agent orchestration and tool calling with VoltAgent",
      "Intelligent routing and interaction with internal business data",
      "RAG with document ingestion, embedding-based retrieval, PDF processing, and OCR",
      "Semantic knowledge search",
      "PostgreSQL and MySQL with controlled read/write operations",
      "SQL safeguards and role-based permissions",
      "Human-in-the-loop approval workflows",
      "Business workflows: employee overtime requests, recruitment data, ticket management, and approvals"
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "VoltAgent",
      "PostgreSQL",
      "MySQL",
      "Ollama",
      "RAG",
      "AI SDK",
      "Baileys",
      "REST API"
    ],
    sourceLinks: [{ label: "GitHub Repository", href: "https://github.com/wholelottarido/ai-agent-mustikaratu" }],
    snapshots: [
      {
        src: "/projects/ratu-ai-chat.webp",
        width: 1440,
        height: 900,
        alt: "Ratu AI chat screen for the Marketing assistant with four suggested questions and a message box.",
        caption: "Department assistant, run locally with a demo account and no company data."
      },
      {
        src: "/projects/ratu-ai-login.webp",
        width: 1440,
        height: 900,
        alt: "Ratu AI sign-in card with portal and company account tabs.",
        caption: "Sign-in with a portal or company account."
      }
    ],
    caseStudySections: [
      {
        title: "Overview",
        content:
          "An enterprise AI agent platform that connects internal company databases, business tools, and knowledge retrieval, available through a web interface and WhatsApp."
      },
      {
        title: "Agent Orchestration",
        content:
          "AI agent orchestration and tool-calling workflows were built with VoltAgent, supporting intelligent routing and interaction with internal business data."
      },
      {
        title: "Knowledge Retrieval",
        content:
          "RAG capabilities cover document ingestion, embedding-based retrieval, PDF processing, OCR, and semantic knowledge search."
      },
      {
        title: "Data Access & Safeguards",
        content:
          "PostgreSQL and MySQL are integrated with controlled read/write operations, SQL safeguards, role-based permissions, and human-in-the-loop approval for database writes and sensitive business actions."
      },
      {
        title: "Testing",
        content:
          "Business workflows, including employee overtime requests, recruitment data, ticket management, and approval processes, were developed and tested, along with agent routing, tool execution, database connectivity, and access permissions."
      }
    ]
  },
  {
    title: "DARSI Nurse",
    slug: "darsi-nurse",
    category: "ai",
    subtitle: "Digital Assistant for Rumah Sakit Islam Supporting Nurse",
    role: "Project Leader, AI Researcher, Fullstack Developer",
    shortDescription:
      "An on-premise generative AI nurse assistant system that supports triage, monitoring, SOAP notes, ICD-10 recommendation, and nurse operations.",
    fullDescription:
      "DARSI Nurse is an on-premise generative AI-based assistant built to support clinical workflows while keeping patient data inside local infrastructure.",
    features: [
      "Patient triage workflow",
      "Patient monitoring",
      "SOAP notes generation",
      "Clinical notes generation",
      "ICD-10 recommendation",
      "Nurse operational assistance",
      "AI agent workflow with tool calling",
      "PostgreSQL-based patient data integration",
      "Local LLM inference using Ollama",
      "On-premise deployment using Nginx",
      "Automated system evaluation with 150 test scenarios"
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "VoltAgent",
      "Ollama",
      "Nginx",
      "REST API",
      "Local LLM",
      "AI Agent",
      "On-Premise Deployment"
    ],
    result:
      "Evaluated using 150 automated test scenarios across five workflows to measure accuracy, task success, tool success, and response time.",
    demoLinks: [{ label: "YouTube Demo", href: "https://youtu.be/l5EpjDPgvjk" }],
    sourceLinks: [{ label: "GitHub Repository", href: "https://github.com/wholelottarido/darsi_nurse" }],
    architecture:
      "Nurse/User -> Next.js Interface -> Backend API -> VoltAgent AI Agent -> Ollama Local LLM -> PostgreSQL -> Clinical Workflow Response",
    snapshots: [
      {
        src: "/projects/darsi-nurse-triage.webp",
        width: 976,
        height: 610,
        alt: "DARSI Nurse patient page with a SOAP clinical summary beside the triage chat.",
        caption: "Triage chat beside the SOAP summary, from the demo video (dummy patient)."
      },
      {
        src: "/projects/darsi-nurse-assistant.webp",
        width: 1264,
        height: 640,
        alt: "DARSI Nurse assistant answering a question about general fever and cough care.",
        caption: "Nurse assistant with general care guidance, from the demo video."
      }
    ],
    caseStudySections: [
      {
        title: "Project Overview",
        content:
          "DARSI Nurse explores how generative AI can support nurses with structured and traceable workflows in a local healthcare environment."
      },
      {
        title: "Problem",
        content:
          "Nurse workflows need fast access to patient information, structured notes, triage support, and operational assistance while maintaining strict control over sensitive data."
      },
      {
        title: "Solution",
        content:
          "The system combines a web interface, backend API, PostgreSQL, VoltAgent, Ollama local inference, and Nginx into one on-premise healthcare support platform."
      },
      {
        title: "My Role",
        content:
          "I led task distribution, development flow, team coordination, and feature implementation planning. I also contributed to AI agent workflow design, database integration, local LLM orchestration, and automated evaluation."
      },
      {
        title: "Testing & Evaluation",
        content:
          "The system was measured using 150 automated test scenarios spanning five workflows, focusing on accuracy, task success, tool success, and response time."
      }
    ]
  },
  {
    title: "HIPMI Beyond the Court",
    slug: "hipmi-beyond-the-court",
    category: "web",
    subtitle: "Event Management Platform for Novara & HIPMI PT UNJ",
    role: "Full-Stack Web Developer",
    shortDescription:
      "A full-stack event management platform for padel tournaments and fun matches, covering registration, payment verification, automated QR ticket delivery, and attendance tracking.",
    fullDescription:
      "HIPMI Beyond the Court was developed for Novara and HIPMI PT UNJ. It supports individual and team registration for padel tournaments and fun matches, from sign-up and payment verification to QR-based attendance.",
    features: [
      "Individual and team registration",
      "Transaction-based quota management",
      "Payment proof uploads with administrative approval",
      "Automated QR code ticket delivery via email",
      "QR-based attendance tracking with duplicate check-in prevention",
      "Role-based access control (RBAC)",
      "Administrative dashboard for participants, payments, and attendance",
      "Financial reporting with CSV export"
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Zod",
      "Nodemailer",
      "Vitest",
      "EasyPanel"
    ],
    websiteLinks: [{ label: "Live Website", href: "https://beyondthecourt.cloud/" }],
    sourceLinks: [{ label: "GitHub Repository", href: "https://github.com/wholelottarido/novara-hipmi" }],
    snapshots: [
      {
        src: "/projects/hipmi-home.webp",
        width: 1440,
        height: 900,
        alt: "HIPMI Beyond the Court landing page with the event title over a blue padel court.",
        caption: "Landing page."
      },
      {
        src: "/projects/hipmi-register.webp",
        width: 1440,
        height: 900,
        alt: "Registration page offering a team format and an individual format.",
        caption: "Choosing a team or individual registration."
      },
      {
        src: "/projects/hipmi-ticket.webp",
        width: 1440,
        height: 900,
        alt: "Ticket lookup form asking for a registration number and email.",
        caption: "Registration and ticket lookup."
      }
    ],
    caseStudySections: [
      {
        title: "Monorepo Structure",
        content:
          "A monorepo architecture separates the frontend, backend, and shared API contracts to improve maintainability and type consistency."
      },
      {
        title: "Quota Management",
        content:
          "Quotas are managed in database transactions using PostgreSQL row-level locking, which prevents overbooking during concurrent registrations."
      },
      {
        title: "Payment & Ticketing",
        content:
          "Participants upload payment proof, administrators approve it, and a QR code ticket is then delivered automatically via email."
      },
      {
        title: "Attendance & Administration",
        content:
          "QR-based attendance tracking prevents duplicate check-ins. Administrators manage participants, payments, attendance, and financial reports with CSV export, under role-based access control."
      },
      {
        title: "Testing",
        content:
          "Unit and integration tests with Vitest and Supertest validate the registration, payment, authentication, and ticketing workflows."
      },
      {
        title: "Deployment",
        content:
          "The application is deployed and managed on a Linux VPS using EasyPanel, with separate development and production database environments."
      }
    ]
  },
  {
    title: "SapaDARSI & SapaBidan",
    slug: "sapadarsi-sapabidan",
    category: "ai",
    subtitle: "AI Healthcare Consultation Platform",
    role: "Fullstack Developer, AI Workflow Developer",
    shortDescription:
      "AI-powered healthcare consultation platforms supporting doctor, midwife, and pharmacist workflows for RSI Surabaya A. Yani.",
    fullDescription:
      "SapaDARSI and SapaBidan provide patient consultation, live monitoring, approval workflows, and pharmacy operations with local AI support.",
    features: [
      "Patient dashboard",
      "Consultation chat",
      "Staff portal",
      "Admin portal",
      "Doctor monitoring page",
      "Midwife monitoring page",
      "Live consultation monitoring",
      "Pharmacist prescription workflow",
      "PDF prescription upload",
      "Prescription parsing",
      "Pharmacy order tracking",
      "Receipt generation",
      "Telegram Bot approval workflow",
      "Server-Sent Events real-time monitoring",
      "AI workflow integration using local models and VoltAgent"
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "VoltAgent",
      "Ollama",
      "NVIDIA Nemotron",
      "Telegram Bot API",
      "PM2",
      "REST API",
      "Server-Sent Events",
      "Nginx",
      "Local LLM",
      "AI Agent"
    ],
    demoLinks: [
      { label: "SapaDARSI Demo", href: "https://youtu.be/Qm7o2pf02no" },
      { label: "SapaBidan Demo", href: "https://youtu.be/MUWwq-IfSbs" }
    ],
    architecture:
      "Patient -> Consultation Chat -> Next.js API Routes -> AI Workflow -> PostgreSQL -> Staff Monitoring / Telegram Approval / Pharmacy Workflow",
    snapshots: [
      {
        src: "/projects/sapadarsi-sapabidan.webp",
        width: 1440,
        height: 900,
        alt: "Three mobile screens: a SapaDARSI midwife consultation, a SapaBidan consultation, and the staff view with a button to take over the chat.",
        caption: "SapaDARSI consultation, SapaBidan consultation, and staff monitoring, from the demo videos."
      }
    ],
    caseStudySections: [
      {
        title: "Project Overview",
        content:
          "These platforms were built to streamline consultation and staff coordination across multiple healthcare roles."
      },
      {
        title: "Problem",
        content:
          "The clinic needed a single consultation system that could monitor ongoing conversations, manage prescriptions, and keep staff workflows synchronized in real time."
      },
      {
        title: "Solution",
        content:
          "I helped build an end-to-end platform that combines consultation chat, real-time monitoring, Telegram approval, and pharmacy processing."
      },
      {
        title: "Real-Time Monitoring",
        content:
          "Server-Sent Events were used to keep staff and monitoring dashboards updated without manual refreshes."
      },
      {
        title: "Pharmacist Workflow",
        content:
          "Prescription uploads, parsing, order tracking, and receipt generation were designed as a structured processing pipeline."
      }
    ]
  },
  {
    title: "Abadi Jaya Film",
    slug: "abadi-jaya-film",
    category: "web",
    subtitle: "Corporate Web Application",
    role: "Fullstack Web Developer",
    shortDescription:
      "A corporate web application with a custom warranty validation engine and optimized database querying for real-time tracking.",
    fullDescription:
      "Abadi Jaya Film focuses on reliable business workflows, structured backend logic, and real-time tracking for warranty validation.",
    features: [
      "Corporate web application",
      "Custom warranty validation engine",
      "Optimized database querying",
      "Real-time tracking",
      "Structured backend logic"
    ],
    techStack: ["React", "Vite", "Tailwind CSS", "Express.js", "MySQL", "REST API"],
    websiteLinks: [{ label: "Live Website", href: "https://www.abadijayafilm.com/" }],
    sourceLinks: [{ label: "GitHub Repository", href: "https://github.com/00dho/abadijaya" }],
    snapshots: [
      {
        src: "/projects/abadi-jaya-home.webp",
        width: 1440,
        height: 900,
        alt: "Abadi Jaya Film landing page with a dark car photo and buttons for the warranty check and products.",
        caption: "Landing page."
      },
      {
        src: "/projects/abadi-jaya-warranty.webp",
        width: 1440,
        height: 900,
        alt: "Warranty check form asking for a phone number.",
        caption: "Warranty check by phone number."
      },
      {
        src: "/projects/abadi-jaya-products.webp",
        width: 1440,
        height: 900,
        alt: "Window film product cards with specifications and starting prices.",
        caption: "Product range."
      }
    ],
    caseStudySections: [
      {
        title: "Overview",
        content:
          "Built as a business-facing web application to support structured operational tracking."
      },
      {
        title: "Development Highlight",
        content:
          "The most important technical focus was a custom warranty validation engine paired with fast database querying for responsive tracking."
      }
    ]
  },
  {
    title: "Rent-A-Top",
    slug: "rent-a-top",
    category: "web",
    subtitle: "Laptop Rental Platform",
    role: "Full-Stack Web Developer",
    shortDescription:
      "A laptop rental platform featuring modular components, state management, and an integrated booking workflow.",
    fullDescription:
      "Rent-A-Top lets customers browse available laptops, compare specifications and daily prices, and place a rental through a cart and checkout, while administrators manage the catalogue and incoming orders.",
    features: [
      "Laptop catalogue with search and price sorting",
      "Laptop detail pages with specifications and daily rates",
      "Registration and login",
      "Cart, checkout, and rental history",
      "Admin dashboard for laptops and rental orders",
      "Role-based route protection"
    ],
    techStack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MySQL", "JWT"],
    websiteLinks: [{ label: "Live Website", href: "https://rental-laptop-nine.vercel.app/" }],
    sourceLinks: [{ label: "GitHub Repository", href: "https://github.com/wholelottarido/Rental-Laptop" }],
    snapshots: [
      {
        src: "/projects/rent-a-top-catalog.webp",
        width: 1440,
        height: 900,
        alt: "Rent-A-Top catalogue with five laptops, a search field and price sorting.",
        caption: "Catalogue with search and price sorting."
      },
      {
        src: "/projects/rent-a-top-detail.webp",
        width: 1440,
        height: 900,
        alt: "Laptop detail page for a Dell Latitude 7400 with specification, daily price and a rent button.",
        caption: "Laptop detail page."
      },
      {
        src: "/projects/rent-a-top-register.webp",
        width: 1440,
        height: 900,
        alt: "Rent-A-Top account registration form.",
        caption: "Account registration."
      }
    ],
    caseStudySections: [
      {
        title: "Booking Workflow",
        content:
          "Customers add laptops to a cart and complete a checkout. Rental orders are written in a database transaction, and each customer can follow their orders in a rental history."
      },
      {
        title: "Administration",
        content:
          "Administrators add, update, and change the status of laptops, and review and update rental orders from a protected dashboard."
      },
      {
        title: "Application Structure",
        content:
          "A React client with reusable components and client-side routing talks to a separate Express REST API backed by MySQL."
      }
    ]
  },
  {
    title: "Calmify",
    slug: "calmify",
    category: "design",
    subtitle: "Mobile App UI Design",
    role: "UI/UX Designer",
    shortDescription:
      "A mental health mobile app UI design focused on calm interaction flows, supportive navigation, and clean presentation for sensitive user moments.",
    fullDescription:
      "Calmify is a mobile app UI concept for mental health support, designed to feel gentle, clear, and reassuring across the core user journey.",
    features: [
      "Mental health focused interface",
      "Calming visual hierarchy",
      "Low-stress navigation flow",
      "Mobile-first screen design",
      "Prototype-ready UI components"
    ],
    techStack: ["Figma", "UI/UX Design", "Mobile App", "Design System", "Prototype"],
    prototypeLinks: [
      {
        label: "Figma Prototype",
        href: "https://www.figma.com/proto/aboAMSW4HM8g3F4JEjmAbL/Project-Intern--1--Mental-Health-App-?node-id=27-3306&p=f&t=TfsIuImnjDbnk6sX-1&scaling=scale-down&content-scaling=fixed&page-id=1%3A3&starting-point-node-id=10%3A4405&show-proto-sidebar=1"
      }
    ],
    embedUrl:
      "https://embed.figma.com/proto/aboAMSW4HM8g3F4JEjmAbL/Project-Intern--1--Mental-Health-App-?node-id=27-3306&p=f&scaling=scale-down&content-scaling=fixed&page-id=1%3A3&starting-point-node-id=10%3A4405&show-proto-sidebar=1&embed-host=share",
    caseStudySections: [
      {
        title: "Overview",
        content:
          "Calmify explores how a mental health app can feel safe, simple, and supportive through visual design and interaction choices."
      },
      {
        title: "Design Highlight",
        content:
          "The design direction emphasizes calm spacing, soft visual rhythm, and a clear flow so users can move through the app without cognitive overload."
      }
    ]
  },
  {
    title: "Kaki Lima",
    slug: "kaki-lima",
    category: "design",
    subtitle: "Mobile App UI Design",
    role: "UI/UX Designer",
    shortDescription:
      "A mobile app UI design for UMKM support that focuses on accessible browsing, practical product discovery, and transaction-friendly screens.",
    fullDescription:
      "Kaki Lima is a mobile app UI concept for helping small merchants present products and support user ordering in a more organized way.",
    features: [
      "UMKM product browsing flow",
      "Simple mobile shopping journey",
      "Clear call-to-action hierarchy",
      "Responsive design system",
      "Prototype-oriented screen structure"
    ],
    techStack: ["Figma", "UI/UX Design", "Mobile App", "Design System", "Prototype"],
    prototypeLinks: [
      {
        label: "Figma Prototype",
        href: "https://www.figma.com/proto/mqoeid5caCWwRilPGolJuZ/Project-2--KakiLima?node-id=2-277&p=f&t=fZ9gb6Bqlun5Xhcc-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A277&show-proto-sidebar=1"
      }
    ],
    embedUrl:
      "https://embed.figma.com/proto/mqoeid5caCWwRilPGolJuZ/Project-2--KakiLima?node-id=2-277&p=f&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A277&show-proto-sidebar=1&embed-host=share",
    caseStudySections: [
      {
        title: "Overview",
        content:
          "Kaki Lima focuses on making UMKM browsing and ordering feel easy on mobile while keeping the interface efficient for everyday users."
      },
      {
        title: "Design Highlight",
        content:
          "The strongest part of the design is a straightforward structure that keeps product discovery and action buttons easy to scan on small screens."
      }
    ]
  }
];

export const experiences: Experience[] = [
  {
    title: "Full-Stack Web Developer",
    company: "Freelance & Independent Projects",
    period: "2023 - Present",
    type: "Freelance",
    description: "Developed full-stack web applications, corporate websites, and mobile app UI design projects.",
    highlights: [
      "Developed HIPMI Beyond the Court for Novara and HIPMI PT UNJ, a full-stack event management platform using Next.js, TypeScript, Express.js, Prisma ORM, and PostgreSQL, supporting tournament registration, payment verification, automated QR ticket delivery, and attendance tracking.",
      "Implemented role-based access control, transaction-safe quota management, QR code validation, and an administrative dashboard with financial reporting and CSV export capabilities.",
      "Deployed and managed web applications on a Linux VPS using EasyPanel, configuring separate development and production databases.",
      "Developed a corporate web application for Abadi Jaya Film, implementing a custom warranty validation system with optimized database queries for real-time tracking.",
      "Built Rent-A-Top, a laptop rental platform featuring modular components, state management, and an integrated booking workflow.",
      "Developed and deployed HobiKita, a responsive lifestyle web application with automated CI/CD workflows through GitHub Pages."
    ],
    tags: ["Next.js", "TypeScript", "Express.js", "Prisma ORM", "PostgreSQL", "EasyPanel", "GitHub Pages"]
  },
  {
    title: "AI Developer",
    company: "PT Mustika Ratu Tbk",
    period: "Sep 2026 - Present",
    type: "MagangHub Internship Program",
    description:
      "Developing an enterprise AI agent system to support internal business operations and automate workflows.",
    highlights: [
      "Developed an enterprise AI Agent system using VoltAgent, Next.js, and TypeScript to support internal business operations and automate workflows.",
      "Integrated AI Agents with PostgreSQL and MySQL databases, implementing tool calling, SQL query safeguards, and role-based data access.",
      "Built Retrieval-Augmented Generation (RAG) workflows for internal knowledge retrieval, including document processing, PDF extraction, OCR, and semantic search.",
      "Developed web-based and WhatsApp AI Agent interfaces to enable employees to interact with company knowledge and internal systems.",
      "Implemented human-in-the-loop approval mechanisms to control database write operations and sensitive business actions.",
      "Conducted functional testing of agent routing, tool execution, database connectivity, access permissions, and business workflows."
    ],
    tags: ["VoltAgent", "Next.js", "TypeScript", "PostgreSQL", "MySQL", "RAG"]
  },
  {
    title: "AI Researcher & Developer | Project Leader",
    company: "Human Centric Multimedia Laboratory",
    period: "Aug 2025 - Present",
    type: "Final Project",
    description:
      "Led the DARSI Nurse project and developed an on-premise generative AI-based nurse assistant system for healthcare workflow support.",
    highlights: [
      "Led the DARSI Nurse project by managing task distribution, development flow, team coordination, and feature implementation planning.",
      "Developed an on-premise generative AI-based nurse assistant system to support triage, patient monitoring, SOAP notes, ICD-10 recommendation, and nurse operational assistance.",
      "Designed AI agent workflows using VoltAgent, local language models, PostgreSQL, Ollama, and tool-calling mechanisms.",
      "Integrated frontend, backend API, database, AI agent, and local inference server into a unified on-premise healthcare support system.",
      "Evaluated the system using 150 automated test scenarios across five workflows to measure accuracy, task success, tool success, and response time."
    ],
    tags: ["VoltAgent", "Ollama", "PostgreSQL", "Next.js", "AI Agents"]
  },
  {
    title: "AI & Infrastructure Engineer",
    company: "PT Landas Pacu Inovasi Indonesia",
    period: "Aug 2025 - Jan 2026",
    type: "Internship",
    description:
      "Worked on AI infrastructure, on-premise deployment, RAG pipeline, local LLM deployment, and secure server environment for sensitive medical data processing.",
    highlights: [
      "Architected a bare-metal hypervisor infrastructure utilizing Proxmox VE, deploying isolated Ubuntu VMs/LXCs to ensure secure, on-premise data processing for sensitive medical records.",
      "Engineered a Retrieval-Augmented Generation (RAG) pipeline integrating local LLMs and vector search to orchestrate autonomous hospital workflows and optimize clinical data retrieval.",
      "Optimized server resource allocation and containerized AI model deployments to achieve low-latency inference within an air-gapped network environment."
    ],
    tags: ["Proxmox VE", "Ubuntu", "RAG", "Local LLM"]
  },
  {
    title: "Front-End App Developer & UI/UX Designer",
    company: "PT Otak Kanan",
    period: "Jan 2025 - May 2025",
    type: "Internship",
    description:
      "Designed interactive prototypes and developed mobile application interfaces using Figma, Flutter, and Dart.",
    highlights: [
      "Architected high-fidelity interactive prototypes and established a scalable design system in Figma to ensure cohesive cross-platform user experiences.",
      "Engineered highly performant mobile applications in Flutter/Dart, strictly adhering to declarative programming paradigms and pixel-perfect UI translation."
    ],
    tags: ["Figma", "Flutter", "Dart", "UI/UX"]
  }
];

export const skills: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: ["TypeScript", "JavaScript", "Python", "HTML5/CSS3", "Dart"]
  },
  {
    category: "Artificial Intelligence & Machine Learning",
    items: [
      "Retrieval-Augmented Generation (RAG)",
      "Local LLM Deployment (Ollama, Llama 3.2)",
      "Autonomous AI Agents (VoltAgent)",
      "Computer Vision (YOLO, OpenCV)",
      "Natural Language Processing (NLP)",
      "OCR & PDF Processing"
    ]
  },
  {
    category: "Frontend Web & Mobile Development",
    items: ["React.js", "Next.js", "Vite.js", "Tailwind CSS", "Flutter", "Figma", "Component-driven UI"]
  },
  {
    category: "Backend & Databases",
    items: ["Node.js", "Express", "PostgreSQL", "MySQL", "SQLite", "LibSQL", "PapaParse", "REST API"]
  },
  {
    category: "Infrastructure, DevOps & Integrations",
    items: ["Proxmox VE", "Ubuntu Linux", "Git/GitHub", "WhatsApp Bot Integration (Baileys)", "Workflow Automation"]
  }
];

export const education: Education = {
  institution: "Politeknik Elektronika Negeri Surabaya",
  degree: "Bachelor of Applied Science in Computer, Multimedia Engineering Technology",
  period: "2022 - 2026",
  gpa: "3.7 / 4.0",
  focusAreas: [
    "Full-stack web development",
    "Artificial intelligence",
    "Local LLM",
    "AI agent development",
    "Database system",
    "Multimedia engineering",
    "UI/UX design"
  ]
};

export const organizations: Organization[] = [
  {
    title: "Head of Human Resource Development (PSDM) Department",
    organization: "Multimedia Broadcasting Student Association | HIMA MMB PENS",
    period: "Oct 2024 - Nov 2025",
    description:
      "Led student development programs, orientation activities, staff regeneration, PKM workshop, and leadership training programs for Multimedia Broadcasting students.",
    highlights: [
      "Directed the strategic soft-skill development initiatives for freshmen, designing comprehensive training modules focused on leadership, teamwork, and organizational management.",
      "Spearheaded a 4-week intensive orientation and cadreization program (IWO/OPP), achieving a 96% retention and participation rate (116 out of 120 students).",
      "Orchestrated a Student Creativity Program (PKM) Workshop with a 100% attendance rate (120 students) to foster academic research and innovation capabilities.",
      "Executed the annual staff regeneration program for the 2025/2026 period, assessing and recruiting 43 qualified junior staff candidates and fully meeting the department's KPI.",
      "Organized and facilitated Student Management Leadership Trainings (LKMM Pra-TD & LKMM TD), empowering students with problem-solving and event management skills through team-based practical projects."
    ]
  }
];

export const patents: Patent[] = [
  {
    title: "Patent Claim",
    name:
      "Automatic Digital Form Filling Method through Voice Transcription and Context Interpretation using Speech-to-Text (STT) and Large Language Models (LLM)",
    status: "Pending",
    year: "2025",
    description:
      "A patent claim related to automatic digital form filling using voice transcription, speech-to-text, context interpretation, and large language models."
  }
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ridhomuhammaddafi/", external: true },
  { label: "GitHub", href: "https://github.com/wholelottarido", external: true },
  { label: "Email", href: `mailto:${personalInfo.email}` },
  { label: "CV", href: personalInfo.cvPath }
];
