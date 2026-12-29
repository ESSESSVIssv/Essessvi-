/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Search,
  Compass,
  Target,
  Layers,
  Rocket,
  CheckCircle
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Essessvi Vadlamudi",
  firstName: "Essessvi",
  role: "Aspiring Product Manager",
  targetRoles: "Aspiring Product Manager",
  email: "vessessvi2005@gmail.com",
  phone: "9392964456",
  location: "Chittoor, Andhra Pradesh, India",
  linkedin: "https://linkedin.com/in/essessvi-vadlamudi",
  github: "https://github.com/vessessvi",
  resume: "/resume",
  resumePdf: "/Essessvi_Vadlamudi_Resume.pdf",
  website: "https://ais-pre-kgvfukpkgrg6ymk6xigkuz-772909933897.asia-southeast1.run.app/work",
  headline: "Building products around real user problems.",
  profile: "Aspiring Product Manager with hands-on experience building AI-powered WhatsApp workflows and three user-research-driven product projects. Skilled at identifying user problems, researching markets and competitors, mapping user journeys, and defining MVP features. Focused on using AI and automation to solve practical, real-world problems.",
  bio: "Aspiring Product Manager with hands-on experience building AI-powered WhatsApp workflows and three user-research-driven product projects. Skilled at identifying user problems, researching markets and competitors, mapping user journeys, and defining MVP features. Focused on using AI and automation to solve practical, real-world problems."
};

export const CORE_CAPABILITIES = [
  "Product Thinking",
  "User Research",
  "Product Discovery",
  "User Journey Mapping",
  "Feature Prioritization",
  "MVP",
  "Market Research",
  "Competitor Analysis",
  "AI Products",
  "Workflow Automation"
];

export const EDUCATION = [
  {
    institution: "The Apollo University",
    degree: "B.Tech in Computer Science & Engineering",
    score: "CGPA: 7.17",
    period: "Sept 2022 – Apr 2026",
    description: "Coursework in Software Engineering, Data Structures, Human-Computer Interaction, and Systems Design."
  },
  {
    institution: "Govt. Jr. College, Vadamalapet",
    degree: "Intermediate",
    score: "542/1000 (54.2%)",
    period: "Jun 2020 – May 2022",
    description: "Mathematics, Physics, and Chemistry."
  },
  {
    institution: "Camford English High School, Chittoor",
    degree: "SSC",
    score: "416/600 (69.00%)",
    period: "Jun 2018 – Mar 2020",
    description: "Foundational education."
  }
];

