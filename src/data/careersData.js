
// Toggle isActive: true | false to control which roles are highlighted and open for applications.
export const openPositions = [
  {
    id: "android-closed-testing-program",
    isActive: true,
    title: "Android Application Tester (14-Day Program)",
    department: "Quality Assurance",
    type: "Volunteer Testing Program",
    location: "Remote (India)",
    experience: "0 Years • Beginners Welcome",
    compensation: "Unpaid • Certificate of Completion from Malvian Technologies",
    summary:
      "Join Malvian Technologies' 14-day Android closed testing program. Explore an Android application, test its features, identify issues, share user feedback, and gain practical exposure to real-world software testing workflows.",
    responsibilities: [
      "Join the Android closed testing program through the official Google Play testing invitation.",
      "Install and use the Android application throughout the 14-day testing period.",
      "Explore application screens, navigation, features, and user interactions.",
      "Identify bugs, usability issues, and unexpected application behavior.",
      "Submit meaningful feedback, screenshots, and bug reports to the testing team.",
      "Participate in final testing activities and submit a completion feedback report.",
    ],
    requirements: [
      "Must have an Android smartphone and an active Google account.",
      "Must be willing to participate in the complete 14-day testing period.",
      "Basic understanding of Android applications and smartphone usage.",
      "Ability to provide honest feedback and report application issues.",
      "No previous software testing experience required.",
      "Must follow the testing instructions and maintain tester eligibility throughout the program.",
    ],
    tags: [
      "Android Testing",
      "Google Play Closed Testing",
      "Quality Assurance",
      "Bug Reporting",
      "14 Days",
      "Certificate",
    ],
  },
  {
    id: "fullstack-react-node",
    isActive: false,
    title: "Full-Stack Software Engineer",
    department: "Engineering",
    type: "Full-Time",
    location: "Remote / Hybrid (India)",
    experience: "1–3 Years",
    compensation: "Competitive + Performance Bonus",
    summary:
      "Architect and ship scalable web platforms, SaaS dashboards, and APIs using React, Next.js, Node.js, and PostgreSQL.",
    responsibilities: [
      "Build responsive, high-performance frontends with React, TypeScript, and Tailwind CSS.",
      "Design resilient REST/GraphQL APIs and database schemas for multi-tenant SaaS products.",
      "Collaborate directly with product designers and founders from discovery through launch.",
    ],
    requirements: [
      "Strong proficiency in JavaScript/TypeScript, React, and modern Node.js frameworks.",
      "Hands-on experience with SQL/NoSQL databases, auth flows, and cloud deployments.",
      "Clean code discipline, Git workflow fluency, and ownership mindset.",
    ],
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: "mobile-app-developer",
    isActive: false,
    title: "Mobile App Developer (React Native / Flutter)",
    department: "Engineering",
    type: "Full-Time",
    location: "Remote",
    experience: "1–3 Years",
    compensation: "Competitive + App Launch Incentives",
    summary:
      "Lead end-to-end iOS and Android development for consumer fintech, travel, and productivity apps.",
    responsibilities: [
      "Develop smooth 60fps cross-platform mobile experiences with clean native integrations.",
      "Integrate push notifications, offline caching, analytics, and payment gateways.",
      "Manage Play Store and App Store release pipelines and performance profiling.",
    ],
    requirements: [
      "Proven experience shipping production apps in React Native or Flutter.",
      "Solid understanding of mobile UI/UX patterns, animations, and state management.",
      "Familiarity with REST APIs, Firebase, and native device APIs.",
    ],
    tags: ["React Native", "Flutter", "Firebase", "iOS & Android"],
  },
  {
    id: "ui-ux-product-designer",
    isActive: false,
    title: "UI/UX & Brand Product Designer",
    department: "Design",
    type: "Full-Time / Contract",
    location: "Remote",
    experience: "1–4 Years",
    compensation: "Competitive + Flexible Hours",
    summary:
      "Craft intuitive product interfaces, design systems, and standout brand identities for high-growth digital products.",
    responsibilities: [
      "Translate complex user journeys into wireframes, interactive Figma prototypes, and polished UI.",
      "Maintain scalable design systems that bridge Figma tokens directly to Tailwind CSS.",
      "Partner with engineers during QA to ensure pixel-accurate visual polish and micro-interactions.",
    ],
    requirements: [
      "Portfolio demonstrating strong web, mobile app, and SaaS product design.",
      "Mastery of Figma auto-layout, component libraries, and motion principles.",
      "Eye for typography, accessibility, and modern light/dark mode aesthetics.",
    ],
    tags: ["Figma", "Design Systems", "Prototyping", "Brand UI"],
  },
  {
    id: "growth-marketing-strategist",
    isActive: false,
    title: "Digital Growth & Performance Marketer",
    department: "Marketing",
    type: "Full-Time",
    location: "Remote / Hybrid",
    experience: "1–2 Years",
    compensation: "Base + Campaign Performance Bonus",
    summary:
      "Drive measurable user acquisition, SEO growth, and high-ROI paid social campaigns for client brands and internal products.",
    responsibilities: [
      "Plan and optimize Meta, Google, and LinkedIn ad campaigns around clear CAC/ROAS goals.",
      "Execute technical and content SEO roadmaps alongside conversion rate optimization.",
      "Produce weekly performance reports and actionable creative briefs.",
    ],
    requirements: [
      "Hands-on track record managing paid acquisition and analytics (GA4, Search Console).",
      "Strong copywriting instincts and data-driven experimentation habits.",
      "Ability to collaborate seamlessly with content creators and web developers.",
    ],
    tags: ["Performance Ads", "SEO", "GA4", "Growth Strategy"],
  },
  {
    id: "software-engineering-intern",
    isActive: false,
    title: "Frontend & Product Engineering Intern",
    department: "Engineering",
    type: "Internship (6 Months)",
    location: "Remote",
    experience: "0–1 Year",
    compensation: "Paid Stipend + PPO Opportunity",
    summary:
      "Work alongside senior engineers on live client and SaaS builds, gaining real production experience with modern React stacks.",
    responsibilities: [
      "Implement reusable UI components, landing pages, and interactive animations.",
      "Write clean, linted code and participate in daily standups and PR reviews.",
      "Assist with bug fixes, API integration, and automated testing.",
    ],
    requirements: [
      "Solid fundamentals in HTML, CSS, JavaScript, and React.",
      "GitHub portfolio or live personal projects showing genuine curiosity.",
      "Eagerness to learn fast and ship quality work in a collaborative team.",
    ],
    tags: ["React", "Tailwind CSS", "Git", "PPO Track"],
  },
];

