import { StaticImageData } from "next/image";

export type BlogProps = {
  id: string;
  title: string;
  coverImage: string | StaticImageData;
  category: string;
  tags: string[];
  publishDate: string;
  link: string;
};
