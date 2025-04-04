"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { BlogProps } from "@/types/blog";
import { blogPosts } from "@/constants/blog";

type BlogContextType = {
  filteredBlogPosts: BlogProps[];
  searchQuery: string;
  selectedCategory: string | null;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
};

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export function BlogProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filteredBlogPosts, setFilteredBlogPosts] = useState(blogPosts);

  // Update filtered blogs when search query or category changes
  const handleSearchQueryChange = (query: string) => {
    setSearchQuery(query);
    filterBlogPosts(query, selectedCategory);
  };

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
    filterBlogPosts(searchQuery, category);
  };

  const filterBlogPosts = (query: string, category: string | null) => {
    if (!query.trim() && !category) {
      setFilteredBlogPosts(blogPosts);
      return;
    }

    const lowercaseQuery = query.toLowerCase().trim();
    
    const filtered = blogPosts.filter((post) => {
      // Filter by category if selected
      if (category && post.category !== category) {
        return false;
      }
      
      // If no search query, just filter by category
      if (!lowercaseQuery) {
        return true;
      }
      
      // Search by title, summary, tags, and category
      const titleMatch = post.title.toLowerCase().includes(lowercaseQuery);
      const summaryMatch = post.summary.toLowerCase().includes(lowercaseQuery);
      const tagsMatch = post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery));
      const categoryMatch = post.category.toLowerCase().includes(lowercaseQuery);
      
      return titleMatch || summaryMatch || tagsMatch || categoryMatch;
    });
    
    setFilteredBlogPosts(filtered);
  };

  return (
    <BlogContext.Provider 
      value={{ 
        filteredBlogPosts,
        searchQuery,
        selectedCategory,
        setSearchQuery: handleSearchQueryChange,
        setSelectedCategory: handleCategoryChange
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlogContext() {
  const context = useContext(BlogContext);
  
  if (context === undefined) {
    throw new Error("useBlogContext must be used within a BlogProvider");
  }
  
  return context;
} 