export const SMARTRECAP_DETAILS = {
  project: "SmartRecap – AI Meeting Memory Platform",
  shortName: "SmartRecap",
  role: "Product Management Intern",
  organisation: "SkillMe",
  duration: "2 Months",
  projectType: "AI Product Management",
  liveUrl: "https://smartrecap.ai.studio/",
  descriptions: [
    "Worked on SmartRecap, an AI-powered meeting memory platform designed to help small teams capture important meeting discussions, decisions, action items, responsible people, and deadlines.",
    "The product allows users to paste meeting transcripts and converts them into structured meeting notes using AI. Users can review, edit, and approve the generated content before saving it."
  ],
  responsibilities: [
    {
      title: "User Research",
      detail: "Conducted user research through a survey with 15 respondents to identify meeting-related problems and user needs."
    },
    {
      title: "Competitive Analysis",
      detail: "Analysed three existing products: Otter.ai, Fireflies.ai, and Zoom AI Companion to understand competitor capabilities and limitations."
    },
    {
      title: "Problem Definition",
      detail: "Identified problems related to forgotten meeting discussions, unclear task ownership, missed deadlines, and poor follow-up."
    },
    {
      title: "Product Strategy",
      detail: "Defined the target audience, product vision, goals, V1 scope, and future product opportunities."
    },
    {
      title: "PRD Development",
      detail: "Created a Product Requirements Document covering user stories, acceptance criteria, 15 functional requirements, and product specifications."
    },
    {
      title: "AI Prompt Engineering",
      detail: "Designed structured AI instructions to generate transcript-grounded meeting summaries, decisions, action items, owners, deadlines, and unresolved questions."
    },
    {
      title: "AI Evaluation",
      detail: "Created a 10-scenario evaluation plan to assess AI output quality, including hallucinations, missing information, incorrect ownership, and deadline extraction."
    },
    {
      title: "Prototyping",
      detail: "Developed a working prototype covering meeting input, AI-generated notes, review, editing, and approval workflows."
    },
    {
      title: "Stakeholder Feedback",
      detail: "Collected feedback, identified product risks, and revised the product direction based on reviewer suggestions."
    },
    {
      title: "Launch Planning",
      detail: "Defined rollout phases, success metrics, analytics requirements, safety guardrails, and numerical kill/iterate criteria."
    }
  ],
  metrics: [
    {
      value: "2 Months",
      label: "Overall Project Duration",
      category: "Duration",
      categoryStyle: "bg-neutral-100 text-neutral-700 border-neutral-200",
      note: "End-to-end PM engagement"
    },
    {
      value: "15",
      label: "Survey Respondents",
      category: "Actual Research",
      categoryStyle: "bg-emerald-50 text-emerald-800 border-emerald-200",
      note: "Primary user survey sample"
    },
    {
      value: "80%",
      label: "Selected 1 of 4 Core Problems",
      category: "Survey Result",
      categoryStyle: "bg-emerald-50 text-emerald-800 border-emerald-200",
      note: "Actual survey response finding"
    },
    {
      value: "3",
      label: "Competitors Analysed",
      category: "Actual Research",
      categoryStyle: "bg-emerald-50 text-emerald-800 border-emerald-200",
      note: "Otter.ai, Fireflies.ai, Zoom AI Companion"
    },
    {
      value: "15",
      label: "Functional Requirements",
      category: "Documented Spec",
      categoryStyle: "bg-amber-50 text-amber-800 border-amber-200",
      note: "Captured in PRD"
    },
    {
      value: "10",
      label: "AI Evaluation Scenarios",
      category: "Documented Plan",
      categoryStyle: "bg-amber-50 text-amber-800 border-amber-200",
      note: "Hallucinations, owners, deadlines"
    },
    {
      value: "100%",
      label: "Pass Rate (5/5 Tested Scenarios)",
      category: "Reported Prototype Test",
      categoryStyle: "bg-blue-50 text-blue-800 border-blue-200",
      note: "5 tested scenarios only — not overall AI accuracy"
    },
    {
      value: "8",
      label: "Adoption, Quality & Safety Metrics",
      category: "Proposed Metrics",
      categoryStyle: "bg-neutral-100 text-neutral-700 border-neutral-300",
      note: "Defined for launch & monitoring"
    },
    {
      value: "5",
      label: "Main Prototype Workflow States",
      category: "Prototype",
      categoryStyle: "bg-amber-50 text-amber-800 border-amber-200",
      note: "Input, generate, review, edit, approve"
    }
  ],
  workflowStates: [
    { step: "01", title: "Meeting Input", desc: "Paste raw meeting transcript manually (V1 scope)." },
    { step: "02", title: "AI-Generated Notes", desc: "Structured summary, decisions, actions, owners, deadlines." },
    { step: "03", title: "Review Before Saving", desc: "Check transcript evidence & 'Not specified' markers." },
    { step: "04", title: "Edit Content", desc: "Refine wording, owners, dates, or suggestions inline." },
    { step: "05", title: "Approve & Save", desc: "Mandatory user approval before storing final notes." }
  ],
  productDecisions: [
    "Focused the initial product direction on small teams.",
    "Kept manual transcript input in V1.",
    "Made user review and approval mandatory before saving.",
    "Required transcript evidence for action items.",
    "Used \"Not specified\" when owners or deadlines were missing.",
    "Separated confirmed decisions from suggestions.",
    "Kept automatic recording, persistent conversational memory, PDF export, and cross-meeting task tracking as future V2 opportunities."
  ],
  challenges: [
    "Preventing AI hallucinations.",
    "Extracting accurate action items and deadlines.",
    "Identifying the correct task owner.",
    "Maintaining user trust in AI-generated information.",
    "Differentiating SmartRecap from established meeting-assistant products."
  ],
  learnings: [
    "AI-generated outputs must be grounded in source information.",
    "Product differentiation matters in competitive markets.",
    "Narrowing the target audience improves product focus.",
    "User approval is important when AI generates important meeting information.",
    "Product success should be measured through user value and follow-through, not simply the number of AI-generated summaries."
  ],
  screenshots: [
    {
      number: "01",
      title: "Meeting Input Screen",
      caption: "Actual application screenshot placeholder — paste transcript intake interface."
    },
    {
      number: "02",
      title: "AI-Generated Notes / Review Before Saving",
      caption: "Actual application screenshot placeholder — structured summary, decisions, and action items review."
    },
    {
      number: "03",
      title: "Edit and Approve & Save Workflow",
      caption: "Actual application screenshot placeholder — inline editing and mandatory approval before saving."
    }
  ],
  deliverables: [
    {
      week: "Week 1",
      title: "User Research and Competitive Analysis",
      url: null as string | null
    },
    {
      week: "Week 2",
      title: "PRD, AI Prompt Specification and Evaluation Plan",
      url: null as string | null
    },
    {
      week: "Week 3",
      title: "Clickable Prototype and Stakeholder Narrative",
      url: null as string | null
    },
    {
      week: "Week 4",
      title: "Launch Plan, Metrics Dashboard and Final Case Study",
      url: null as string | null
    }
  ],
  productSkills: [
    "AI Product Management",
    "User Research",
    "Competitive Analysis",
    "PRD Development",
    "AI Prompt Engineering",
    "AI Evaluation Planning",
    "Prototyping",
    "Stakeholder Feedback",
    "Launch Planning"
  ]
};

