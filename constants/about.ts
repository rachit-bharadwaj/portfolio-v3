import { homeIcons } from "@/public/icons";
import {
  EducationCardProps,
  OverviewCardProps,
  SkillCardProps,
} from "@/types/about";

// icons
import { BriefcaseBusiness, Code2 } from "lucide-react";

// Import experience and portfolio data
import { calculateTotalExperience, calculateTotalProjects } from "@/lib/utils";

export const overviewCards: OverviewCardProps[] = [
  {
    title: "Experience",
    value: `${calculateTotalExperience()}+`,
    Icon: BriefcaseBusiness,
    href: "/experience",
  },
  {
    title: "Projects",
    value: `${calculateTotalProjects()}+`,
    Icon: Code2,
    href: "/portfolio",
  },
];

export const educationCards: EducationCardProps[] = [
  {
    title: "B.Tech. Information Technology",
    school: "Veer Bahadur Singh Purvanchal University, Jaunpur",
    startDate: "DEC 2020",
    endDate: "MAY 2024",
    grade: "7.13 CGPA",
  },
  {
    title: "Class 12",
    school: "Harmilap Mission School, Kanpur",
    startDate: "APR 2019",
    endDate: "MAR 2020",
    grade: "7.26 CGPA",
  },
  {
    title: "Class 10",
    school: "Harmilap Mission School, Kanpur",
    startDate: "APR 2017",
    endDate: "MAR 2018",
    grade: "9.57 CGPA",
  },
];

export const {
  // programming languages
  c,
  cpp,
  python,
  dart,
  typescript,
  javascript,
  go,
  rust,

  // web-frontend
  next,
  react,
  redux,
  zustand,
  tailwind,
  html,

  // backend
  express,
  node,
  socketIO,

  // database
  postgres,
  mongoDB,
  dynamoDB,
  prisma,
  mongoose,

  // mobile dev
  reactNative,
  expo,
  flutter,
  nativewind,

  // tools
  git,
  aws,
  docker,
  firebase,
  prometheus,
  grafana,

  // desktop
  electron,
  fltk,
} = homeIcons;

export const skills: SkillCardProps[] = [
  {
    title: "Programming Languages",
    icons: [
      {
        icon: typescript,
        name: "TypeScript",
      },
      {
        icon: javascript,
        name: "JavaScript",
      },
      {
        icon: c,
        name: "C",
      },
      {
        icon: cpp,
        name: "C++",
      },
      {
        icon: python,
        name: "Python",
      },
      {
        icon: dart,
        name: "Dart",
      },
      {
        icon: go,
        name: "Go",
      },
      {
        icon: rust,
        name: "Rust",
      },
    ],
  },
  {
    title: "Web Frontend",
    icons: [
      {
        icon: next,
        name: "Next.js",
      },
      {
        icon: react,
        name: "React.js",
      },
      {
        icon: redux,
        name: "Redux",
      },
      {
        icon: zustand,
        name: "Zustand",
      },
      {
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        icon: html,
        name: "HTML",
      },
    ],
  },
  {
    title: "Backend",
    icons: [
      {
        icon: node,
        name: "Node.js",
      },
      {
        icon: express,
        name: "Express",
      },
      {
        icon: socketIO,
        name: "Socket.IO",
      },
    ],
  },
  {
    title: "Desktop Development",
    icons: [
      {
        icon: electron,
        name: "Electron",
      },
      {
        icon: fltk,
        name: "FLTK",
      },
    ],
  },
  {
    title: "Database",
    icons: [
      {
        icon: mongoDB,
        name: "MongoDB",
      },
      {
        icon: postgres,
        name: "PostgreSQL",
      },
      {
        icon: dynamoDB,
        name: "DynamoDB",
      },
      {
        icon: prisma,
        name: "Prisma",
      },
      {
        icon: mongoose,
        name: "Mongoose",
      },
    ],
  },
  {
    title: "Mobile Development",
    icons: [
      {
        icon: reactNative,
        name: "React Native",
      },
      {
        icon: expo,
        name: "Expo",
      },
      {
        icon: flutter,
        name: "Flutter",
      },
      {
        icon: nativewind,
        name: "NativeWind",
      },
    ],
  },
  {
    title: "Tools",
    icons: [
      {
        icon: git,
        name: "Git",
      },
      {
        icon: firebase,
        name: "Firebase",
      },
      {
        icon: aws,
        name: "AWS",
      },
      {
        icon: docker,
        name: "Docker",
      },
      {
        icon: prometheus,
        name: "Prometheus",
      },
      {
        icon: grafana,
        name: "Grafana",
      },
    ],
  },
];
