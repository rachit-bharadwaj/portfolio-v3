"use client";

import { useBlogContext } from "@/contexts/BlogContext";
import BlogCard from "@/partials/BlogCard";

export default function BlogList() {
  const { filteredBlogPosts } = useBlogContext();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredBlogPosts.map(post => (
        <BlogCard key={post.id} {...post} />
      ))}
      
      {filteredBlogPosts.length === 0 && (
        <div className="col-span-full text-center py-10">
          <p className="text-gray-400">No blog posts found matching your search.</p>
        </div>
      )}
    </div>
  );
} 