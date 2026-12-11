// All portfolio content lives here so pages stay presentational.
export const site = {
  name: "Sanjay Thambithurai",
  role: "Software Engineer",
  tagline:
    "Software engineer and Concordia University graduate building full-stack web, mobile and AI-powered products. Open to software engineering roles.",
  location: "Montreal, QC",
  email: "ssthambithurai@gmail.com",
  github: "https://github.com/jay-thambi",
  linkedin: "https://www.linkedin.com/in/sanjaythambithurai/",
};

// Headline numbers taken from the O.A.K internship.
export const highlights = [
  { figure: "780+", caption: "hours saved a year by automating inventory workflows in Python" },
  { figure: "99%", caption: "less time on VDMS data conversions: 11 people over 1–2 weeks, now one person in a few hours" },
  { figure: "30%", caption: "more sales through Shopify / StockX integrations and dynamic pricing" },
];

export const facts = [
  { label: "Based in", value: "Montreal, QC" },
  { label: "Degree", value: "B.Eng. Software Engineering, Concordia" },
  { label: "Focus", value: "Full-stack · Backend · Mobile · AI" },
  { label: "Status", value: "Open to SWE roles" },
];

export type Project = {
  slug: string;
  title: string;
  label?: string;
  summary: string;
  details: string[];
  stack: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "quotekka",
    title: "Quotekka",
    label: "Capstone",
    summary: "Web and mobile quoting, invoicing, and contract platform.",
    details: [
      "Built a full-stack quoting platform with Next.js, Expo (React Native), tRPC, Drizzle ORM and PostgreSQL, structured as a Turborepo monorepo with shared packages across web and mobile.",
      "Developed type-safe APIs with tRPC and Zod, secure auth with JWT, and a responsive UI using React 19, Tailwind CSS and Radix UI.",
      "Implemented OCR via the Anthropic Claude API to scan receipt photos or uploads and autofill line items into invoices.",
      "Deployed the web app to Vercel and published the mobile app to the Google Play Store via Expo builds.",
    ],
    stack: ["Next.js", "React Native", "PostgreSQL", "tRPC"],
    featured: true,
  },
  {
    slug: "postal-delivery",
    title: "Canadian Postal Service Delivery System",
    summary: "Delivery system with real-time tracking, secure payments, and AI-powered support.",
    details: [
      "Integrated the Google Maps API for real-time package tracking and ETA calculations.",
      "Implemented the Stripe API for secure payments using the Strategy design pattern.",
      "Deployed an OpenAI API chatbot for 24/7 automated customer query resolution.",
    ],
    stack: ["React", "Spring Boot"],
    featured: true,
  },
  {
    slug: "drivedevcollective",
    title: "DriveDevCollective",
    summary: "Car rental platform with AI-powered customer support and booking management.",
    details: [
      "Developed an AI-powered automated email response system to handle customer inquiries efficiently.",
      "Built a responsive dashboard for managing bookings, fleet inventory and payments.",
    ],
    stack: ["React", "Flask", "SQL"],
    featured: true,
  },
];

export const education = [
  {
    school: "Concordia University",
    degree: "B.Eng. in Software Engineering",
    place: "Montreal, QC",
    period: "Jan 2022 — Apr 2026",
  },
  {
    school: "Vanier College",
    degree: "DEC in Pure and Applied Sciences",
    place: "Montreal, QC",
    period: "Aug 2018 — Dec 2020",
  },
];

export const experience = [
  {
    company: "The Reynolds and Reynolds Company",
    title: "Technical Support Engineer",
    period: "Oct 2025 — Present",
    notes: [
      "Engineered an automated VDMS (Vehicle Data Management System) data-processing and conversion solution that turned a multi-person, weeks-long manual effort into a few hours of work for one person.",
      "Diagnosed and resolved software, hardware and integration issues across applications, workstations, peripherals, printing and system configurations.",
      "Led root-cause analysis on complex production issues, coordinating escalations across internal engineering, dealership IT and third-party vendors.",
      "Built scripts and automation to streamline repetitive operational and data-processing workflows, reducing manual effort and turnaround time.",
      "Created troubleshooting guides and resolution documentation that made fixes repeatable and improved team knowledge sharing.",
    ],
  },
  {
    company: "ONE OF A KIND (O.A.K)",
    title: "Software Developer Intern",
    period: "Feb 2025 — Sep 2025",
    notes: [
      "Automated inventory workflows using Python, saving 780+ hours annually and reducing listing errors by 45%.",
      "Built tools to automatically retrieve SKU data and trends from APIs, improving listing accuracy and speed by 40%.",
      "Increased sales by 30% via backend integration with Shopify/StockX APIs and dynamic pricing strategies.",
    ],
  },
  {
    company: "GardaWorld",
    title: "Call Center Technician",
    period: "Aug 2020 — Sep 2021",
    notes: [
      "Handled security and emergency calls for 7+ hospitals across Canada, logging incidents with accuracy.",
      "Coordinated 3–5 security guards per shift, dispatching them based on call type and urgency.",
    ],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "Java", "Kotlin", "Swift", "SQL", "HTML", "CSS", "JavaScript", "TypeScript", "C++"],
  },
  {
    group: "Frameworks",
    items: [
      "React", "Next.js", "React Native/Expo", "Angular", "Spring Boot", "Flask", "Node.js",
      "tRPC", "Drizzle ORM", "Git", "Docker", "PostgreSQL", "MongoDB", "Turborepo",
    ],
  },
  {
    group: "Technologies",
    items: [
      "REST APIs", "AWS", "Agile", "Test-Driven Development", "CI/CD", "JWT", "Zod",
      "TanStack Query", "Tailwind CSS", "Radix UI",
    ],
  },
  { group: "Support", items: ["Hardware troubleshooting", "Networking", "Firewalls & antivirus"] },
  {
    group: "Spoken",
    items: ["English (fluent)", "French (fluent)", "Tamil (fluent)", "Spanish (intermediate, oral)"],
  },
];
