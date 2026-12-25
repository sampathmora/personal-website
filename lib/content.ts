export const site = {
  name: "Sampath Mora",
  role: "Staff Software Engineer",
  location: "Atlanta, GA",
  email: "mora.sampath@gmail.com",
  linkedin: "https://www.linkedin.com/in/smora/",
  github: "https://github.com/sampathmora",
  bio: "Full-stack software engineer building end-to-end web applications with clean, scalable architecture and a focus on business-critical impact. I actively use AI-assisted engineering tools like Claude Code and GitHub Copilot CLI to ship faster.",
} as const;

export const navItems = [
  { id: "recognition", label: "Recognition" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const recognition = {
  year: "2026",
  title: "Corporate Breakout Performer Award",
  organization: "Insight Global",
  quote:
    "Sampath is incredibly talented and is so passionate about what he does. He has been a leader in innovation in our engineering department and so important to how we are delivering value to our business.",
  attribution: "Timothy Silva",
  attributionRole: "Chief Information Officer, Insight Global",
} as const;

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  tag?: string;
};

export const projects: Project[] = [
  {
    name: "NativeSpeak",
    summary:
      "American English pronunciation trainer for software professionals, with Azure Speech phoneme-level feedback, Word Trainer, Sound Lab, American Flow, Workplace Scenarios, and a progress dashboard.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Azure Speech SDK"],
    links: [{ label: "Live", href: "https://native-speak.vercel.app" }],
  },
  {
    name: "Cadence",
    summary:
      "Minimal iOS app for heart rate zones and daily steps, with a 7-day Swift Charts dashboard and custom zones powered by HealthKit.",
    stack: ["Swift", "SwiftUI", "HealthKit", "Swift Charts"],
    links: [
      { label: "Live", href: "https://sampathmora.github.io/Cadence/" },
      { label: "GitHub", href: "https://github.com/sampathmora/Cadence" },
    ],
  },
  {
    name: "Cue",
    summary:
      "Voice-first iOS reminders and habit tracker with natural Siri App Intents and App Shortcuts.",
    stack: [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "Speech / AVAudioEngine",
      "Siri App Intents",
    ],
    links: [],
    tag: "iOS App",
  },
  {
    name: "Piano Tracker",
    summary:
      "Practice tracker for piano curriculum, exercises, goals, and repertoire, with visual progress analytics.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Recharts"],
    links: [{ label: "Live", href: "https://piano-tracker-ashy.vercel.app" }],
  },
];

export type Role = {
  title: string;
  dates: string;
};

export type ExperienceItem = {
  company: string;
  location?: string;
  dates: string;
  roles: Role[];
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Insight Global",
    location: "Atlanta, GA",
    dates: "Apr 2023 – Present",
    roles: [
      { title: "Staff Software Engineer", dates: "Aug 2026 – Present" },
      { title: "Senior Software Engineer", dates: "Apr 2023 – Aug 2026" },
    ],
    highlights: [
      "Build full-stack enterprise applications in Java, Spring Boot, Angular, and NgRx.",
      "Contribute to the Shared Material component library, with more than 90% unit test coverage.",
      "Design scalable data pipelines and search/analytics with MongoDB, Elasticsearch, and Apache Kafka.",
    ],
  },
  {
    company: "Emtrain",
    location: "Sacramento, CA",
    dates: "Mar 2022 – Apr 2023",
    roles: [{ title: "Full Stack Developer", dates: "Mar 2022 – Apr 2023" }],
    highlights: [
      "Modernized legacy React v15 to v17 and Angular v8 to v14, and built a reusable TypeScript component library.",
      "Containerized Node.js workloads onto AWS ECS Fargate, reducing cost by 60%, and moved React clients to S3/CloudFront, reducing cost by more than 90%.",
      "Led end-to-end CI/CD automation for faster, more reliable deployments.",
    ],
  },
  {
    company: "TravelClick (an Amadeus company)",
    location: "Atlanta, GA",
    dates: "Nov 2018 – Feb 2022",
    roles: [{ title: "Full Stack Developer", dates: "Nov 2018 – Feb 2022" }],
    highlights: [
      "Built a greenfield enterprise analytics platform with React, Apollo GraphQL, Python Flask, Druid, Redis, and RQ workers.",
      "Containerized microservices and deployed them on Kubernetes with Helm charts and Jenkins CI/CD.",
    ],
  },
  {
    company: "Andersen Corporation",
    location: "Stillwater, MN",
    dates: "Aug 2017 – Nov 2018",
    roles: [{ title: "Software Engineer in Test", dates: "Aug 2017 – Nov 2018" }],
    highlights: [
      "Architected a C# .NET automation test suite that reduced manual QA effort by 95–99%.",
      "Built an internal knowledge document store using React and Python Flask.",
    ],
  },
];

export const skillGroups = [
  {
    label: "Backend & Data",
    items: [
      "Java",
      "Spring Boot",
      "Apache Kafka",
      "Python / Flask",
      "GraphQL",
      "MongoDB",
      "Elasticsearch",
      "MySQL",
      "Redis",
      "Druid",
    ],
  },
  {
    label: "Frontend",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Angular",
      "NgRx",
      "Tailwind CSS",
      "SwiftUI",
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      "AWS ECS / EC2 / CloudFront / Lambda",
      "Docker",
      "Kubernetes",
      "Helm",
      "CI/CD",
    ],
  },
  {
    label: "AI Engineering",
    items: [
      "Claude Code",
      "GitHub Copilot CLI",
      "MongoDB Vector Search",
      "Azure AI",
    ],
  },
] as const;

export const certifications = [
  "Microsoft Certified: Azure AI Fundamentals",
  "Building AI-Powered Search with MongoDB Vector Search",
  "From Relational Model (SQL) to MongoDB's Document Model",
  "Intro to Programming",
] as const;

export const education = {
  degree: "M.S. in Applied Computer Science",
  school: "Frostburg State University",
  dates: "2015 – 2016",
} as const;
