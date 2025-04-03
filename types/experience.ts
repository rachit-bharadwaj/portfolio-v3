import { StaticImageData } from "next/image";

export type ExperienceProps = {
  title: string;
  company: string;
  location?: string;
  duration?: string;
  description: string;
  technologies?: Technology[];
  logo?: string | StaticImageData;
  link?: string;
};

export type Technology = {
  id: number;
  name: string;
  icon: string;
};
