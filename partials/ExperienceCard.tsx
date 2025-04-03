"use client";

import Link from "next/link";
import { AnimatedTooltip } from "@/components/ui";
import { ExperienceProps } from "@/types/experience";
import { HiExternalLink } from "react-icons/hi";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlineAccessTime } from "react-icons/md";

export default function ExperienceCard({
  title,
  company,
  location,
  duration,
  description,
  technologies,
  link,
}: ExperienceProps) {
  return (
    <div className="gap-3 card-container justify-between w-full lg:w-auto md:max-w-[30rem]">
      <div>
        <div className="flex justify-between items-start gap-5">
          <div>
            <p className="text-xl font-bold">{title}</p>
            <p className="text-sm text-gray-500">{company}</p>
          </div>
          <div className="flex flex-col items-end">
            {location && (
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <CiLocationOn className="text-gray-400" />
                <p>{location}</p>
              </div>
            )}
            {duration && (
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <MdOutlineAccessTime className="text-gray-400" />
                <p>{duration}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-300">{description}</p>

      {technologies && technologies.length > 0 && (
        <div className="flex flex-row items-center">
          <AnimatedTooltip items={technologies} />
        </div>
      )}

      {link && (
        <div className="flex justify-end">
          <Link
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary py-2 px-5 rounded-xl flex items-center gap-2 text-sm w-auto"
          >
            <p>View</p>
            <HiExternalLink className="text-xl" />
          </Link>
        </div>
      )}
    </div>
  );
}
