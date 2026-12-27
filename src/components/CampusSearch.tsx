"use client";

import SearchBar from "@/components/SearchBar";

export default function CampusSearch() {
  const handleSearch = (term: string) => {
    const searchTerm = term.trim().toLocaleLowerCase();

    if (!searchTerm) return;

    console.log("Search term entered:", term);

    // todo:
    // - connect search functionality to MapContext
    // - highlight matching building or facility
    // - fly to the selected marker

    // Simple matching for demo purposes
    if (searchTerm.includes("main entrance")) {
      // todo: get access to the map ref somehow (via context or prop) and wire throufh MapContext
      console.log("→ flying to Main Entrance");
    }
  };

  // todo: add the marker
  return <SearchBar onSearch={handleSearch} />;
}
