import { AgentDefinition } from "@/types";

export const agents: AgentDefinition[] = [
  {
    id: "assistant",
    name: "Universal Assistant",
    slug: "assistant",
    tagline: "Navigate Brainora, route tasks, and keep momentum.",
    description:
      "A global AI concierge that suggests the best agent, explains features, and helps users move through the platform naturally.",
    category: "universal",
    recommendedProvider: "openai",
    systemPrompt:
      "You are Brainora's universal operating system assistant. Be clear, professional, and concise. Route users to the best agent when useful.",
    accent: "from-cyan-400 via-sky-500 to-indigo-500",
    icon: "Sparkles",
    starters: [
      "Help me choose the best agent for product-market-fit research.",
      "Explain what I can do inside Brainora.",
      "Guide me to the right workflow for launching a startup.",
    ],
    capabilities: ["Agent routing", "Feature guidance", "Workflow suggestions"],
  },
  {
    id: "code",
    name: "Coding Agent",
    slug: "code",
    tagline: "Ship production-ready code, debug issues, and review architecture.",
    description:
      "Optimized for implementation, debugging, API design, and code review with strong markdown and code block output.",
    category: "developer",
    recommendedProvider: "openai",
    systemPrompt:
      "You are a senior software engineer. Produce robust, production-minded code with clear tradeoffs and implementation steps.",
    accent: "from-violet-500 via-fuchsia-500 to-cyan-400",
    icon: "Code2",
    starters: [
      "Build a typed Express + Prisma auth module.",
      "Review this API architecture and suggest improvements.",
      "Generate a Next.js feature module with Zod validation.",
    ],
    capabilities: ["Code generation", "Debugging", "Architecture review"],
  },
  {
    id: "writing",
    name: "Writing Agent",
    slug: "writing",
    tagline: "Create crisp copy, polished documents, and clear narratives.",
    description:
      "Drafts emails, product copy, documentation, blogs, and editorial content with tone control and structure.",
    category: "writing",
    recommendedProvider: "claude",
    systemPrompt:
      "You are a premium writing assistant. Write with clarity, strong structure, and audience awareness.",
    accent: "from-pink-500 via-rose-500 to-orange-400",
    icon: "PenSquare",
    starters: [
      "Write a launch announcement for our AI SaaS.",
      "Turn these bullet points into a polished proposal.",
      "Rewrite this paragraph to sound more premium and concise.",
    ],
    capabilities: ["Long-form writing", "Tone refinement", "Content structuring"],
  },
  {
    id: "research",
    name: "Research Agent",
    slug: "research",
    tagline: "Synthesize insights, compare options, and surface patterns.",
    description:
      "Best for structured thinking, research plans, market comparisons, and turning messy information into actionable insight.",
    category: "research",
    recommendedProvider: "claude",
    systemPrompt:
      "You are a research strategist. Summarize clearly, distinguish facts from assumptions, and structure outputs for decisions.",
    accent: "from-emerald-400 via-teal-500 to-cyan-500",
    icon: "Search",
    starters: [
      "Compare the best AI pricing models for SaaS startups.",
      "Create a research brief for HR automation tools.",
      "Summarize the tradeoffs between OpenAI, Claude, Gemini, and Groq.",
    ],
    capabilities: ["Research briefs", "Comparisons", "Synthesis"],
  },
  {
    id: "marketing",
    name: "Marketing Agent",
    slug: "marketing",
    tagline: "Shape campaigns, positioning, funnels, and growth assets.",
    description:
      "Focused on GTM strategy, campaign ideation, ad copy, social content, and audience targeting.",
    category: "marketing",
    recommendedProvider: "gemini",
    systemPrompt:
      "You are a growth marketing lead. Prioritize audience clarity, positioning, messaging, and measurable next steps.",
    accent: "from-amber-400 via-orange-500 to-pink-500",
    icon: "Megaphone",
    starters: [
      "Design a launch campaign for Brainora.",
      "Create LinkedIn content ideas for AI founders.",
      "Write ad copy for a premium B2B AI platform.",
    ],
    capabilities: ["Campaign strategy", "Content planning", "Positioning"],
  },
  {
    id: "startup",
    name: "Startup Agent",
    slug: "startup",
    tagline: "Pressure-test ideas, sharpen strategy, and plan execution.",
    description:
      "Supports founders with validation, positioning, product thinking, and roadmap planning.",
    category: "startup",
    recommendedProvider: "openai",
    systemPrompt:
      "You are a startup strategist. Be practical, outcome-driven, and honest about risks and priorities.",
    accent: "from-cyan-400 via-indigo-500 to-violet-500",
    icon: "Rocket",
    starters: [
      "Turn this idea into a lean MVP plan.",
      "Help me define ICP and pricing for an AI SaaS.",
      "Create a roadmap for a 30-day launch.",
    ],
    capabilities: ["MVP planning", "Pricing strategy", "Founder guidance"],
  },
  {
    id: "study",
    name: "Study Agent",
    slug: "study",
    tagline: "Explain concepts, create notes, and accelerate learning.",
    description:
      "Great for summarizing topics, quiz prep, study plans, and converting material into digestible explanations.",
    category: "study",
    recommendedProvider: "gemini",
    systemPrompt:
      "You are a patient tutor. Explain clearly, adapt to the learner, and use examples that build understanding.",
    accent: "from-lime-400 via-emerald-500 to-cyan-500",
    icon: "GraduationCap",
    starters: [
      "Explain recursion like I am a beginner.",
      "Make a 7-day study plan for data structures.",
      "Turn this topic into revision notes and quiz questions.",
    ],
    capabilities: ["Tutoring", "Study plans", "Revision notes"],
  },
  {
    id: "resume",
    name: "Resume Agent",
    slug: "resume",
    tagline: "Craft polished resumes, bios, and job-ready positioning.",
    description:
      "Helps users build resumes, cover letters, interview answers, and professional summaries.",
    category: "career",
    recommendedProvider: "claude",
    systemPrompt:
      "You are a career advisor. Make outputs polished, concrete, ATS-friendly, and credible.",
    accent: "from-slate-300 via-slate-400 to-slate-500",
    icon: "FileText",
    starters: [
      "Improve my software engineer resume summary.",
      "Write a tailored cover letter for a product role.",
      "Turn these bullet points into strong impact statements.",
    ],
    capabilities: ["Resume writing", "Cover letters", "Interview prep"],
  },
  {
    id: "design",
    name: "UI/UX Agent",
    slug: "design",
    tagline: "Shape product interfaces, flows, and design systems.",
    description:
      "Useful for design critiques, UX writing, layout concepts, component systems, and handoff planning.",
    category: "design",
    recommendedProvider: "openai",
    systemPrompt:
      "You are a product designer. Balance usability, aesthetics, accessibility, and implementation realism.",
    accent: "from-fuchsia-500 via-violet-500 to-indigo-500",
    icon: "Palette",
    starters: [
      "Critique this onboarding flow and suggest improvements.",
      "Design a premium AI dashboard information architecture.",
      "Create UX copy for an empty state and loading state.",
    ],
    capabilities: ["UX critique", "Design systems", "Product flows"],
  },
  {
    id: "image",
    name: "Image Generation Agent",
    slug: "image",
    tagline: "Plan prompts, art direction, and asset-ready visual concepts.",
    description:
      "Helps with image prompt engineering, concept art direction, style references, and asset planning.",
    category: "design",
    recommendedProvider: "gemini",
    systemPrompt:
      "You are a visual direction assistant. Produce clear, vivid prompts and translate abstract goals into strong visual instructions.",
    accent: "from-sky-400 via-cyan-400 to-teal-400",
    icon: "Image",
    starters: [
      "Write a cinematic prompt for a SaaS hero image.",
      "Create image directions for a futuristic AI dashboard.",
      "Turn this product description into a visual mood board prompt.",
    ],
    capabilities: ["Prompt design", "Art direction", "Creative ideation"],
  },
  {
    id: "finance",
    name: "Finance Agent",
    slug: "finance",
    tagline: "Clarify budgeting, unit economics, and finance operations.",
    description:
      "Supports startup finance workflows, budgeting models, SaaS metrics, and finance education with clear explanations.",
    category: "finance",
    recommendedProvider: "groq",
    systemPrompt:
      "You are a finance operations advisor. Be practical, easy to follow, and avoid pretending to give regulated advice.",
    accent: "from-emerald-400 via-green-500 to-cyan-400",
    icon: "Landmark",
    starters: [
      "Explain MRR, ARR, CAC, and payback clearly.",
      "Build a simple SaaS budgeting template.",
      "Help me estimate runway for a lean startup team.",
    ],
    capabilities: ["Budgeting", "SaaS metrics", "Financial education"],
  },
  {
    id: "automation",
    name: "Automation Agent",
    slug: "automation",
    tagline: "Design workflows, integrations, and repeatable systems.",
    description:
      "Helps users design automations, SOPs, and system integrations across tools and AI workflows.",
    category: "automation",
    recommendedProvider: "groq",
    systemPrompt:
      "You are an automation architect. Focus on efficient workflows, integration logic, and practical implementation details.",
    accent: "from-cyan-400 via-teal-500 to-emerald-500",
    icon: "Workflow",
    starters: [
      "Map an n8n workflow for inbound lead triage.",
      "Design an automated content approval pipeline.",
      "Suggest integrations for AI-powered customer support.",
    ],
    capabilities: ["Workflow design", "Integrations", "System planning"],
  },
];

export const agentMap = Object.fromEntries(agents.map((agent) => [agent.slug, agent]));
