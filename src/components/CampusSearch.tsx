"use client";

import SearchBar from "@/components/SearchBar";

export default function CampusSearch() {
  const handleSearch = (term: string) => {
    console.log("Search term entered:", term);

    // todo: implement search functionality
    // Highlight marker, move map, etc.
  };

  return <SearchBar onSearch={handleSearch} />;
}
