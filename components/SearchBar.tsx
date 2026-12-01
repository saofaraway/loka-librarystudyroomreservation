"use client";

import { useState } from "react";

interface SearchBarProps {
  onSearchChange: (query: string) => void;
}

export default function SearchBar({
  onSearchChange,
}: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const inputValue = e.target.value;

    // Tetap tampilkan input asli pengguna
    setSearchTerm(inputValue);

    // Normalisasi hanya untuk proses pencarian
    const normalizedQuery = inputValue
      .trim()
      .toLowerCase();

    onSearchChange(normalizedQuery);
  };

  return (
    <>
      <label htmlFor="room-search" className="sr-only">
        Search study rooms
      </label>

      <input
        id="room-search"
        type="text"
        value={searchTerm}
        onChange={handleInputChange}
        placeholder="Search study rooms by name, type or atmosphere"
        aria-label="Search study rooms by name, type or atmosphere"
        className="w-full rounded-full border border-[#ded8cd] bg-[#fffdf8] py-3 pl-10 pr-4 text-sm text-[#454a46] outline-none transition focus:border-[#46715e] focus:ring-2 focus:ring-[#d9e6df]"
      />
    </>
  );
}