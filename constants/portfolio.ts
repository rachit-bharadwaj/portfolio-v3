import { homeIcons } from "@/public/icons";
import { portfolioImages } from "@/public/images";
import { ProjectsProps } from "@/types/portfolio";

const {
  dart,
  expo,
  express,
  firebase,
  flutter,
  html,
  javascript,
  mongoDB,
  nativewind,
  next,
  node,
  postgres,
  nestJs,
  react: reactJs,
  reactNative,
  socketIO,
  tailwind,
  typescript,
  electron,
  fltk,
  revine,
  threeJs,
  vite,
} = homeIcons;

const {
  chatox,
  devog,
  simpleImageUploader,
  vbspu2,
  weatherApp,
  todoApp,
  nextStarter,
  weatherAppMobile,
  harbor,
  aabuilder,
  tsBackendStarter,
  miniCRM,
  gitcon,
  revineWebsite,
  mdgo,
  clario,

  // professional projects
  teleEssi,
  brekrr,
  usq,
  beeechoo,
  scraptocash,
  sds,
  saveiy,
  pillPointer,
  globallyEvisas,
  fintech,
  rapl,
  nextevent,
} = portfolioImages;

export const personalProjects: ProjectsProps[] = [
  {
    title: "Clario",
    category: "Web",
    subtitle: "ADAS Validation & Telemetry platform",
    description:
      "System-level ADAS validation & telemetry platform with HIL/SIL/Real-World coverage matrices, Recharts KPIs, and synced Camera + BEV Radar + 3D investigation.",
    image: clario,
    link: "https://clario.rachitbharadwaj.in",
    github: "https://github.com/rachit-bharadwaj/clario",
    technologies: [
      {
        id: 0,
        icon: next,
        name: "Next.js",
      },
      {
        id: 1,
        icon: reactJs,
        name: "React.js",
      },
      {
        id: 2,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 3,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 4,
        icon: nestJs,
        name: "Nest.js",
      },
      {
        id: 5,
        icon: postgres,
        name: "PostgreSQL",
      },
      {
        id: 6,
        icon: node,
        name: "Node.js",
      },
      {
        id: 7,
        icon: mongoDB,
        name: "Mongo DB",
      },
      {
        id: 8,
        icon: threeJs,
        name: "Three.js",
      },
    ],
  },
  {
    title: "MDgo",
    category: "Web",
    subtitle: "Markdown Editor",
    description:
      "MDgo is a premium, high-performance Markdown editor and document-sharing platform designed for speed, beauty, and professional documentation workflows.",
    image: mdgo,
    link: "https://mdgo.infornics.com",
    github: "https://github.com/infornics/mdgo",
    technologies: [
      {
        id: 0,
        icon: next,
        name: "Next.js",
      },
      {
        id: 1,
        icon: reactJs,
        name: "React.js",
      },
      {
        id: 2,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 3,
        icon: tailwind,
        name: "Tailwind CSS",
      },
    ],
  },
  {
    title: "Gitcon",
    category: "Web",
    subtitle: "GitHub Analytical Dashboard",
    description:
      "A premium, GitHub analytical dashboard built with Revine. Gitcon visualizes coding rhythms, productivity hours, streaks, and repository momentum in a sleek, informative interface.",
    image: gitcon,
    link: "https://gitcon.infornics.com",
    github: "https://github.com/infornics/gitcon",
    technologies: [
      {
        id: 0,
        icon: revine,
        name: "Revine",
      },
      {
        id: 1,
        icon: reactJs,
        name: "React.js",
      },
      {
        id: 2,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 3,
        icon: tailwind,
        name: "Tailwind CSS",
      },
    ],
  },
  {
    title: "Revine",
    category: "Web",
    subtitle: "React Framework for web",
    description:
      "Revine is a React framework for building web applications with an emphasis on performance and developer experience. It is lighter, faster, and less opinionated than other frameworks",
    image: revineWebsite,
    link: "https://revine.infornics.com",
    github: "https://github.com/infornics/revine",
    technologies: [
      {
        id: 0,
        icon: vite,
        name: "Vite",
      },
      {
        id: 1,
        icon: reactJs,
        name: "React.js",
      },
      {
        id: 2,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 3,
        icon: javascript,
        name: "JavaScript",
      },
    ],
  },
  {
    title: "AABuilder",
    category: "Desktop",
    subtitle: "React Native build automation tool",
    description:
      "AABuilder is a desktop tool built with Electron that simplifies making React Native APK and AAB builds.",
    image: aabuilder,
    link: "https://github.com/rachit-bharadwaj/AABuilder/releases/tag/v1.0.0",
    github: "https://github.com/rachit-bharadwaj/AABuilder",
    technologies: [
      {
        id: 1,
        icon: electron,
        name: "Electron",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: typescript,
        name: "TypeScript",
      },
    ],
  },
  {
    title: "Harbor",
    category: "Web",
    subtitle: "HRMS software",
    description:
      "A production-ready, full-stack HRMS that handles your entire workforce lifecycle — from onboarding and attendance to payroll and performance.",
    image: harbor,
    link: "https://harbor.rachitbharadwaj.in",
    github: "https://github.com/rachit-bharadwaj/hrms",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: postgres,
        name: "PostgreSQL",
      },
      {
        id: 4,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 5,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 6,
        icon: express,
        name: "Express.js",
      },
    ],
  },
  {
    title: "Mini CRM",
    category: "Web",
    subtitle: "Fullstack CRM Application",
    description:
      "A full-stack Customer Relationship Management (CRM) application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).",
    image: miniCRM,
    link: "https://minicrm.rachitbharadwaj.in",
    github: "https://github.com/rachit-bharadwaj/mini-crm",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: mongoDB,
        name: "Mongo DB",
      },
      {
        id: 4,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 5,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 6,
        icon: express,
        name: "Express.js",
      },
    ],
  },
  {
    title: "TS Backend Starter",
    category: "Package",
    subtitle: "NPM package for backend template",
    description:
      "CLI to scaffold a production-ready TypeScript backend from the template/ in this package. Instantly bootstrap an Express + TypeScript project with sensible defaults, scripts, and folder structure.",
    image: tsBackendStarter,
    link: "https://www.npmjs.com/package/ts-backend-starter",
    github: "https://github.com/rachit-bharadwaj/ts-backend-starter",
    technologies: [
      {
        id: 1,
        icon: node,
        name: "Node.js",
      },
      {
        id: 2,
        icon: postgres,
        name: "PostgreSQL",
      },
      {
        id: 3,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 4,
        icon: express,
        name: "Express.js",
      },
      {
        id: 5,
        icon: mongoDB,
        name: "Mongo DB",
      },
    ],
  },
  {
    title: "Next Starter",
    category: "Package",
    subtitle: "NPM package for next js starter template",
    description:
      "A CLI tool to create a fully customized Next.js application quickly and easily. This package sets up a Next.js project preconfigured with Tailwind CSS, Shadcn, TypeScript, and custom folder structures, saving you time and effort.",
    image: nextStarter,
    link: "https://www.npmjs.com/package/@rachitbharadwaj/create-next-app",
    github: "https://github.com/rachit-bharadwaj/next-starter",
    technologies: [
      {
        id: 1,
        icon: node,
        name: "Node.js",
      },
      {
        id: 2,
        icon: javascript,
        name: "JavaScript",
      },
    ],
  },

  {
    title: "Chatox",
    category: "Web",
    subtitle: "Real-time chat app",
    description:
      "Chatox is a feature-rich web application designed for seamless real-time communication. Built with modern technologies like MERN stack, TypeScript, MongoDB, Socket.IO and more, Chatox offers a smooth and responsive UI for users to connect and chat.",
    image: chatox,
    link: "https://chatox-vzh5.onrender.com",
    github: "https://github.com/rachit-bharadwaj/chatox",
    technologies: [
      {
        id: 1,
        icon: reactJs,
        name: "React.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: mongoDB,
        name: "MongoDB",
      },
      {
        id: 4,
        icon: socketIO,
        name: "Socket.IO",
      },
      {
        id: 5,
        icon: tailwind,
        name: "Tailwind CSS",
      },
    ],
  },
  {
    title: "Devog",
    category: "Web",
    subtitle: "Fullstack blog app",
    description:
      "This blogging web-app leverages primarily Next.js, Tailwind CSS, MongoDB and more technologies. This robust platform offers full functionality for reading and creating blogs, featuring a user-friendly WYSIWYG text editor.",
    image: devog,
    link: "https://devog.vercel.app",
    github: "https://github.com/rachit-bharadwaj/devog",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: mongoDB,
        name: "MongoDB",
      },
      {
        id: 4,
        icon: tailwind,
        name: "Tailwind CSS",
      },
    ],
  },
  {
    title: "Weather App - Mobile",
    category: "Mobile",
    subtitle: "Flutter weather app",
    description:
      "This is a simple weather app built using Flutter that allows users to get real-time weather forecasts for any location. Users can input their desired city, and the app will display the current weather conditions, hourly forecasts, and additional weather information.",
    image: weatherAppMobile,
    github: "https://github.com/rachit-bharadwaj/weather_app_flutter",
    technologies: [
      {
        id: 1,
        icon: flutter,
        name: "Flutter",
      },
      {
        id: 2,
        icon: dart,
        name: "Dart",
      },
    ],
  },
  {
    title: "Simple Image Uploader",
    category: "Web",
    subtitle: "Fullstack image storage app",
    description:
      "Simple Image Uploader: A sleek solution for seamless image uploading and management. Powered by Next.js and MongoDB, it guarantees secure, user-friendly functionality. Perfect for efficient image management.",
    image: simpleImageUploader,
    link: "https://simple-image-uploader-project.vercel.app",
    github: "https://github.com/rachit-bharadwaj/simple-image-uploader",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: mongoDB,
        name: "MongoDB",
      },
      {
        id: 4,
        icon: tailwind,
        name: "Tailwind CSS",
      },
    ],
  },
  {
    title: "VBSPU Redesigned",
    category: "Web",
    subtitle: "University website UI",
    description:
      "In this project I revamped the frontend of my university's website using Next.js. The redesign enhances user experience and accessibility while maintaining the site's functionality and informative content.",
    image: vbspu2,
    github: "https://github.com/rachit-bharadwaj/vbspu-ui-redesign",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: tailwind,
        name: "Tailwind CSS",
      },
    ],
  },
  {
    title: "Weather App",
    category: "Web",
    subtitle: "Fullstack weather app",
    description:
      "This is a full stack weather app built using HTML, CSS, Express JS and Node JS. It fetches weather data from OpenWeatherMap API and displays it to the user. It also allows users to search for weather of any city.",
    image: weatherApp,
    link: "https://weather-app-express-project.vercel.app",
    github: "https://github.com/rachit-bharadwaj/weather-app",
    technologies: [
      {
        id: 1,
        icon: node,
        name: "Node.js",
      },
      {
        id: 2,
        icon: express,
        name: "Express.js",
      },
      {
        id: 3,
        icon: html,
        name: "HTML",
      },
      {
        id: 4,
        icon: javascript,
        name: "JavaScript",
      },
      {
        id: 5,
        icon: tailwind,
        name: "Tailwind CSS",
      },
    ],
  },
  {
    title: "Todo App",
    category: "Web",
    subtitle: "Frontend based todo app",
    description:
      "This is a todo app built using core technologies like HTML, CSS and JS. It allows users to add, delete and edit tasks. This is full fledged CRUD application.",
    image: todoApp,
    link: "https://to-do-app-html-js.vercel.app",
    github: "https://github.com/rachit-bharadwaj/weather-app",
    technologies: [
      {
        id: 1,
        icon: node,
        name: "Node.js",
      },
      {
        id: 2,
        icon: express,
        name: "Express.js",
      },
      {
        id: 3,
        icon: html,
        name: "HTML",
      },
      {
        id: 4,
        icon: javascript,
        name: "JavaScript",
      },
      {
        id: 5,
        icon: tailwind,
        name: "Tailwind CSS",
      },
    ],
  },
];

