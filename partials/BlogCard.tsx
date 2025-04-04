"use client";

import { BlogProps } from "@/types/blog";
import Image from "next/image";
import Link from "next/link";

export default function BlogCard({
  title,
  coverImage,
  category,
  tags,
  publishDate,
  link,
}: BlogProps) {
  return (
    <div className="card-container overflow-hidden w-full">
      <div className="flex flex-col">
        {/* category info */}
        <p className="w-fit mb-3 badge">{category}</p>

        {/* Title */}
        <Link href={link}>
          <h2 className="text-xl font-bold mb-2 hover:text-purplish transition-colors">
            {title}
          </h2>
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag) => (
            <span key={tag} className="text-xs text-gray-400">
              #{tag}
            </span>
          ))}
        </div>

        {/* Date and read time */}
        <p className="text-xs text-gray-500 mb-4">{publishDate}</p>
      </div>

      {/* Cover image */}
      <Link
        className="relative h-48 w-full mb-4 rounded-xl overflow-hidden"
        href={link}
      >
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover transition-transform hover:scale-105"
        />
      </Link>
    </div>
  );
}
