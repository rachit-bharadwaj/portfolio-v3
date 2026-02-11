"use client";

import { useDSAContext } from "@/contexts/DSAContext";
import { Search } from "lucide-react";

export default function SearchDSA() {
  const { searchQuery, setSearchQuery } = useDSAContext();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="w-full flex justify-center mb-8">
      <div className="w-full max-w-2xl relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-purplish/20 via-purplish/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative bg-gradient-to-br from-dark-100/90 to-dark-100/50 backdrop-blur-sm border border-gray-700/50 shadow-xl rounded-2xl overflow-hidden">
          <div className="flex items-center px-5 py-4">
            <Search className="w-5 h-5 text-purplish/60 mr-3 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search problems by title, tags, or category..."
              value={searchQuery}
              onChange={handleSearch}
              className="w-full bg-transparent text-gray-200 placeholder:text-gray-500 text-sm focus:outline-none focus:text-white transition-colors"
            />
            {searchQuery && (
              <div className="ml-3 px-2 py-1 bg-purplish/20 text-purplish text-xs rounded-lg border border-purplish/30">
                {searchQuery.length}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
