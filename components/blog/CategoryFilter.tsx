"use client";

import { useBlogContext } from "@/contexts/BlogContext";
import { blogPosts } from "@/constants/blog";

export default function CategoryFilter() {
  const { selectedCategory, setSelectedCategory } = useBlogContext();
  
  // Get unique categories
  const categories = Array.from(new Set(blogPosts.map(post => post.category)));

  return (
    <div className="flex flex-wrap gap-3 py-2">
      <button
        onClick={() => setSelectedCategory(null)}
        className={`px-4 py-2 rounded-xl text-sm transition-all ${
          selectedCategory === null 
            ? 'bg-purplish text-white font-medium shadow-md shadow-purplish/20' 
            : 'bg-dark-100 text-gray-300 hover:bg-gray-700/50'
        }`}
      >
        All Posts
      </button>
      
      {categories.map(category => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-4 py-2 rounded-xl text-sm transition-all ${
            selectedCategory === category 
              ? 'bg-purplish text-white font-medium shadow-md shadow-purplish/20' 
              : 'bg-dark-100 text-gray-300 hover:bg-gray-700/50'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
} 