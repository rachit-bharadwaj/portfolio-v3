import { blogImages } from "@/public/images";
import { BlogProps } from "@/types/blog";

const { cloudComputing, devOps, asyncflowAndEventloop, csrVsSsr } = blogImages;

export const blogPosts: BlogProps[] = [
  {
    id: "1",
    title: "An Overview of Cloud Computing Services: IaaS, PaaS, and SaaS",
    coverImage: cloudComputing,
    category: "Cloud Computing",
    tags: ["iaas", "paas", "saas", "cloudComputing"],
    publishDate: "March 7, 2024",
    link: "https://www.linkedin.com/pulse/overview-cloud-computing-services-iaas-paas-saas-rachit-bharadwaj-6ekmc",
  },
  {
    id: "2",
    title: "Embracing DevOps: Making Software Delivery Smoother!",
    coverImage: devOps,
    category: "DevOps",
    tags: ["devops", "cicd"],
    publishDate: "August 1, 2023",
    link: "https://www.linkedin.com/pulse/devops-rachit-bharadwaj",
  },
  {
    id: "3",
    title: "Asynchronous Flow Control & Event Loop in Node JS",
    coverImage: asyncflowAndEventloop,
    category: "Node JS",
    tags: ["nodejs", "asynchronous", "eventLoop"],
    publishDate: "September 10, 2023",
    link: "https://www.linkedin.com/pulse/asynchronous-flow-control-event-loop-node-js-rachit-bharadwaj",
  },
  {
    id: "4",
    title: "Long running battle of CSR vs SSR",
    coverImage: csrVsSsr,
    category: "ReactJS",
    tags: ["react", "csr", "ssr", "nextjs"],
    publishDate: "August 22, 2024",
    link: "https://www.linkedin.com/pulse/long-running-battle-csr-vs-ssr-rachit-bharadwaj-ukb2c",
  },
];
