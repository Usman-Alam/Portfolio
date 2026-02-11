export type Link = {
  label: string;
  href: string;
  type?: "github" | "demo" | "paper" | "other";
};

export type Project = {
  title: string;
  problem: string;
  built: string;
  stack: string[];
  contribution: string;
  outcome?: string;
  links?: Link[];
};

export type ResearchItem = {
  title: string;
  area: string;
  problem: string;
  contributions: string[];
  methods: string[];
  outcome?: string;
};

export type IndustryItem = {
  role: string;
  company: string;
  location: string;
  dates: string;
  summary: string;
  bullets: string[];
};

export type TeachingItem = {
  role: string;
  institution: string;
  dates: string;
  courses: string[];
  notes?: string;
};

export type Competition = {
  title: string;
  details: string;
};

export const profile = {
  name: "Your Name", // Replace with your full name.
  title: "CS undergraduate focused on ML systems and human-centered AI",
  summary:
    "BS Computer Science at LUMS (CGPA 3.81/4.0, High Distinction track). I build reliable ML/HCI systems for healthcare and education with a focus on evaluation and deployment discipline.",
  location: "Lahore, PK — open to relocation",
  email: "replace-with-your-email@lums.edu.pk",
  github: "https://github.com/your-handle",
  linkedin: "https://www.linkedin.com/in/your-handle",
  resume: "/resume.pdf",
};

export const highlights = [
  {
    label: "Education",
    detail: "BS Computer Science @ LUMS, CGPA 3.81/4.0 (High Distinction track)",
  },
  {
    label: "Focus",
    detail: "ML systems + human-centered computing for healthcare and education",
  },
  {
    label: "Recent work",
    detail: "CHI 2026 LBW (R&R) on elderly health tech; IDC 2026 submission on bias-aware LLM interventions for kids",
  },
];

export const education = {
  degree: "BS Computer Science",
  university: "Lahore University of Management Sciences (LUMS)",
  cgpa: "3.81 / 4.00 (High Distinction track)",
  courses: [
    "Advanced Programming (A)",
    "Data Structures (A)",
    "Algorithms (A)",
    "Machine Learning (A)",
    "Deep Learning (B+)",
    "Computer Vision (A)",
    "Human–Computer Interaction (A-)",
    "Operating Systems (A-)",
    "Databases (A)",
  ],
};

export const honors = [
  "Matriculation Merit Scholarship",
  "50% LUMS Merit Scholarship (Top ~100 applicants)",
  "Dean’s Honor List (3 years; on track for fourth)",
  "On track for graduation with High Distinction",
];

export const skills = {
  languages: ["C++", "Python", "TypeScript", "JavaScript", "SQL"],
  frameworks: [
    "React",
    "Next.js",
    "Node.js",
    "Django",
    "Flask",
    "Tailwind CSS",
  ],
  ml: [
    "PyTorch",
    "TensorFlow",
    "Transformers",
    "LangChain",
    "OpenCV",
    "YOLO",
  ],
  tools: ["Docker", "Git", "MongoDB", "Selenium", "HuggingFace Hub", "Kaggle"],
};

export const projects: Project[] = [
  {
    title: "Fleeto — campus delivery platform",
    problem:
      "Students lacked a unified way to order food, groceries, and medicine with reliable tracking and role-based workflows.",
    built:
      "Designed a multi-role web platform with live order states, shop onboarding, rider assignment, and admin controls.",
    stack: ["Next.js", "Node.js", "MongoDB", "TypeScript", "Tailwind", "Selenium"],
    contribution:
      "Implemented end-to-end UX, real-time status updates, and automated UI tests; hardened flows for payments and subscriptions.",
    outcome:
      "Delivered MVP with reliable tracking; prepared for campus rollout and usability testing.",
    links: [{ label: "GitHub (add)", href: "#", type: "github" }],
  },
  {
    title: "Safety-focused mental health chatbot",
    problem:
      "Needed a therapist-style chatbot with low hallucination rates and cultural sensitivity for Pakistani users.",
    built:
      "Fine-tuned open LLMs (Gemma, Mistral, Qwen), benchmarked with DeepEval, and deployed prototype on HuggingFace for internal trials.",
    stack: ["Python", "Transformers", "LangChain", "HuggingFace", "Next.js"],
    contribution:
      "Ran fine-tuning and evaluation pipeline, integrated safety prompts, and built the front-end interface with real-time audio hooks.",
    outcome: "Reached ~95% accuracy on evaluation sets; strong engagement in internal testing.",
    links: [{ label: "Demo (internal)", href: "#", type: "demo" }],
  },
  {
    title: "Bias-aware world map for kids",
    problem:
      "Pre-teens absorb gender stereotypes that limit career aspirations; needed an engaging way to explore unbiased role models.",
    built:
      "Interactive web map with LLM-personalized guidance to surface non-stereotyped career stories; designed for participatory design sessions with children.",
    stack: ["Next.js", "TypeScript", "LLM fine-tuning", "LangChain"],
    contribution:
      "Co-led user studies, built the interface, and engineered the LLM guidance system; prepared evaluation pipeline for field tests.",
    outcome: "Prototype positively received in pilots; targeting IDC 2026 submission.",
    links: [{ label: "Prototype (add)", href: "#", type: "demo" }],
  },
];

