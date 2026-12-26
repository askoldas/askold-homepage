export const independentPractice = {
  dates: "2015–Present",
  role: "Independent Design Engineer & Brand Designer",
  location: "Riga, Latvia · Remote-ready",
  summary:
    "For over a decade I have worked directly with business owners and teams to take ideas from early positioning and visual identity all the way to live websites, online stores, and tailored web applications.",
  highlights: [
    "Custom business websites, service architectures, and responsive interfaces built with React, Next.js, TypeScript, and GSAP alongside WordPress, WooCommerce, and PrestaShop.",
    "Complete brand identities, logos, packaging, and digital/print assets designed to stay consistent from storefront to screen.",
    "Practical technical SEO, performance tuning, and ongoing iteration so a website keeps earning its place after launch.",
  ],
} as const;

export interface CareerEntry {
  dates: string;
  role: string;
  organization: string;
  location: string;
  responsibilities: readonly string[];
  caseSlug?: string;
  caseLabel?: string;
}

export const career: readonly CareerEntry[] = [
  {
    dates: "2025–2026",
    role: "Lead Design Engineer",
    organization: "iLab",
    location: "Riga",
    caseSlug: "ilab",
    caseLabel: "Read the iLab case study",
    responsibilities: [
      "Designed and engineered the bilingual (LV/RU) repair service platform (ilab.lv), a custom e-commerce store for retail and B2B repair parts (shop.ilab.lv), and a custom React admin panel powered by a Firestore database.",
      "Architected the device-to-model-to-part discovery flow, structured service taxonomy, and technical SEO foundation across hreflang, structured data, and internal linking.",
      "Led ongoing UX, performance, and search optimization over a year-long partnership, supporting year-over-year growth in organic search visibility and site engagement.",
    ],
  },
  {
    dates: "2024–2025",
    role: "Web Developer",
    organization: "Create and Scribe OÜ",
    location: "Riga",
    responsibilities: [
      "Built and maintained client websites and landing pages focused on performance, usability, and visual consistency across CMS and custom HTML, CSS/SASS, and JavaScript environments.",
      "Designed and ran a custom Airtable project and task management workflow to streamline team coordination.",
    ],
  },
  {
    dates: "2019–2020",
    role: "Web Content & Marketing Assistant",
    organization: "Litada SIA",
    location: "Riga",
    responsibilities: [
      "Designed and built responsive product landing pages, managed CMS content, and kept visual presentation consistent across campaigns.",
      "Produced digital marketing visuals, product highlights, and supporting assets for online channels.",
    ],
  },
  {
    dates: "2006–2018",
    role: "Business & Digital Operations Manager",
    organization: "BalticTex SIA",
    location: "Riga",
    responsibilities: [
      "Owned marketing and product visuals, company website updates, and designed the interface for an internal stock management application.",
      "Managed day-to-day operations across sales, logistics, and suppliers, building a practical understanding of how real businesses work behind the website.",
    ],
  },
];

export const principles = [
  {
    title: "Engineering mindset",
    description: "Focused on clear structure, maintainable architecture, and decisions that hold up as a business grows.",
  },
  {
    title: "Detail-oriented",
    description: "Attentive to typography, spacing, responsiveness, and the small interaction details people actually feel.",
  },
  {
    title: "Curious & self-driven",
    description: "Continuously testing new tools, front-end techniques, and practical AI workflows to build sharper work.",
  },
  {
    title: "Bridging design, code & business",
    description: "One person from commercial goals and visual direction through production implementation, with no handoff gaps.",
  },
] as const;

export const expertise = [
  {
    title: "Brand & interface design",
    description: "Visual identities, UI/UX systems, design direction, packaging, and digital or print materials.",
    tools: "Figma · Axure RP · Photoshop · Illustrator · InDesign · After Effects",
  },
  {
    title: "Front-end & custom development",
    description: "Responsive interfaces, custom functionality, purposeful motion, technical SEO, and performance optimization.",
    tools: "HTML · CSS/SASS · JavaScript · TypeScript · React · Next.js · GSAP · Tailwind CSS",
  },
  {
    title: "E-commerce & CMS platforms",
    description: "Online stores, structured product catalogs, compatibility finders, and tailored content systems.",
    tools: "WordPress · WooCommerce · PrestaShop · Shopify · OpenCart · Firebase",
  },
  {
    title: "AI workflows, prototyping & integrations",
    description: "Agentic coding workflows, rapid interactive prototyping, visual exploration, and practical website assistants.",
    tools: "Claude Code · Codex · Antigravity · Midjourney · Adobe Firefly · Runway · Krea · Sora · Workflow automation",
  },
  {
    title: "Workflow & operations",
    description: "Clear project structure, practical documentation, custom internal tools, and direct client communication.",
    tools: "Airtable · Notion · ClickUp · Trello · Miro · Lucidchart · GitHub",
  },
] as const;

export const aiWorkflow = {
  heading: "AI in my workflow.",
  lead: "AI speeds up exploration, prototyping, and routine implementation, while positioning, visual judgment, architecture, and every final decision stay human-led.",
  pillars: [
    {
      title: "Faster visual & concept exploration",
      description:
        "Testing art direction, imagery treatments, and layout ideas early with generative tools and working interactive prototypes, so you react to real directions instead of abstract slides.",
    },
    {
      title: "AI-assisted engineering, human-led craft",
      description:
        "Using AI coding workflows to accelerate scaffolding, refactoring, and data tooling frees more time for typography, responsiveness, accessibility, and the details users actually feel.",
    },
    {
      title: "Practical AI features for clients",
      description:
        "Adding focused conversational assistants (as on FRIO ESTRELLA and LATVIR), guided estimate flows, and automated multi-source data pipelines (as on Info Man) where they genuinely save time.",
    },
  ],
} as const;

export const aboutWorkProof = [
  {
    slug: "ilab",
    title: "iLab",
    caption: "Repair service website, parts catalog & technical SEO",
    image: "/media/work/ilab-desktop.webp",
    alt: "iLab repair service website interface",
    width: 1440,
    height: 1000,
  },
  {
    slug: "masterbean",
    title: "MasterBean",
    caption: "Coffee brand identity, packaging & WooCommerce store",
    image: "/media/work/masterbean-bags.webp",
    alt: "MasterBean coffee packaging and brand identity",
    width: 1536,
    height: 1024,
  },
  {
    slug: "rubinrub",
    title: "RubinRub",
    caption: "Café website, promotional design & operations dashboard",
    image: "/media/work/rubinrub-cover.webp",
    alt: "RubinRub gourmet café website design",
    width: 1200,
    height: 1321,
  },
] as const;

export const education = [
  { dates: "2023–2024", title: "Front-End Developer Program", institution: "TeachMe Skills", location: "Online" },
  { dates: "2018", title: "Advanced HTML & CSS", institution: "WebCode Academy", location: "Online" },
  { dates: "2001–2005", title: "Bachelor’s in Chemical Engineering", institution: "Klaipėda University", location: "Lithuania" },
  { dates: "1999–2001", title: "Corporate Administration", institution: "KVK", location: "Lithuania" },
] as const;

export const languages = [
  { name: "Russian", code: "ru" },
  { name: "English", code: "en" },
  { name: "Lithuanian", code: "lt" },
] as const;
