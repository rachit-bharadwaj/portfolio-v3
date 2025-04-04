"use client";

import { useBlogContext } from "@/contexts/BlogContext";
import { blogPosts } from "@/constants/blog";

export default function CategoryFilter() {
  const { selectedCategory, setSelectedCategory } = useBlogContext();
  
  // Get unique categories
  const categories = Array.from(new Set(blogPosts.map(post => post.category)));

  return (
    <div className="flex flex-wrap gap-2 my-4">
      <button
        onClick={() => setSelectedCategory(null)}
        className={`px-4 py-2 rounded-xl text-sm transition-colors ${
          selectedCategory === null 
            ? 'bg-purplish text-white' 
            : 'bg-dark-100 text-gray-300 hover:bg-gray-700'
        }`}
      >
        All
      </button>
      
      {categories.map(category => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-4 py-2 rounded-xl text-sm transition-colors ${
            selectedCategory === category 
              ? 'bg-purplish text-white' 
              : 'bg-dark-100 text-gray-300 hover:bg-gray-700'
          }`}
        >
          #{category}
        </button>
      ))}
    </div>
  );
} 