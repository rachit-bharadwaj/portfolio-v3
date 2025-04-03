"use client";

import { useExperienceContext } from "@/contexts/ExperienceContext";
import { CiSearch } from "react-icons/ci";

export default function SearchExperience() {
  const { searchQuery, setSearchQuery } = useExperienceContext();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-xl relative bg-dark-100 shadow-md rounded-xl">
        <input
          type="text"
          placeholder="Search experiences by title, company, or technology..."
          value={searchQuery}
          onChange={handleSearch}
          className="w-full py-3 px-4 pl-12 bg-transparent text-gray-300 text-sm focus:outline-none"
        />
        <CiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
      </div>
    </div>
  );
}
