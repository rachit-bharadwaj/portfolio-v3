"use client";

import { useBlogContext } from "@/contexts/BlogContext";
import BlogCard from "@/partials/BlogCard";
import { CiCircleInfo } from "react-icons/ci";

export default function BlogList() {
  const { filteredBlogPosts, searchQuery, selectedCategory } = useBlogContext();

  return (
    <div>
      {filteredBlogPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogPosts.map(post => (
            <BlogCard key={post.id} {...post} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <CiCircleInfo className="text-4xl text-gray-500 mb-3" />
          <p className="text-gray-400 mb-1">No blog posts found</p>
          <p className="text-gray-500 text-sm max-w-md">
            {searchQuery && selectedCategory 
              ? `No posts found matching "${searchQuery}" in category "${selectedCategory}"`
              : searchQuery
                ? `No posts found matching "${searchQuery}"`
                : selectedCategory
                  ? `No posts found in category "${selectedCategory}"`
                  : "No blog posts available"
            }
          </p>
        </div>
      )}
    </div>
  );
} 