export const EXPERIENCE = [
  {
    company: "SmartRecap",
    title: "SmartRecap – AI Meeting Memory Platform",
    role: "Product Management Intern",
    organisation: "SkillMe",
    location: "SkillMe",
    period: "2 Months",
    projectType: "AI Product Management",
    liveUrl: "https://smartrecap.ai.studio/",
    summary: "Worked on SmartRecap, an AI-powered meeting memory platform designed to help small teams capture important meeting discussions, decisions, action items, responsible people, and deadlines by converting pasted transcripts into reviewable, editable, and approvable structured notes.",
    points: [
      "Conducted user research (15 survey respondents) and competitive analysis across Otter.ai, Fireflies.ai, and Zoom AI Companion.",
      "Created a PRD with user stories, acceptance criteria, and 15 functional requirements, plus structured AI prompts and a 10-scenario evaluation plan.",
      "Built a working 5-state prototype (input, generate, review, edit, approve & save), incorporated stakeholder feedback, and defined rollout, guardrails, and 8 proposed success metrics."
    ],
    productSkills: SMARTRECAP_DETAILS.productSkills
  },
  {
    company: "AgentRoomAI",
    title: "AI Workflow Engineer",
    role: "AI Workflow Engineer",
    location: "Chittoor, Andhra Pradesh",
    period: "Dec '25 — Apr '26",
    summary: "Identified customer friction across incomplete orders, unclear messages, confirmations, and support requests, and built AI-powered WhatsApp workflows using n8n, OpenAI, and WhatsApp Business API.",
    points: [
      "Identified customer friction across incomplete orders, unclear messages, confirmations, and support requests, including key ordering edge cases.",
      "Designed and built AI-powered WhatsApp workflows using n8n, OpenAI, and WhatsApp Business API to understand customer intent, automate repetitive interactions, and generate real-time responses.",
      "Tested and iterated workflows based on observed user interactions, making the ordering process faster, simpler, and more reliable."
    ],
    productSkills: [
      "Conversational UX Design",
      "Intent Modeling",
      "Workflow Automation",
      "Edge-Case Analysis",
      "AI Prompt Engineering",
      "WhatsApp Business API",
      "n8n"
    ]
  },
  {
    company: "SparexChange",
    title: "Product Lead",
    role: "Product Project",
    period: "Jan '25 — Mar '25",
    summary: "Spearheaded user research, feature prioritization, and prototype development for a dual-sided automotive spare-parts marketplace.",
    points: [
      "Conducted market research and competitor analysis to identify customer needs, market gaps, and friction points in the automobile spare-parts buying journey.",
      "Mapped user journeys and prioritized product features based on user needs and business requirements, defining an MVP focused on spare-part discovery, inventory visibility, and transaction management.",
      "Designed an OTP-based payment and verification flow to improve transaction reliability and create a smoother customer experience."
    ],
    productSkills: [
      "User Research",
      "Competitor Analysis",
      "User Journey Mapping",
      "MVP Scoping",
      "OTP Payment Flows"
    ]
  },
  {
    company: "Mango Farmer Token System",
    title: "Product Prototype",
    role: "Field Research & Queue Prototype",
    period: "Mar '26 — May '26",
    summary: "Conducted field-based user research and designed an app-based workflow for token management and process visibility for mango farmers.",
    points: [
      "Conducted field-based user research by observing farmers and factory staff and speaking directly with farmers to understand their day-to-day challenges with token and queue processes.",
      "Mapped the existing workflow and identified friction and visibility gaps, translating field observations into product opportunities.",
      "Designed a simple app-based workflow for token management and process visibility, focusing on an intuitive user experience for users with varying levels of technical familiarity."
    ],
    productSkills: [
      "Field Research",
      "Queue Workflow Mapping",
      "Direct User Interviews",
      "Accessible Design"
    ]
  },
  {
    company: "JobLence",
    title: "Product Manager (Independent Prototype)",
    role: "Job Discovery Prototype",
    period: "May '26 — Jun '26",
    summary: "Identified candidate discovery friction and designed a job search experience focused on relevant opportunities.",
    points: [
      "Identified job-search friction among students and early-career candidates.",
      "Analysed the job-discovery journey and designed a simplified experience.",
      "Defined core MVP features around job search, filtering, and relevance to improve the overall discovery experience."
    ],
    productSkills: [
      "Discovery Friction Analysis",
      "Search & Filter UX",
      "MVP Feature Definition",
      "User Empathy"
    ]
  },
  {
    company: "CashKaro Product Teardown",
    title: "Self-Initiated Product Management Case Study",
    role: "Product Teardown & Analysis",
    period: "Feb 2026 – Mar 2026",
    summary: "Analyzed product and user flows to propose improvements to discovery, offers, and conversion.",
    points: [
      "Analyzed the product and user flow to understand how it drives user acquisition and conversion.",
      "Proposed product-level improvements to enhance discovery, offers, and user engagement.",
      "Structured recommendations using observation, problem framing, hypothesis, proposed solution, and expected impact."
    ],
    productSkills: [
      "Product Teardowns",
      "Acquisition & Conversion",
      "Hypothesis Framing",
      "Impact Estimation"
    ]
  }
];