export const memberOnboardingChecklist = [
  {
    id: "profile-setup",
    phase: "Day 1 • Essentials",
    title: "Complete Team Profile & Workspace Access",
    description:
      "Verify your Malvian Technologies email, join Slack channels, and set up two-factor authentication.",
  },
  {
    id: "nda-handbook",
    phase: "Day 1 • Compliance",
    title: "Review Company Handbook & NDA Guidelines",
    description:
      "Read our engineering standards, client confidentiality policy, and async communication norms.",
  },
  {
    id: "dev-tools",
    phase: "Day 2 • Tooling",
    title: "Configure GitHub, Figma & Project Board",
    description:
      "Accept organization invites for GitHub repositories, Linear/Jira boards, and shared Figma libraries.",
  },
  {
    id: "local-env",
    phase: "Day 2 • Environment",
    title: "Clone Starter Repo & Verify Local Build",
    description:
      "Run the development server locally, review linting rules, and confirm staging environment access.",
  },
  {
    id: "buddy-sync",
    phase: "Week 1 • Alignment",
    title: "1:1 Kickoff Sync with Team Lead",
    description:
      "Walk through current client roadmaps, active sprints, and your 30-day onboarding milestones.",
  },
  {
    id: "first-pr",
    phase: "Week 1 • First Ship",
    title: "Ship Your First Pull Request or Deliverable",
    description:
      "Pick up a starter issue, open a pull request or design review, and ship to staging with your mentor.",
  },
];
