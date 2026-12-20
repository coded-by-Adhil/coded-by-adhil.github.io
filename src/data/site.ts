// All home-page text lives here. Edit this file to update the site.
// Projects live in src/content/projects/*.md

export const site = {
  name: "Adhil P K",
  title: "Full-Stack PHP/Laravel Developer",
  location: "Kingston upon Thames, London",
  status: "Open to work · London · Full right to work in the UK",
  email: "Adhilpk9846@gmail.com",
  github: "https://github.com/coded-by-Adhil",
  linkedin: "https://linkedin.com/in/adhil-pk-3230a0274",
  cvPath: "Adhil_PK_CV.pdf", // file in /public

  headline: "Laravel developer who builds reliable systems — and the AI features on top of them.",
  intro:
    "I'm Adhil, a Full-Stack PHP/Laravel Developer with three years of commercial experience shipping production platforms in e-learning, healthcare, ERP and e-commerce, including an AI-powered English learning app and an LLM-powered tutoring platform. MSc Computer Science (Distinction).",

  // Row under the hero
  quickFacts: ["Full-Stack PHP/Laravel Developer", "London", "Full right to work in the UK", "Available now"],

  // Repository behind this site (footer link)
  repo: "https://github.com/coded-by-Adhil/portfolio",

  // Third line of the link-preview image (public/og.png)
  ogTagline: "150+ institutions · 50–60% faster · AI & Laravel",

  // Filter buttons above the projects. Each project lists its own in `categories`.
  projectFilters: ["AI", "EdTech", "ERP", "HealthTech", "E-commerce"],

  // Hero photo (in /public) and the small card that overlaps it
  portrait: {
    src: "images/adhil-portrait-800.webp",
    alt: "Adhil P K, Full-Stack PHP/Laravel Developer",
    cardValue: "150+",
    cardLabel: "institutions on my LMS work",
  },

  stats: [
    { value: "150+", label: "institutions on a learning platform I helped build" },
    { value: "50–60%", label: "faster load times after a backend refactor" },
    { value: "40%", label: "faster loading on an AI tutoring platform" },
    { value: "3 yrs", label: "commercial PHP/Laravel experience" },
  ],

  experienceAt: ["Coffee AI", "Trogon Media", "Sparrow Solutions"],

  experience: [
    {
      period: "May 2025 – Sep 2025",
      role: "Software Engineer (Contract)",
      org: "Coffee AI · Remote, UK",
      points: [
        "Designed a Neo4j knowledge-graph schema modelling highly interdependent domain concepts as native relationships, avoiding costly multi-table joins and reducing platform loading time by 40%.",
        "Converted raw database records into structured Markdown that preserved hierarchy, improving the LLM's ability to parse and reason over connected concepts.",
      ],
    },
    {
      period: "Sep 2023 – Apr 2024",
      role: "Full-Stack PHP/Laravel Developer",
      org: "Trogon Media · Calicut, India",
      points: [
        "Core developer on the company's white-label learning platform, powering branded web portals and Android/iOS apps (via REST APIs) for 150+ schools, professional training providers and exam-coaching institutes.",
        "Developed Speeki AI, an AI-powered English learning platform combining AI chat, pronunciation practice, live classes, exams and assessments.",
        "Built school ERP systems for Albirr Schools and AMMHS, live on Android and iOS, covering student records, fees, payroll, attendance, leave approvals and parent communication.",
        "Refactored a legacy backend and introduced test-driven development, reducing system load time by 50–60% and cutting production defects.",
        "Owned end-to-end delivery of the company's e-commerce platform, from data model and REST API to deployment.",
        "Led live production support with stakeholders and customer service teams, handling 3–4 concurrent tickets while mentoring junior developers through code reviews.",
        "Strengthened security (validation, authentication/authorisation, server hardening) and built CI/CD pipelines, replacing manual releases with repeatable deployments.",
      ],
    },
    {
      period: "Jan 2021 – Aug 2023",
      role: "Junior Software Engineer",
      org: "Sparrow Solutions · Calicut, India",
      points: [
        "Delivered four full-stack business systems for finance and utility-sector clients, from database design to responsive front end.",
        "Maintained all four systems in production, fixing bugs and improving performance and mobile usability.",
      ],
    },
  ],

  skills: [
    { group: "Backend", items: ["PHP", "Laravel", "CodeIgniter", "RESTful API design", "Authentication & authorisation", "Payment gateway integration", "Zoom API integration", "Scheduled jobs (cron)"] },
    { group: "Frontend", items: ["JavaScript", "React", "Next.js", "HTML", "CSS", "Responsive design"] },
    { group: "Databases", items: ["MySQL", "Database design", "Query optimisation", "Neo4j"] },
    { group: "AI", items: ["LLM integration", "LLM data preparation", "Knowledge graphs", "AI-assisted development"] },
    { group: "DevOps & Cloud", items: ["Git", "GitHub", "CI/CD pipelines", "AWS S3", "Server hardening"] },
    { group: "Ways of working", items: ["TDD", "Code review", "Agile", "Jira", "Production support", "Mentoring"] },
  ],

  about: [
    "I like turning messy business processes (fees, bookings, stock, exams) into systems people rely on every day. I've led live production support, mentored junior developers and cut load times by 50–60% through backend refactoring.",
    "Since finishing my MSc I've been sharpening my Laravel and AI skills.",
  ],

  education: [
    { degree: "MSc Computer Science — Distinction", school: "University of Hertfordshire", years: "2024–2025" },
    { degree: "BSc Computer Science", school: "Mangalore University", years: "2016–2019" },
  ],

  contact: {
    heading: "Hiring a Laravel developer in London?",
    text: "I'm available for full-time roles. Email is the fastest way to reach me.",
  },

  // Meta description for the home page (search results and link previews)
  description:
    "Adhil P K, Full-Stack PHP/Laravel Developer in London. Projects in e-learning, healthcare, ERP, e-commerce and AI.",

  // Headings, buttons and labels
  ui: {
    monogram: "AP",
    skipLink: "Skip to content",
    nav: [
      { label: "Experience", id: "experience" },
      { label: "Projects", id: "projects" },
      { label: "Skills", id: "skills" },
      { label: "About", id: "about" },
      { label: "Contact", id: "contact" },
    ],
    downloadCv: "Download CV",
    seeWork: "See my work",
    emailMe: "Email me",
    email: "Email",
    github: "GitHub",
    linkedin: "LinkedIn",
    statsTitle: "In numbers",
    experienceAtTitle: "Experience at",
    projects: { eyebrow: "02 — Projects", heading: "Projects" },
    experience: { eyebrow: "01 — Experience", heading: "Where I've worked" },
    skills: { eyebrow: "03 — Skills", heading: "What I work with" },
    about: { eyebrow: "04 — About", heading: "A bit about me" },
    educationTitle: "Education",
    copyEmail: "Copy email",
    copied: "Copied ✓",
    toDarkMode: "Switch to dark mode",
    toLightMode: "Switch to light mode",
    filterLabel: "Filter projects",
    filterAll: "All",
    filterCount: "Projects shown:",
    builtWith: "Built with Astro",
    viewSource: "View source on GitHub",
  },
};