export const EXPERIENCE_PROJECTS = EXPERIENCE;

export const LANGUAGES = [
  "English",
  "Telugu",
  "Hindi",
  "Tamil"
];

export const CLUBS = [
  {
    title: "National Service Scheme (NSS)",
    name: "NSS (2022 – 2026) — Coordinator & Member",
    role: "Coordinator & Member",
    period: "2022 – 2026",
    description: "Led student groups in community outreach, social welfare, and environmental campaigns.",
    points: [
      "Led student groups in community outreach and environmental campaigns.",
      "Facilitated collaboration between university administration and student volunteers."
    ],
    tools: ["Community Outreach", "Stakeholder Collaboration", "Team Leadership"]
  },
  {
    title: "Echo Club",
    name: "Echo Club (2024 – 2025) — Member",
    role: "Member",
    period: "2024 – 2025",
    description: "Participated in sustainability initiatives and eco-friendly campus awareness activities.",
    points: [
      "Participated in sustainability initiatives and eco-friendly campus activities."
    ],
    tools: ["Sustainability", "Team Collaboration"]
  }
];

export const PRODUCT_SKILLS = [
  {
    category: "Product",
    skills: [
      "Product Thinking",
      "User Research",
      "Product Discovery",
      "User Journey Mapping",
      "Feature Prioritization",
      "MVP",
      "Market Research",
      "Competitor Analysis"
    ]
  },
  {
    category: "AI & Tools",
    skills: [
      "AI Products",
      "LLMs",
      "n8n",
      "OpenAI",
      "Google AI Studio",
      "Gemini API",
      "WhatsApp Business API",
      "Prompt Engineering",
      "Workflow Automation",
      "Figma",
      "Notion",
      "Google Sheets"
    ]
  }
];

export const CERTIFICATIONS = [
  {
    title: "IBM Data Fundamentals",
    issuer: "IBM",
    date: "Dec '25",
    note: "Data literacy and core analysis concepts."
  },
  {
    title: "Acquiring Data AI Fundamentals",
    issuer: "Nasscom",
    date: "Nov '24",
    note: "Data ingestion, preparation, and AI fundamentals."
  },
  {
    title: "Aha! Product Management Professional Certificate",
    issuer: "LinkedIn",
    date: "May '26",
    note: "Structured Product Management certification covering end-to-end PM skills."
  }
];

export const METHODOLOGY_STEPS = [
  {
    number: "01",
    title: "Understand",
    description: "Understand the user's context, constraints, and environment before jumping to any solution.",
    icon: Search
  },
  {
    number: "02",
    title: "Discover",
    description: "Use contextual observation, direct conversations, research, and qualitative evidence to identify behavioral patterns.",
    icon: Compass
  },
  {
    number: "03",
    title: "Define",
    description: "Synthesize field observations and pain points into a crisp, actionable product problem statement.",
    icon: Target
  },
  {
    number: "04",
    title: "Prioritize",
    description: "Structure tradeoffs and determine which user friction points and features deliver the highest customer value.",
    icon: Layers
  },
  {
    number: "05",
    title: "Build",
    description: "Design and prototype the simplest practical solution to test assumptions quickly.",
    icon: Rocket
  },
  {
    number: "06",
    title: "Validate",
    description: "Test prototypes directly with real users, gather feedback, and iterate based on actual behavior.",
    icon: CheckCircle
  }
];

export const NAV_LINKS = [
  { name: "HOME", href: "/" },
  { name: "WORK", href: "/work" },
  { name: "RESEARCH", href: "/research" },
  { name: "TEARDOWNS", href: "/teardowns" },
  { name: "RESUME", href: "/resume" },
  { name: "CONTACT", href: "/contact" }
];