export const research: ResearchItem[] = [
  {
    title: "Healthcare tech for elderly in low-resource settings",
    area: "HCI, Assistive Technology, Healthcare",
    problem:
      "Elderly patients with low digital literacy struggle to manage health across fragmented care systems.",
    contributions: [
      "Ran interviews, focus groups, and journey mapping to surface pain points",
      "Co-designed and prototyped a high-fidelity mobile health app in Figma",
      "Led usability testing and a co-design workshop with older adults",
      "Contributed to manuscript (CHI 2026 LBW revise & resubmit)",
    ],
    methods: ["Qualitative research", "Think-aloud usability", "Affinity mapping", "Thematic analysis"],
    outcome: "Prototype validated; CHI 2026 LBW resubmission planned.",
  },
  {
    title: "LLM-powered bias mitigation for pre-teens",
    area: "HCI + AI, EdTech, Social Computing",
    problem:
      "Pre-teens unconsciously absorb gender biases affecting career self-concept; need safe, evidence-based interventions.",
    contributions: [
      "Facilitated participatory design with children and parents",
      "Built interactive unbiased-world map and LLM guidance system",
      "Developed surveys, field observations, and synthesized insights",
      "Preparing evaluation pipeline for IDC 2026 submission",
    ],
    methods: ["Participatory design", "LLM fine-tuning", "LangChain", "Web prototyping"],
    outcome: "Early pilots positive; full paper targeted for IDC 2026.",
  },
  {
    title: "Patient-specific 3D avatars for clinical support",
    area: "Computer Vision, 3D Reconstruction, ML for Healthcare",
    problem:
      "Doctors and patients need clearer visualizations of text-heavy reports; goal is interactive avatars with organ-level overlays.",
    contributions: [
      "Used PIFuHD-style pipelines to generate 3D avatars from single 2D images",
      "Building avatar library feeding a classification-based retrieval system",
      "Designing organ-level overlays and interaction (rotate/zoom)",
      "Preparing for evaluation with clinicians",
    ],
    methods: ["PyTorch", "OpenCV", "3D visualization (Three.js)", "Custom dataset pipelines"],
    outcome: "System scheduled for testing with medical professionals in 2026.",
  },
];

export const industry: IndustryItem[] = [
  {
    role: "Software Engineer Intern — AI",
    company: "10Pearls",
    location: "Lahore, Pakistan",
    dates: "Jul 2025 – Dec 2025",
    summary: "Safety-critical conversational AI for mental health support.",
    bullets: [
      "Fine-tuned Gemma, Mistral, and Qwen for culturally grounded mental-health dialogue",
      "Evaluated with DeepEval across safety, coherence, and hallucination metrics",
      "Implemented guardrails for harmful content detection and crisis escalation",
      "Deployed models on Hugging Face for internal evaluation with strong safety scores",
    ],
  },
  {
    role: "Web Development Intern",
    company: "CallConnect BPO",
    location: "Lahore, Pakistan",
    dates: "Oct 2023 – Dec 2023",
    summary: "Refactored legacy UI components and modernized frontend flows.",
    bullets: [
      "Shipped refreshed UI components and supported backend content workflows",
      "Improved engagement through user-flow redesign and usability fixes",
    ],
  },
];

export const teaching: TeachingItem[] = [
  {
    role: "Undergraduate Teaching Assistant",
    institution: "LUMS",
    dates: "Sep 2024 – Present",
    courses: [
      "Intro to Problem Solving",
      "Data Structures",
      "Human–Computer Interaction",
      "Intro to Arabic Language",
    ],
    notes: "Led tutorials, office hours, assessments for 200+ students; designed problem sets and supported grading.",
  },
];

export const competitions: Competition[] = [
  {
    title: "Generative AI Hackathon",
    details: "Built symptom-checking physician chatbot with safety guardrails.",
  },
  {
    title: "Generative AI Application Developer Certificate (HEC/NCEAC)",
    details: "Skilled Performer certification.",
  },
  {
    title: "Teaching Assistant Professional Development Program",
    details: "Completed TA pedagogy and facilitation training.",
  },
  {
    title: "Data Science Summer School (DS3 2023), Hertie School",
    details: "Summer school participation in data science methods.",
  },
];
