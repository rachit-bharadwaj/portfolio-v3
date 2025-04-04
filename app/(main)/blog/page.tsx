"use client";

import { SearchBlog, CategoryFilter, BlogList } from "@/components/blog";
import { SectionTitle } from "@/partials";
import { BlogProvider } from "@/contexts/BlogContext";

export default function BlogPage() {
  return (
    <BlogProvider>
      <div className="page">
        <div className="space-y-6 mb-10">
          <SectionTitle title="Blog" />
          <p className="text-gray-400 max-w-2xl">
            Explore my thoughts, tutorials, and insights on web development, programming best practices, 
            and the latest technologies I'm working with.
          </p>
          
          <div className="space-y-4">
            <SearchBlog />
            <CategoryFilter />
          </div>
        </div>
        
        <BlogList />
      </div>
    </BlogProvider>
  );
} 