export const professionalProjects: ProjectsProps[] = [
  {
    title: "NextEvent",
    category: "Mobile & Web",
    subtitle: "Venue & Event Management Platform",
    description:
      "A modern event management platform that helps organizers to manage their events and venues and connect with their customers.",
    image: nextevent,
    link: "https://nexteventapp.in",
    client: "Canaco",
    technologies: [
      {
        id: 1,
        icon: reactNative,
        name: "React Native",
      },
      {
        id: 2,
        icon: next,
        name: "Next.js",
      },
      {
        id: 3,
        icon: node,
        name: "Node.js",
      },
      {
        id: 4,
        icon: expo,
        name: "Expo",
      },
      {
        id: 5,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 6,
        icon: nativewind,
        name: "NativeWind",
      },
      {
        id: 7,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 8,
        icon: mongoDB,
        name: "MongoDB",
      },
    ],
  },
  {
    title: "Saveiy",
    category: "Mobile",
    subtitle: "Subscription Management Platform",
    description:
      "A modern subscription management platform that helps users track their subscriptions and manage their finances.",
    image: saveiy,
    client: "Canaco",
    technologies: [
      {
        id: 1,
        icon: reactNative,
        name: "React Native",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: expo,
        name: "Expo",
      },
      {
        id: 4,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 5,
        icon: nativewind,
        name: "NativeWind",
      },
      {
        id: 6,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 7,
        icon: mongoDB,
        name: "MongoDB",
      },
    ],
  },
  {
    title: "Pill Pointer",
    category: "Web & Mobile",
    subtitle: "A medicine locator & management platform",
    description:
      "PillPointer helps you find medicine availability at nearby pharmacies in real-time and never miss your dose.",
    image: pillPointer,
    link: "https://pillpointer.in",
    client: "Canaco",
    technologies: [
      {
        id: 1,
        icon: reactNative,
        name: "React Native",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: expo,
        name: "Expo",
      },
      {
        id: 4,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 5,
        icon: nativewind,
        name: "NativeWind",
      },
      {
        id: 6,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 7,
        icon: next,
        name: "Next.js",
      },
      {
        id: 8,
        icon: mongoDB,
        name: "MongoDB",
      },
    ],
  },
  {
    title: "Fintech Project",
    category: "Web",
    subtitle: "Fintech Web App",
    description:
      "A fintech web application that helps users compare loans from top banks and financial institutions, ensuring you get the best interest rates and terms.",
    image: fintech,
    client: "Canaco",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: mongoDB,
        name: "MongoDB",
      },
      {
        id: 4,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 5,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 6,
        icon: express,
        name: "Express.js",
      },
    ],
  },
  {
    title: "Ramlal Associates",
    category: "Web",
    subtitle: "Property builder website UI",
    description:
      "A frontend website for property builders for Ramlal Associates Pvt. Ltd. which showcase their projects and services.",
    image: rapl,
    client: "Infornics",
    link: "https://ramlalassociates.demo.infornics.com",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 3,
        icon: typescript,
        name: "TypeScript",
      },
    ],
  },
  {
    title: "Globally eVisas",
    category: "Web",
    subtitle: "Visa application platform",
    description:
      "Globally eVisas is a visa application platform that helps users apply for visas for India. It helps to get the Indian Evisa online for several Foreign Nationals across the planet in straightforward steps.",
    image: globallyEvisas,
    client: "Infornics",
    link: "https://globallyevisas.com",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: express,
        name: "Express.js",
      },
      {
        id: 3,
        icon: node,
        name: "Node.js",
      },
      {
        id: 4,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 5,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 6,
        icon: mongoDB,
        name: "MongoDB",
      },
    ],
  },
  {
    title: "Brekrr",
    category: "Mobile",
    subtitle: "Social networking app",
    description:
      "A modern social networking app that connects people through shared interests and experiences. Brekrr helps users build meaningful connections through innovative features and intuitive design.",
    image: brekrr,
    client: "Canaco",
    technologies: [
      {
        id: 1,
        icon: reactNative,
        name: "React Native",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: expo,
        name: "Expo",
      },
      {
        id: 4,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 5,
        icon: nativewind,
        name: "NativeWind",
      },
      {
        id: 6,
        icon: typescript,
        name: "TypeScript",
      },
    ],
  },
  {
    title: "USQ Financial",
    category: "Web",
    subtitle: "Crypto investment platform",
    description:
      "Blockchain-based investment platform making financial assets accessible to everyday investors. USQ Financial revolutionizes asset management through secure, transparent blockchain technology.",
    image: usq,
    link: "https://usqfinancial.com/",
    client: "Canaco",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 4,
        icon: mongoDB,
        name: "Mongo DB",
      },
      {
        id: 5,
        icon: express,
        name: "Express.js",
      },
      {
        id: 6,
        icon: typescript,
        name: "TypeScript",
      },
    ],
  },
  {
    title: "Bee Echoo",
    category: "Web",
    subtitle: "Influencer marketing platform",
    description:
      "Advertising and brand collaboration platform connecting influencers with businesses for authentic partnerships. Bee Echoo streamlines the influencer marketing process with powerful matching platforms and tools.",
    image: beeechoo,
    link: "https://beeechoo.com/",
    client: "Canaco",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 4,
        icon: firebase,
        name: "Firebase",
      },
      {
        id: 5,
        icon: typescript,
        name: "TypeScript",
      },
    ],
  },
  {
    title: "ScrapToCash",
    category: "Web",
    subtitle: "Waste management platform",
    description:
      "An innovative waste management platform that turns recyclable materials into monetary value. ScrapToCash connects waste collectors with recycling centers to promote sustainability and economic opportunity.",
    image: scraptocash,
    client: "Canaco",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 4,
        icon: firebase,
        name: "Firebase",
      },
      {
        id: 5,
        icon: typescript,
        name: "TypeScript",
      },
    ],
  },
  {
    title: "Sunrise Diagnostic Services",
    category: "Web",
    subtitle: "Diagnostic equipment provider",
    description:
      "Founded in 2016, Sunrise Diagnostic Services provides high-quality diagnostic equipment for healthcare professionals and laboratories. Offering advanced diagnostic tools that deliver accurate results across various medical fields with commitment to innovation and customer support.",
    image: sds,
    client: "Ziostech",
    technologies: [
      {
        id: 1,
        icon: reactJs,
        name: "React.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: mongoDB,
        name: "MongoDB",
      },
      {
        id: 4,
        icon: typescript,
        name: "TypeScript",
      },
      {
        id: 5,
        icon: express,
        name: "Express.js",
      },
    ],
  },
  {
    title: "TELE-ESSI",
    category: "Web & Mobile",
    subtitle: "Tele-School Health Led Epilepsy Smart Schools",
    description:
      "An innovative initiative led by Guru Gobind Singh Medical College and Hospital to improve health and educational outcomes for children with epilepsy.",
    image: teleEssi,
    link: "https://teleessi.netlify.app",
    client: "ZeddLabz",
    technologies: [
      {
        id: 1,
        icon: next,
        name: "Next.js",
      },
      {
        id: 2,
        icon: node,
        name: "Node.js",
      },
      {
        id: 3,
        icon: reactNative,
        name: "React Native",
      },
      {
        id: 4,
        icon: tailwind,
        name: "Tailwind CSS",
      },
      {
        id: 5,
        icon: postgres,
        name: "PostgreSQL",
      },
    ],
  },
];
