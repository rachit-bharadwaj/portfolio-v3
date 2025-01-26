import { StaticImageData } from "next/image";
import { SkillIcon } from "./about";

export type ProjectsProps = {
  title: string;
  subtitle: string;
  category: string;
  client?: string;
  description: string;
  image: string | StaticImageData;
  link?: string;
  github?: string;
  technologies: Technology[];
};

export type Technology = {
  id: number;
  name: string;
  icon: string;
};
