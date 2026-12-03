export type Entry = {
  title: string;
  organization?: string;
  location?: string;
  start?: string;
  end?: string;
  dates?: string;
  bullets: string[];
  tags?: string[];
  href?: string;
};
export const content = {
  name: "Chirantha K M",
  shortName: "chiranth km",
  year: "2026",
  location: "Bengaluru, India",
  url: "https://chirantha-km-developer-portfolio.vercel.app",
  email: "chirantha.km15@gmail.com",
  phone: "+91 83102 28282",
  phoneHref: "tel:+918310228282",
  github: "https://github.com/chiranthakm-Dev",
  linkedin: "https://www.linkedin.com/in/chiranthkm/",
  title: "Chirantha K M | Software Engineer, Backend & Data Systems and Applied ML",
  titleTemplate: "%s | Chirantha K M",
  description:
    "Software engineer in Bengaluru with experience in backend engineering, data pipelines, full-stack product delivery, and applied machine learning.",
  roles: ["Software Engineer", "Backend & Data Systems", "Applied ML"],
  portrait: {
    src: "/assets/PROFILE PICTURE.png",
    alt: "Portrait of Chirantha K M wearing a forest-green suit",
    caption: "Chirantha K M",
  },
  hero: {
    eyebrow: "Engineering · Data · Research",
    descriptor: "Software Engineer | Backend & Data Systems | Applied ML",
    subline:
      "I build backend services, data pipelines, and full-stack products, and apply machine learning to problems like anomaly detection.",
    note: "Bengaluru, India",
    primary: "Download Resume",
    secondary: "Explore my work",
    specialties: ["Backend & Data Systems", "AI/ML & Research"],
  },
  labels: {
    navigation: "Main navigation",
    menu: "Menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    contact: "Contact",
    email: "Email Chirantha",
    github: "GitHub profile",
    linkedin: "LinkedIn profile",
    source: "Source code",
    research: "Ongoing research",
    footer: "Software Engineering · Data · Applied ML",
    back: "Back to portfolio",
    notFound: "Page not found",
    notFoundDetail:
      "The page you are looking for may have moved. Explore the portfolio or get in touch.",
    errorCode: "404",
    resume: "Resume",
    location: "Location",
    elsewhere: "Elsewhere",
    phone: "Phone",
    copyright: "Chirantha K M",
    top: "Back to top",
  },
  sections: [
    { id: "summary", title: "Summary", note: "A little context" },
    { id: "skills", title: "Skills", note: "The tools behind the work" },
    {
      id: "experience",
      title: "Experience",
      note: "From questions to working systems",
    },
    { id: "projects", title: "Projects", note: "Selected engineering work" },
    {
      id: "research",
      title: "Research & Publications",
      note: "Exploring what comes next",
    },
    { id: "education", title: "Education", note: "Foundations" },
    {
      id: "certifications",
      title: "Certifications",
      note: "Continued learning",
    },
    {
      id: "achievements",
      title: "Achievements & Leadership",
      note: "Beyond the code",
    },
    { id: "contact", title: "Contact", note: "Start a conversation" },
  ],
  summary: [
    "I graduated in Computer Science and Business Systems in 2026 and have full-time and internship experience in backend engineering, data pipelines, and full-stack development.",
    "I built financial data pipelines that handle 50,000+ records a day at 99.4% reliability, delivered a multi-module platform as the sole engineer, and co-authored an IEEE conference paper on applied machine learning.",
    "I work across requirements, system design, testing, and deployment. I’m based in Bengaluru and work in English, Kannada, and Hindi.",
  ],
  proof: [
    {
      value: "50,000+",
      label: "Financial records processed daily",
      meaning: "The pipelines I built handle real volume, not demo data.",
      context:
        "SuperBuilt AI · Backend and Data Engineering Intern · Feb to May 2025.",
    },
    {
      value: "99.4%",
      label: "Pipeline reliability",
      meaning:
        "Records were validated, retried on failure, and failed ones routed aside instead of being lost.",
      context:
        "SuperBuilt AI · Backend and Data Engineering Intern · Feb to May 2025.",
    },
    {
      value: "8s → 900ms",
      label: "Reconciliation query speed (~9× faster)",
      meaning:
        "Reconciliation means checking that records from different sources agree. I made that check fast using indexing and partitioning.",
      context:
        "SuperBuilt AI · Backend and Data Engineering Intern · Feb to May 2025.",
    },
  ],
  howWork: {
    title: "How I work",
    steps: [
      {
        title: "Build",
        items: ["Python", "FastAPI", "PostgreSQL", "Docker", "Kafka"],
      },
      {
        title: "Check",
        items: [
          "pytest",
          "validation rules",
          "Prometheus and Grafana monitoring",
        ],
      },
      {
        title: "Analyse",
        items: [
          "anomaly detection (Z-score, Isolation Forest)",
          "XGBoost",
          "LLM output validation research",
        ],
      },
    ],
  },
  skills: [
    {
      title: "Languages",
      items: ["Python", "SQL", "Go", "JavaScript"],
    },
    {
      title: "Backend & APIs",
      items: ["FastAPI", "REST APIs", "WebSockets", "Microservices", "JWT Authentication", "Role-Based Access Control"],
    },
    {
      title: "Data & Streaming",
      items: ["PostgreSQL", "Apache Kafka", "Redis", "Supabase", "Pandas", "NumPy", "Schema Design", "Query Optimization"],
    },
    {
      title: "Machine Learning",
      items: ["scikit-learn", "XGBoost", "Anomaly Detection", "Feature Engineering", "Model Evaluation"],
    },
    {
      title: "Cloud & DevOps",
      items: ["Docker", "GitHub Actions", "CI/CD", "pytest", "Google Cloud", "Cloudflare Pages", "Kubernetes (familiar)", "AWS (familiar)"],
    },
    {
      title: "Observability",
      items: ["Prometheus", "Grafana", "Structured Logging", "Pipeline Health Monitoring"],
    },
  ],
  experience: [
    {
      title: "Software Engineer (Full-time)",
      organization: "Reverb Inc.",
      location: "Remote",
      start: "2026-05",
      end: "2026-11",
      dates: "May 2026 – Nov 2026",
      bullets: [
        "Led the design and build of a multilingual language and brand studio’s website using Astro, Cloudflare Pages, and Supabase (PostgreSQL).",
        "Designed the client inquiry pipeline, routing, JSON-LD structured data, and admin dashboard. Wrote the phased implementation spec for engineering handoff.",
        "Built a reusable design system with CSS custom properties and reduced-motion support. Worked directly with the founder to turn brand and content requirements into shipped features.",
      ],
    },
    {
      title: "Full-Stack Engineer Intern",
      organization: "MSR Solutions",
      location: "Bengaluru, India",
      start: "2025-12",
      end: "2026-05",
      dates: "Dec 2025 – May 2026",
      bullets: [
        "As sole engineer for a civil engineering firm, delivered the public website, employee portal, admin panel, and CRM using React and Supabase. Owned requirements, API design, testing, and deployment.",
        "Built a gated calculator using cost and timeline models so prospective clients could get an instant project estimate before contacting sales.",
        "Wrote the product requirements document and created the design system for all modules.",
      ],
    },
    {
      title: "Backend and Data Engineering Intern",
      organization: "SuperBuilt AI",
      location: "Remote",
      start: "2025-02",
      end: "2025-05",
      dates: "Feb 2025 – May 2025",
      bullets: [
        "Developed Python and SQL financial-data pipelines processing 50,000+ records daily; implemented reconciliation, validation, retries, and dead-letter handling to achieve 99.4% reliability.",
        "Improved PostgreSQL reconciliation queries from 8 seconds to 900 milliseconds using composite indexes and table partitioning.",
        "Implemented statistical anomaly detection with Z-score and Isolation Forest; used Prometheus metrics to monitor pipeline health and catch data-quality failures before they reached downstream reports.",
      ],
    },
    {
      title: "Data Science Intern",
      organization: "YBI Foundation",
      location: "Bengaluru, India",
      start: "2024-01",
      end: "2024-02",
      dates: "Jan 2024 – Feb 2024",
      bullets: [
        "Built a reproducible Python ML pipeline for ingestion, feature engineering, training, and evaluation, with 78% pytest coverage.",
        "Added structured logging and Grafana dashboards to make pipeline failures easier to trace and fix.",
      ],
    },
  ] satisfies Entry[],
  // TODO: Project repository and live destinations must come from PDF hyperlink annotations or owner confirmation. Do not infer URLs from slugs.
  projects: [
    {
      title: "Real-Time Anomaly Detection Engine",
      bullets: [
        "Scored 500 transactions per second streamed through Kafka using Z-score, IQR, and Isolation Forest. Stored flags in PostgreSQL, served them via FastAPI, and tracked end-to-end latency in Grafana. The project placed in the top five out of 2,000+ teams at the 2025 Indegene Hackathon.",
      ],
      tags: [
        "Python",
        "FastAPI",
        "Kafka",
        "Scikit-learn",
        "PostgreSQL",
        "Prometheus",
        "Grafana",
        "Docker",
      ],
    },
    {
      title: "Task and Team Management API",
      bullets: [
        "Kept p95 latency under 100 milliseconds in load tests with 500 concurrent users. Used JWT authentication, role-based access control, and Redis rate limiting, with 84% pytest coverage enforced in CI.",
      ],
      tags: [
        "FastAPI",
        "PostgreSQL",
        "Redis",
        "JWT",
        "Docker",
        "pytest",
        "GitHub Actions",
      ],
    },
    {
      title: "Event Streaming and Notification Service",
      bullets: [
        "Delivered 1,000+ events per minute to WebSocket clients using idempotent Kafka consumer groups, dead-letter routing, and consumer-lag monitoring.",
      ],
      tags: [
        "Python",
        "FastAPI",
        "Kafka",
        "WebSockets",
        "PostgreSQL",
        "Redis",
        "Prometheus",
      ],
    },
    {
      title: "Ovia: Predictive Modelling for Women’s Wellness",
      bullets: [
        "Developed a reproducible XGBoost workflow for feature processing, evaluation, and FastAPI inference with PostgreSQL; research accepted for IEEE NELEX 2026.",
      ],
      tags: ["Python", "XGBoost", "FastAPI", "PostgreSQL", "Docker"],
    },
  ] satisfies Entry[],
  // TODO: Confirm publication URLs and whether the accepted NELEX paper has been published. Acceptance is the only status asserted here.
  research: [
    {
      title:
        "Output Validation & Hallucination Detection for LLM Inference Systems",
      dates: "2025 – present",
      start: "2025",
      organization: "Ongoing research",
      bullets: [
        "Research on LLM inference output validation, hallucination detection, model failure analysis, and reliability evaluation.",
      ],
    },
    {
      title:
        "Ovia: XGBoost-Based Predictive Modelling for Women’s Wellness Tracking",
      dates: "2026",
      start: "2026",
      organization: "IEEE NELEX 2026 · Conference accepted",
      bullets: [
        "Predictive modelling research using XGBoost, feature processing, evaluation, and API inference.",
      ],
    },
    {
      title: "Fast Fashion’s Impact on Youth & Sustainability",
      dates: "2024",
      start: "2024",
      organization:
        "Asia Journal of Ethics and Sustainability · Journal publication",
      bullets: [],
    },
  ] satisfies Entry[],
  education: {
    title: "B.Tech — Computer Science & Business Systems",
    organization: "Jain (Deemed-to-be University)",
    location: "Bengaluru, India",
    start: "2022",
    end: "2026",
    dates: "2022 – 2026",
    bullets: [
      "CGPA: 8.3/10",
      "Coursework: Data Structures & Algorithms, Operating Systems, DBMS, Operations Research, Business Analytics, Computer Networks.",
    ],
  } satisfies Entry,
  // TODO: Resume supplies years only for education/certifications; do not invent months. Certificate URLs are not supplied.
  certifications: [
    {
      title: "Meta Backend Developer Professional Certificate",
      organization: "Meta / Coursera",
      year: "2024",
    },
    {
      title: "Apache Kafka for Beginners — Developer Certificate",
      organization: "Confluent",
      year: "2024",
    },
    {
      title: "Docker for Developers",
      organization: "Docker Inc.",
      year: "2024",
    },
    {
      title: "GitHub Actions CI/CD",
      organization: "GitHub Skills",
      year: "2024",
    },
    {
      title: "Google Cloud Fundamentals",
      organization: "Google Cloud / Coursera",
      year: "2023",
    },
    {
      title: "Linux Command Line Essentials (NDG)",
      organization: "Cisco NetAcad",
      year: "2023",
    },
    {
      title: "Machine Learning with Python",
      organization: "IBM SkillsBuild",
      year: "2023",
    },
  ],
  achievements: [
    {
      title: "Top 5 Finalist — Indegene Hackathon",
      year: "2025",
      detail: "2,000+ teams; real-time anomaly detection backend.",
    },
    {
      title: "Open-Source Contributor",
      year: "2024",
      detail: "Backtrader & FastAPI-pagination.",
    },
    {
      title: "TCS IT Quiz — National Level Representative",
      year: "2023",
      detail: "Karnataka state selection.",
    },
    {
      title: "Founder & Technical Lead — Echo Club",
      year: "2023",
      detail:
        "FinTech student community at Jain University (2023–2026).",
    },
    {
      title: "Founding Member & Tech/PR Lead — Tech Council SCSE",
      year: "2022",
      detail: "Led technical and PR operations for three years.",
    },
    {
      title: "Founder — Furs and Feathers",
      year: "",
      detail: "Animal welfare NGO.",
    },
  ],
  languages: "English (professional) · Kannada (native) · Hindi (fluent)",
  resumePath: "/resume.pdf",
  resumeFilename: "Chirantha_K_M_Resume.pdf",
} as const;
