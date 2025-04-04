"use client";

import { BlogList, CategoryFilter, SearchBlog } from "@/components/blog";
import { BlogProvider } from "@/contexts/BlogContext";

export default function BlogPage() {
  return (
    <BlogProvider>
      <div className="page">
        <div className="space-y-5">
          <SearchBlog />
          <CategoryFilter />
        </div>

        <BlogList />
      </div>
    </BlogProvider>
  );
}
