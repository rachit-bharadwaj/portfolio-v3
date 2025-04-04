"use client";

import { BlogProps } from "@/types/blog";
import Image from "next/image";
import Link from "next/link";
import { FaRegComment, FaRegBookmark, FaExternalLinkAlt } from "react-icons/fa";
import { AiOutlineHeart } from "react-icons/ai";

export default function BlogCard({
  title,
  coverImage,
  category,
  tags,
  publishDate,
  link,
}: BlogProps) {
  return (
    <div className="card-container overflow-hidden w-full transition-transform hover:translate-y-[-5px]">
      <div className="flex flex-col h-full">
        {/* Top section with category */}
        <div className="flex justify-between items-center mb-3">
          <p className="badge">{category}</p>
          <p className="text-xs text-gray-500">{publishDate}</p>
        </div>

        {/* Title */}
        <Link href={link} target="_blank" rel="noopener noreferrer">
          <h2 className="text-xl font-bold mb-3 hover:text-purplish transition-colors line-clamp-2">
            {title}
          </h2>
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span key={tag} className="text-xs text-gray-400">
              #{tag}
            </span>
          ))}
        </div>

        {/* Cover image */}
        <Link
          className="relative h-48 w-full mb-4 rounded-xl overflow-hidden"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={coverImage}
            alt={title}
            fill
            className="object-cover transition-transform hover:scale-105"
          />
        </Link>

        {/* Interaction buttons */}
        <div className="flex justify-between items-center mt-auto pt-2 border-t border-gray-700/30">
          <div className="flex items-center gap-5">
            <button className="flex items-center gap-1 text-gray-400 hover:text-purplish transition-colors">
              <AiOutlineHeart className="text-lg" />
              <span className="text-sm">0</span>
            </button>
            <button className="flex items-center gap-1 text-gray-400 hover:text-purplish transition-colors">
              <FaRegComment className="text-lg" />
              <span className="text-sm">0</span>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 text-gray-400 hover:text-purplish transition-colors">
              <FaRegBookmark className="text-lg" />
            </button>
            <Link 
              href={link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-gray-400 hover:text-purplish transition-colors"
            >
              <FaExternalLinkAlt className="text-lg" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
