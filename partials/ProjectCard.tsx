// next
import Image from "next/image";
import Link from "next/link";

import { AnimatedTooltip } from "@/components/ui";

import { ProjectsProps } from "@/types/portfolio";

// icons
import { HiExternalLink } from "react-icons/hi";
import { IoLogoGithub } from "react-icons/io5";
import { CgOrganisation } from "react-icons/cg";

export default function ProjectCard({
  category,
  description,
  image,
  link,
  subtitle,
  technologies,
  title,
  client,
  github,
}: ProjectsProps) {
  return (
    <div className="gap-3 card-container justify-between w-full lg:w-auto md:max-w-[25rem]">
      <div>
        <div className="flex justify-between gap-5">
          <p className="text-xl font-bold">{title}</p>
          <p className="badge">{category}</p>
        </div>

        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>

      <p className="text-sm text-gray-300">{description}</p>

      <div className="flex justify-center">
        <Image
          src={image}
          alt={title}
          width={500}
          height={500}
          className="h-48 w-fit rounded-xl object-cover"
        />
      </div>

      <div className="flex flex-row items-center">
        <AnimatedTooltip items={technologies} />
      </div>

      <div className="flex justify-between items-center gap-3 md:gap-5 flex-col md:flex-row">
        {github && (
          <Link
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary py-3 md:py-2 px-5 rounded-xl flex items-center gap-2 text-sm w-full md:w-auto justify-center md:justify-normal"
          >
            <IoLogoGithub className="text-xl" />
            <p>Star the project</p>
          </Link>
        )}
        {client && (
          <div className="bg-primary py-3 md:py-2 px-5 rounded-xl flex items-center gap-2 text-sm w-full md:w-auto justify-center md:justify-normal">
            <CgOrganisation className="text-xl" />
            <p>{client}</p>
          </div>
        )}
        {link && (
          <Link
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary py-3 md:py-2 px-5 rounded-xl flex items-center gap-2 text-sm w-full md:w-auto justify-center md:justify-normal"
          >
            <p>Live</p>
            <HiExternalLink className="text-xl" />
          </Link>
        )}
      </div>
    </div>
  );
}
