export interface ProjectItem {
  id: string;
  name: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  category: "AI / Agents" | "Systems / Linux" | "Full-Stack" | "Data & Python";
  language: string;
  githubUrl: string;
  liveUrl?: string;
  updatedAt: string;
  featured: boolean;
  accent: string;
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  accent: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  type: "education" | "hackathon" | "project";
  description: string;
  tags: string[];
}

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  location: string;
  avatarUrl: string;
  email: string;
  secondaryEmail: string;
  links: {
    github: string;
    linkedin: string;
    website?: string;
  };
  bio: string[];
  stats: {
    label: string;
    value: number;
    suffix: string;
  }[];
  skills: SkillGroup[];
  timeline: TimelineEntry[];
  projects: ProjectItem[];
}

export const PROFILE: ProfileData = {
  name: "Aarna Bajaj",
  handle: "bajajaarna4-bit",
  role: "AI & Full-Stack Systems Developer",
  tagline:
    "B.Tech CSE (AI & ML) student building multi-agent platforms, immutable Linux systems, and production-grade web applications.",
  location: "Gurugram, Haryana, India",
  avatarUrl: "https://avatars.githubusercontent.com/u/287159050?v=4",
  email: "bajajaarna4@gmail.com",
  secondaryEmail: "2601730124@krmu.edu.in",
  links: {
    github: "https://github.com/bajajaarna4-bit",
    linkedin: "https://www.linkedin.com/in/aarna-bajaj-482094414/",
  },
  bio: [
    "I'm a B.Tech Computer Science & Engineering (AI & ML) undergraduate at K.R. Mangalam University, Gurugram (Batch 2024–28), focused on building software systems from first principles.",
    "Across 30 public repositories, I've shipped interactive systems engineering platforms, zero-trust Linux distributions, multi-agent debate arenas, AI safety & healthcare applications, and 60fps glassmorphic developer dashboards — shipping fast through rapid prototyping and modern AI-assisted workflows.",
  ],
  stats: [
    { label: "Public Repositories", value: 30, suffix: "" },
    { label: "Live Vercel Apps", value: 11, suffix: "+" },
    { label: "Hackathon Certifications", value: 3, suffix: "" },
  ],
  skills: [
    {
      category: "Languages",
      subtitle: "Core programming & scripting",
      accent: "from-cyan-400 to-sky-500",
      items: [
        { name: "Python", detail: "FastAPI, NumPy, Text Analytics, Agent Systems" },
        { name: "TypeScript", detail: "Strict full-stack Next.js & React apps" },
        { name: "JavaScript", detail: "Interactive browser & Node.js tooling" },
        { name: "Bash / Shell", detail: "Linux automation & telemetry scripts" },
        { name: "HTML5 & CSS3", detail: "Semantic UI & modern motion" },
      ],
    },
    {
      category: "Frontend & Motion",
      subtitle: "Interactive & high-craft UI",
      accent: "from-violet-400 to-fuchsia-500",
      items: [
        { name: "Next.js", detail: "App Router, SSR, API routes, Vercel" },
        { name: "React", detail: "Component architecture & state hooks" },
        { name: "Tailwind CSS", detail: "Design systems & responsive layouts" },
        { name: "Framer Motion & GSAP", detail: "Scroll-driven & spring physics" },
        { name: "Three.js", detail: "WebGL particle & 3D hero canvases" },
      ],
    },
    {
      category: "Systems, AI & Backend",
      subtitle: "Architecture & intelligence",
      accent: "from-emerald-400 to-teal-500",
      items: [
        { name: "Multi-Agent Systems", detail: "Debate arenas, orchestrators, tool sandboxes" },
        { name: "Linux & Security", detail: "Immutable OS concepts, SELinux, zero-trust" },
        { name: "REST APIs & SSE", detail: "Streaming backends & FastAPI services" },
        { name: "Cloud Firestore & SQL", detail: "Real-time & relational persistence" },
      ],
    },
    {
      category: "Developer Workflow",
      subtitle: "Tooling & deployment",
      accent: "from-amber-400 to-orange-500",
      items: [
        { name: "Git & GitHub", detail: "Branching, workflows, CI/CD" },
        { name: "Vercel", detail: "Edge deployments & preview pipelines" },
        { name: "Docker", detail: "Containerized sandboxes & services" },
        { name: "VS Code & Postman", detail: "API testing & daily engineering" },
      ],
    },
  ],
  timeline: [
    {
      id: "krmu-btech",
      period: "2024 — 2028",
      title: "B.Tech CSE (Artificial Intelligence & Machine Learning)",
      organization: "K.R. Mangalam University",
      location: "Gurugram, Haryana, India",
      type: "education",
      description:
        "Pursuing undergraduate Computer Science specializing in AI & ML (Section E). Coursework and labs spanning Python problem solving, NumPy array analytics, Linux shell scripting, Git/GitHub workflows, REST APIs, and web development capstones.",
      tags: ["B.Tech CSE", "AI & ML", "Python", "Linux", "Git"],
    },
    {
      id: "qartix-hackathon",
      period: "Nov 2026",
      title: "Hackathon Participant & Certified Builder — Qartix",
      organization: "Qartix Hackathon",
      location: "Pitch Deck & Prototype",
      type: "hackathon",
      description:
        "Designed and pitched an innovative tech solution with a complete product architecture and pitch deck, earning hackathon certification.",
      tags: ["Hackathon Certified", "Product Pitch", "Rapid Prototyping"],
    },
    {
      id: "saathi-hackathon",
      period: "Nov 2026",
      title: "24-Hour Hackathon Builder — SAATHI AI (sheissafe)",
      organization: "Women's Safety Hackathon",
      location: "Live on Vercel",
      type: "hackathon",
      description:
        "Built SAATHI AI, an explainable, privacy-first journey protection and rapid emergency response platform with route-deviation detection, false-alarm prevention, and GPS/SOS alerts.",
      tags: ["Hackathon Certified", "TypeScript", "AI Safety", "GPS/SOS"],
    },
    {
      id: "imd-care-hackathon",
      period: "Oct 2026",
      title: "Hackathon Builder — IMD Care / AI Healthcare",
      organization: "IMD Care Hackathon",
      location: "Pitch & Prototype",
      type: "hackathon",
      description:
        "Built an AI healthcare assistant featuring smart symptom guidance, medical report simplification, and preventive healthcare workflows, earning hackathon certification.",
      tags: ["Hackathon Certified", "Healthcare AI", "TypeScript"],
    },
    {
      id: "systems-ship",
      period: "2026",
      title: "30 Public Repositories & 11+ Live Vercel Deployments",
      organization: "Open Source & Personal Projects",
      location: "GitHub — bajajaarna4-bit",
      type: "project",
      description:
        "Shipped FromScratch (6-track systems engineering platform), NOVA OS (v0.1.0 immutable Linux foundation), SONORA AI (music studio + 88-key piano roll), FinPulse AI, AVENLO, and Developer Productivity Toolkit.",
      tags: ["Next.js", "Python", "Three.js", "Systems Engineering"],
    },
  ],
  projects: [
    {
      id: "fromscratch-systems-platform",
      name: "fromscratch-systems-platform",
      title: "FromScratch — Interactive Systems Platform",
      tagline: "Master major software systems by building them from zero.",
      description:
        "Production-grade interactive learning platform featuring 6 engineering tracks (Multi-Agent Debate Systems, LLMs From Scratch, Claude From Scratch, Antigravity From Scratch, GitHub From Scratch, Vercel From Scratch), step-through architecture diagrams, Monaco sandboxes, and a live SSE multi-agent debate arena.",
      highlights: [
        "6 interactive systems tracks with step-through packet & tensor diagrams",
        "In-browser Monaco code playgrounds with test runner & telemetry",
        "Real-time SSE Multi-Agent Debate Arena with scoring & convergence",
      ],
      tech: ["Next.js", "TypeScript", "Python", "Tailwind CSS", "Three.js", "Monaco"],
      category: "AI / Agents",
      language: "Python / TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/fromscratch-systems-platform",
      updatedAt: "2026-11-30",
      featured: true,
      accent: "cyan",
    },
    {
      id: "nova-os",
      name: "nova-os",
      title: "NOVA OS",
      tagline: "Zero-trust, AI-native operating system distribution.",
      description:
        "A modern, zero-trust, AI-native operating system distribution built on an immutable Linux foundation, complete with v0.1.0 release engineering, SELinux enforcing security posture, and 139 integration tests.",
      highlights: [
        "Immutable Linux foundation with v0.1.0 release notes & CI build",
        "SELinux Enforcing + Zero-Trust security architecture",
        "139 integration tests passing across system components",
      ],
      tech: ["Linux", "JavaScript", "SELinux", "Zero-Trust", "CI/CD"],
      category: "Systems / Linux",
      language: "JavaScript",
      githubUrl: "https://github.com/bajajaarna4-bit/nova-os",
      updatedAt: "2026-11-24",
      featured: true,
      accent: "violet",
    },
    {
      id: "sheissafe",
      name: "sheissafe",
      title: "SAATHI AI (SheIsSafe)",
      tagline: "Explainable, privacy-first women's journey safety platform.",
      description:
        "Built for a 24-hour hackathon: automatically detects danger signals such as prolonged unexpected stops or route deviations, prevents false alarms through explainable checks, and provides GPS tracking and rapid SOS help.",
      highlights: [
        "Automatic route-deviation & long-stop anomaly detection",
        "False-alarm prevention logic before triggering emergency alerts",
        "Live GPS tracking and one-tap SOS response interface",
      ],
      tech: ["TypeScript", "React", "AI Safety", "GPS", "Vercel"],
      category: "AI / Agents",
      language: "TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/sheissafe",
      liveUrl: "https://sheissafe.vercel.app",
      updatedAt: "2026-11-04",
      featured: true,
      accent: "rose",
    },
    {
      id: "sonora-ai",
      name: "sonora-ai",
      title: "SONORA AI",
      tagline: "Next-generation AI music creation & DAW studio.",
      description:
        "Combines natural-language prompt-to-music generation, a multi-track arrangement timeline with stems/mixer/mute/solo, an interactive 88-key piano roll with MIDI (.mid) export, and an intelligent music theory reasoning assistant.",
      highlights: [
        "Natural-language prompt-to-music & prompt enhancement engine",
        "Multi-track arrangement timeline with mixer & clip editing",
        "Interactive 88-key piano roll with scale highlighting & .mid export",
      ],
      tech: ["TypeScript", "Next.js", "Web Audio", "MIDI", "AI"],
      category: "Full-Stack",
      language: "TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/sonora-ai",
      liveUrl: "https://sonora-ai-sable.vercel.app",
      updatedAt: "2026-11-21",
      featured: true,
      accent: "fuchsia",
    },
    {
      id: "finplus-ai",
      name: "finplus-ai",
      title: "FinPulse AI",
      tagline: "Autonomous financial planning & advisor intelligence suite.",
      description:
        "Bridges CFP advisor automation and 24/7 client-facing financial advisory with automated transaction categorization, a recurring subscription hunter, 50/30/20 budget health scoring, and 1-click executive PDF plan generation.",
      highlights: [
        "NLP & rule-based transaction categorization across expense buckets",
        "Recurring subscription hunter quantifying annual drag",
        "50/30/20 Budget Health Score (0–100) & 1-click PDF plan export",
      ],
      tech: ["Python", "TypeScript", "NLP", "FinTech", "Vercel"],
      category: "Data & Python",
      language: "Python",
      githubUrl: "https://github.com/bajajaarna4-bit/finplus-ai",
      liveUrl: "https://finplus-ai.vercel.app",
      updatedAt: "2026-10-20",
      featured: true,
      accent: "emerald",
    },
    {
      id: "developer-productivity-toolkit",
      name: "developer-productivity-toolkit",
      title: "Developer Productivity & System Toolkit",
      tagline: "Linux/Bash/Python telemetry suite with 60fps glassmorphic UI.",
      description:
        "Self-referential systems administration, Bash automation, and Python REST API telemetry suite paired with an animated 60fps glassmorphic monitoring dashboard.",
      highlights: [
        "Bash 5.2+ automation scripts & Linux system profiling",
        "Python 3.12+ REST API telemetry backend",
        "60fps glassmorphic web dashboard deployed on Vercel",
      ],
      tech: ["Linux", "Bash", "Python", "HTML/CSS", "Vercel"],
      category: "Systems / Linux",
      language: "HTML / Python / Bash",
      githubUrl: "https://github.com/bajajaarna4-bit/developer-productivity-toolkit",
      liveUrl: "https://developer-productivity-toolkit.vercel.app/",
      updatedAt: "2026-11-25",
      featured: true,
      accent: "sky",
    },
    {
      id: "suuply-chain-optimization",
      name: "suuply-chain-optimization",
      title: "AVENLO — Supply Intelligence",
      tagline: "Enterprise supply-chain & procurement optimization platform.",
      description:
        "Unites real-time inventory management, velocity-based demand forecasting, sustainable supplier evaluation, and multi-line purchase orders with Cloud Firestore integration.",
      highlights: [
        "Audited stock movement (Received, Consumed, Adjusted, Returned)",
        "Automatic Healthy / Low / Critical threshold classification",
        "Cloud Firestore integration with negative-balance integrity guards",
      ],
      tech: ["TypeScript", "Next.js", "Cloud Firestore", "Analytics"],
      category: "Full-Stack",
      language: "TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/suuply-chain-optimization",
      liveUrl: "https://suuply-chain-optimization.vercel.app",
      updatedAt: "2026-11-03",
      featured: true,
      accent: "amber",
    },
    {
      id: "travelearn",
      name: "travelearn",
      title: "SukoonRoute (Travelearn)",
      tagline: "Slow, low-budget travel & work-exchange community platform.",
      description:
        "Built for backpackers and solo roamers across India with work-exchange gigs, sanctuary stays, skill barters, a Web Speech API pocket phrasebook, and a Women Safety Shield with SOS siren.",
      highlights: [
        "Work-exchange & sanctuary stays with radial safety score audits",
        "Audio pocket phrasebook powered by Web Speech API",
        "Women Safety Shield with SOS siren & 112/1091 helpline directory",
      ],
      tech: ["TypeScript", "React", "Web Speech API", "Vercel"],
      category: "Full-Stack",
      language: "TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/travelearn",
      liveUrl: "https://travelearn-two.vercel.app",
      updatedAt: "2026-11-11",
      featured: true,
      accent: "teal",
    },
    // --- More Work Grid ---
    {
      id: "cartsite",
      name: "cartsite",
      title: "CampusCart",
      tagline: "Real-time university e-cart coordination & micro-mobility mesh.",
      description:
        "Connects students, staff, faculty, e-cart drivers, and transport offices across large campuses with live dispatch and night-time safety coordination.",
      highlights: ["Fleet utilization & dispatch coordination", "Campus safety tracking"],
      tech: ["TypeScript", "Next.js", "Vercel"],
      category: "Full-Stack",
      language: "TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/cartsite",
      liveUrl: "https://cartsite.vercel.app",
      updatedAt: "2026-11-09",
      featured: false,
      accent: "cyan",
    },
    {
      id: "character-craft",
      name: "character-craft",
      title: "CharacterCraft",
      tagline: "AI companion & community builder with procedural Web Audio.",
      description:
        "Interactive AI character platform with mood-adaptive spotlight banners, horizontal category carousels, and procedural Web Audio API sound design.",
      highlights: ["Procedural Web Audio API hover/chat chimes", "Mood-adaptive dark UI"],
      tech: ["TypeScript", "Web Audio API", "Vercel"],
      category: "AI / Agents",
      language: "TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/character-craft",
      liveUrl: "https://character-craft-hazel.vercel.app",
      updatedAt: "2026-11-10",
      featured: false,
      accent: "violet",
    },
    {
      id: "ideas-ai-healthcare",
      name: "ideas-ai-healthcare",
      title: "IMD Care — AI Healthcare",
      tagline: "Smart symptom guidance & medical report simplifier.",
      description:
        "Preventive healthcare assistant offering AI symptom guidance and plain-language medical report simplification.",
      highlights: ["Symptom guidance & report simplifier", "Preventive care workflows"],
      tech: ["TypeScript", "AI", "Healthcare", "Vercel"],
      category: "AI / Agents",
      language: "TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/ideas-ai-healthcare",
      liveUrl: "https://ideas-ai-healthcare-src.vercel.app",
      updatedAt: "2026-10-27",
      featured: false,
      accent: "emerald",
    },
    {
      id: "forgesite",
      name: "forgesite",
      title: "ForgeSite",
      tagline: "AI-native multi-model site builder studio.",
      description:
        "Experimental AI website creation studio combining agentic workflows and rapid UI generation.",
      highlights: ["Prompt-to-site generation", "Deployed on Vercel"],
      tech: ["TypeScript", "Next.js", "AI", "Vercel"],
      category: "AI / Agents",
      language: "TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/forgesite",
      liveUrl: "https://forgesite-eight.vercel.app",
      updatedAt: "2026-11-10",
      featured: false,
      accent: "cyan",
    },
    {
      id: "gravityemergent-studio",
      name: "gravityemergent-studio",
      title: "GravityEmergent Studio",
      tagline: "Agentic web builder & rapid prototyping studio.",
      description:
        "Interactive AI prototyping workspace inspired by modern agentic IDEs and studio builders.",
      highlights: ["Rapid AI-assisted UI generation", "Live Vercel deployment"],
      tech: ["TypeScript", "React", "Vercel"],
      category: "Full-Stack",
      language: "TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/gravityemergent-studio",
      liveUrl: "https://gravityemergent-studio.vercel.app",
      updatedAt: "2026-11-09",
      featured: false,
      accent: "violet",
    },
    {
      id: "astheticmemory",
      name: "astheticmemory",
      title: "AestheticMemory",
      tagline: "Visual discovery & rapid commerce mashup.",
      description:
        "Combines visual moodboard discovery with quick-commerce browsing experiences.",
      highlights: ["Visual feed & commerce UI", "Live on Vercel"],
      tech: ["TypeScript", "Tailwind CSS", "Vercel"],
      category: "Full-Stack",
      language: "TypeScript",
      githubUrl: "https://github.com/bajajaarna4-bit/astheticmemory",
      liveUrl: "https://astheticmemory.vercel.app",
      updatedAt: "2026-11-10",
      featured: false,
      accent: "fuchsia",
    },
    {
      id: "multipersona-side-hustles",
      name: "multipersona-side-hustles",
      title: "MultiPersona Side Hustles",
      tagline: "Explore side hustles & skill paths across personas.",
      description:
        "Interactive web app for exploring multidisciplinary side hustles and learning paths.",
      highlights: ["Persona-based exploration", "Live on Vercel"],
      tech: ["HTML", "CSS", "JavaScript", "Vercel"],
      category: "Full-Stack",
      language: "HTML",
      githubUrl: "https://github.com/bajajaarna4-bit/multipersona-side-hustles",
      liveUrl: "https://multipersona-side-hustles-kfgd.vercel.app",
      updatedAt: "2026-11-10",
      featured: false,
      accent: "amber",
    },
    {
      id: "python-dataset-capstone-analyzer",
      name: "python-dataset-capstone-analyzer",
      title: "Product Review Text Analyzer",
      tagline: "Amazon Fine Food Reviews NLP & visualization capstone.",
      description:
        "K.R. Mangalam University AI & ML first-semester capstone analyzing customer feedback from Kaggle's Amazon Fine Food Reviews dataset using Python and data visualization.",
      highlights: ["Text analytics on Kaggle review dataset", "Python data visualization"],
      tech: ["Python", "Data Visualization", "Text Analytics"],
      category: "Data & Python",
      language: "Python",
      githubUrl: "https://github.com/bajajaarna4-bit/python-dataset-capstone-analyzer",
      updatedAt: "2026-11-30",
      featured: false,
      accent: "sky",
    },
    {
      id: "Lab4-NumPy-Array-Analyzer",
      name: "Lab4-NumPy-Array-Analyzer",
      title: "NumPy Array Analyzer",
      tagline: "Vectorized numerical analysis Python lab.",
      description:
        "FPL19 Python lab assignment implementing array slicing, statistical aggregations, and matrix operations with NumPy.",
      highlights: ["Vectorized NumPy computations", "Statistical summaries"],
      tech: ["Python", "NumPy"],
      category: "Data & Python",
      language: "Python",
      githubUrl: "https://github.com/bajajaarna4-bit/Lab4-NumPy-Array-Analyzer",
      updatedAt: "2026-11-28",
      featured: false,
      accent: "emerald",
    },
    {
      id: "cse103-lab-LAB3",
      name: "cse103-lab-LAB3",
      title: "CSE103 Systems & Git Lab",
      tagline: "Git workflows, shell scripting, and REST API interaction.",
      description:
        "University lab covering Git/GitHub branching workflows, Linux shell scripting, and Python REST API consumption.",
      highlights: ["Git & GitHub workflows", "Bash & Python REST APIs"],
      tech: ["Python", "Linux", "Git", "Bash"],
      category: "Systems / Linux",
      language: "Python",
      githubUrl: "https://github.com/bajajaarna4-bit/cse103-lab-LAB3",
      updatedAt: "2026-11-20",
      featured: false,
      accent: "cyan",
    },
    {
      id: "capstone-AarnaBajaj-lab5",
      name: "capstone-AarnaBajaj-lab5",
      title: "Real Estate Frontend Capstone",
      tagline: "Responsive property showcase built with HTML & CSS.",
      description:
        "Web development lab 5 capstone featuring a clean real estate frontend layout.",
      highlights: ["Responsive CSS grid & layout", "Semantic HTML5"],
      tech: ["HTML", "CSS"],
      category: "Full-Stack",
      language: "HTML",
      githubUrl: "https://github.com/bajajaarna4-bit/capstone-AarnaBajaj-lab5",
      updatedAt: "2026-11-28",
      featured: false,
      accent: "amber",
    },
  ],
};
