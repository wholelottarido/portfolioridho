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
  role: "Fullstack & AI Developer",
  headline:
    "Building full-stack applications, AI agents, and on-premise healthcare systems.",
  description:
    "I am a Computer and Multimedia Engineering Technology student focused on full-stack web development, artificial intelligence, local LLM deployment, and data-driven systems. I build practical digital solutions using Next.js, TypeScript, PostgreSQL, Ollama, VoltAgent, RAG, and on-premise infrastructure.",
  location: "DKI Jakarta, Indonesia",
  education: "Computer and Multimedia Engineering Technology Student",
  availability: "Open to Internship, Full-time, Freelance, and Collaboration opportunities",
  email: "eridhooo19@gmail.com",
  phone: "089684044070",
  showPublicPhone: true,
  cvPath: "/cv.pdf"
};

export const navLinks: NavLink[] = [
  // `#home` remains a valid anchor on the profile section; the monogram links home.
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export const projects: Project[] = [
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
    architecture:
      "Nurse/User -> Next.js Interface -> Backend API -> VoltAgent AI Agent -> Ollama Local LLM -> PostgreSQL -> Clinical Workflow Response",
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
      { label: "SapaBidan Demo", href: "https://youtu.be/l5EpjDPgvjk" }
    ],
    architecture:
      "Patient -> Consultation Chat -> Next.js API Routes -> AI Workflow -> PostgreSQL -> Staff Monitoring / Telegram Approval / Pharmacy Workflow",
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
    techStack: ["Next.js", "TypeScript", "Database", "REST API", "Tailwind CSS"],
    websiteLinks: [{ label: "Live Website", href: "https://www.abadijayafilm.com/" }],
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
    title: "Full-stack Web Developer",
    company: "Freelance / Independent Project",
    period: "2023 - Present",
    type: "Freelance / Independent Project",
    description:
      "Developed full-stack web applications, corporate websites, and mobile app UI design projects.",
    highlights: [
      "Architected and engineered a full-stack corporate web application for Abadi Jaya Film.",
      "Implemented a custom-built warranty validation engine with optimized database querying for real-time tracking.",
      "Designed the Calmify mental health mobile app UI with a calming visual hierarchy and mobile-first flow.",
      "Designed the Kaki Lima mobile app UI for UMKM browsing and ordering with a clear action structure."
    ],
    tags: ["Next.js", "Figma", "UI/UX", "TypeScript", "REST API"]
  },
  {
    title: "AI Researcher & Developer | Project Leader",
    company: "Human Centric Multimedia Laboratory",
    period: "Aug 2025 - Present",
    type: "Final Project",
    description:
      "Led the DARSI Nurse project and developed an on-premise generative AI-based nurse assistant system for healthcare workflow support.",
    highlights: [
      "Led project task distribution, development flow, team coordination, and feature implementation planning.",
      "Developed an on-premise generative AI-based nurse assistant system to support triage, patient monitoring, SOAP notes, ICD-10 recommendation, and nurse operational assistance.",
      "Designed AI agent workflows using VoltAgent, local language models, PostgreSQL, Ollama, and tool-calling mechanisms.",
      "Integrated frontend, backend API, database, AI agent, and local inference server into a unified on-premise healthcare support system.",
      "Evaluated the system using 150 automated test scenarios across five workflows."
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
      "Architected a bare-metal hypervisor infrastructure using Proxmox VE.",
      "Deployed isolated Ubuntu VMs and LXCs for secure on-premise data processing.",
      "Engineered a Retrieval-Augmented Generation pipeline integrating local LLMs and vector search.",
      "Optimized server resource allocation and containerized AI model deployments.",
      "Improved low-latency inference in an air-gapped network environment."
    ],
    tags: ["Proxmox VE", "Ubuntu", "Nginx", "PM2", "RAG"]
  },
  {
    title: "Front-End App Developer & UI/UX Designer",
    company: "PT Otak Kanan",
    period: "Jan 2025 - May 2025",
    type: "Internship",
    description:
      "Designed interactive prototypes and developed mobile application interfaces using Figma, Flutter, and Dart.",
    highlights: [
      "Architected high-fidelity interactive prototypes.",
      "Established a scalable design system in Figma.",
      "Engineered mobile application interfaces using Flutter and Dart.",
      "Translated UI design into pixel-perfect mobile application screens.",
      "Improved cross-platform user experience."
    ],
    tags: ["Figma", "Flutter", "Dart", "UI/UX"]
  }
];

export const skills: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: ["TypeScript", "JavaScript", "Python", "HTML5", "CSS3", "Dart"]
  },
  {
    category: "Frontend Web & Mobile Development",
    items: ["React.js", "Next.js", "Vite.js", "Tailwind CSS", "Flutter", "Figma", "Component-driven UI"]
  },
  {
    category: "Backend & Databases",
    items: ["Node.js", "Express.js", "PostgreSQL", "MySQL", "SQLite", "PapaParse", "LibSQL", "REST API"]
  },
  {
    category: "Artificial Intelligence & Machine Learning",
    items: [
      "Retrieval-Augmented Generation",
      "RAG",
      "Local LLM Deployment",
      "Ollama",
      "Llama 3.2",
      "Autonomous AI Agents",
      "VoltAgent",
      "Computer Vision",
      "YOLO",
      "OpenCV",
      "Natural Language Processing",
      "Vector Search"
    ]
  },
  {
    category: "Infrastructure & DevOps",
    items: ["Proxmox VE", "Ubuntu Linux", "Nginx", "PM2", "Git", "GitHub", "Local Server Deployment", "On-Premise Deployment"]
  },
  {
    category: "Leadership & Collaboration",
    items: ["Project Leadership", "Team Coordination", "Project Management", "Documentation", "Communication", "Problem Solving"]
  }
];

export const education: Education = {
  institution: "Politeknik Elektronika Negeri Surabaya",
  degree: "Bachelor of Applied Science in Computer, Multimedia Engineering Technology",
  period: "2022 - Present",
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
      "Directed strategic soft-skill development initiatives for freshmen.",
      "Designed training modules focused on leadership, teamwork, and organizational management.",
      "Spearheaded a 4-week orientation and cadreization program with 96% retention and participation rate.",
      "Organized a Student Creativity Program workshop with 100% attendance rate.",
      "Executed annual staff regeneration and recruited 43 qualified junior staff candidates.",
      "Facilitated LKMM Pra-TD and LKMM TD leadership training programs."
    ]
  }
];

export const patents: Patent[] = [
  {
    title: "Patent Claim",
    name:
      "Automatic Digital Form Filling Method through Voice Transcription and Context Interpretation using Speech-to-Text and Large Language Models",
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
