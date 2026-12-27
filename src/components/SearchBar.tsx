"use client";

import { useState } from "react";

export default function SearchBar({
  onSearch,
}: {
  onSearch: (term: string) => void;
}) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "1rem" }}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search building or facility..."
        style={{
          padding: "0.5rem",
          fontSize: "1rem",
          width: "300px",
        }}
      />

      <button
        type="submit"
        style={{ padding: "0.5rem", marginLeft: "0.5rem" }}
      >
        Go
      </button>
    </form>
  );
}