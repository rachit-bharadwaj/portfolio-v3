"use client";

import { useState, useEffect } from "react";
// next
import Image from "next/image";
import Link from "next/link";

import { AnimatedTooltip } from "@/components/ui";

import { ProjectsProps } from "@/types/portfolio";

// icons
import { HiExternalLink } from "react-icons/hi";
import { IoLogoGithub, IoClose } from "react-icons/io5";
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
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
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
            onClick={() => setIsOpen(true)}
            className="h-48 w-fit rounded-xl object-cover cursor-pointer hover:opacity-90 hover:scale-[1.02] transition-all duration-200"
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

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/85 backdrop-blur-md transition-all animate-fadeIn"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative h-[92vh] max-w-[95vw] w-fit flex flex-col items-center justify-between bg-[#18181b] border border-gray-800 p-3 sm:p-4 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 z-20 p-2 text-gray-300 hover:text-white bg-black/60 hover:bg-black/90 rounded-full transition-colors border border-gray-700"
              aria-label="Close max view"
            >
              <IoClose className="text-2xl" />
            </button>

            <div className="w-full flex-1 flex flex-col items-center gap-2 overflow-hidden min-h-0">
              <h3 className="text-base sm:text-lg font-semibold text-gray-200 shrink-0 px-8">
                {title}
              </h3>
              <div className="relative w-fit h-full flex-1 flex justify-center items-center overflow-hidden rounded-xl min-h-0">
                <Image
                  src={image}
                  alt={title}
                  width={1920}
                  height={1080}
                  className="h-full w-auto max-w-full object-contain rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

