"use client";

import React, { useState } from "react";
import { useGetCarFiltersQuery } from "@/store/services/apiSlice";

interface FilterSidebarProps {
  onFilterChange: (filters: {
    make?: string;
    model?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
  }) => void;
  initialMake?: string;
  initialModel?: string;
  initialCategory?: string;
}

export default function FilterSidebar({
  onFilterChange,
  initialMake = "",
  initialModel = "",
  initialCategory = "",
}: FilterSidebarProps) {
  const { data: filterOptions } = useGetCarFiltersQuery(undefined);

  const [make, setMake] = useState(initialMake);
  const [model, setModel] = useState(initialModel);
  const [category, setCategory] = useState(initialCategory);
  const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);

  // Helper to apply preset price ranges (e.g., "$150,000+")
  const handlePricePreset = (min?: number, max?: number) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterChange({
      make: make || undefined,
      model: model || undefined,
      category: category || undefined,
      minPrice: minPrice,
      maxPrice: maxPrice,
    });
  };

  const handleReset = () => {
    setMake("");
    setModel("");
    setCategory("");
    setMinPrice(undefined);
    setMaxPrice(undefined);
    onFilterChange({});
  };

  return (
    <aside className="w-full lg:w-[280px] bg-[#2E3D83] text-white p-5 rounded-xl shadow-lg shrink-0">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/20">
        <h2 className="font-['Lato'] font-bold text-[20px]">Filter By</h2>
        <button
          type="button"
          onClick={handleReset}
          className="text-xs text-amber-300 hover:underline font-semibold"
        >
          Reset All
        </button>
      </div>

      <form onSubmit={handleApply} className="space-y-4 text-sm">
        {/* Make / Brand */}
        <div>
          <label className="block text-xs font-medium mb-1 text-gray-200">Make / Brand</label>
          <select
            value={make}
            onChange={(e) => setMake(e.target.value)}
            className="w-full bg-[#3D4C94] border border-white/20 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400"
          >
            <option value="">All Makes</option>
            {filterOptions?.makes?.map((m: string) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Model */}
        <div>
          <label className="block text-xs font-medium mb-1 text-gray-200">Model</label>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full bg-[#3D4C94] border border-white/20 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400"
          >
            <option value="">All Models</option>
            {filterOptions?.models?.map((mod: string) => (
              <option key={mod} value={mod}>{mod}</option>
            ))}
          </select>
        </div>

        {/* Category / Body Type */}
        <div>
          <label className="block text-xs font-medium mb-1 text-gray-200">Body Type</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-[#3D4C94] border border-white/20 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 capitalize"
          >
            <option value="">All Categories</option>
            {filterOptions?.categories?.map((cat: string) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Price Range Selector (Dropdown / Quick Presets matching your UI) */}
        <div>
          <label className="block text-xs font-medium mb-1 text-gray-200">Price Range</label>
          <select
            onChange={(e) => {
              const val = e.target.value;
              if (val === "any") handlePricePreset(undefined, undefined);
              else if (val === "under30k") handlePricePreset(undefined, 30000);
              else if (val === "30k-80k") handlePricePreset(30000, 80000);
              else if (val === "80k-150k") handlePricePreset(80000, 150000);
              else if (val === "150k+") handlePricePreset(150000, undefined); // This sets minPrice to 150000 and clears maxPrice!
            }}
            value={
              minPrice === undefined && maxPrice === undefined ? "any" :
                minPrice === undefined && maxPrice === 30000 ? "under30k" :
                  minPrice === 30000 && maxPrice === 80000 ? "30k-80k" :
                    minPrice === 80000 && maxPrice === 150000 ? "80k-150k" :
                      minPrice === 150000 && maxPrice === undefined ? "150k+" : "any"
            }
            className="w-full bg-[#3D4C94] border border-white/20 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400"
          >
            <option value="any">Any Price</option>
            <option value="under30k">Under $30,000</option>
            <option value="30k-80k">$30,000 - $80,000</option>
            <option value="80k-150k">$80,000 - $150,000</option>
            <option value="150k+">$150,000+</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-amber-400 hover:bg-amber-500 text-[#2E3D83] font-bold py-3 rounded-lg text-sm transition-colors shadow mt-4 uppercase tracking-wider"
        >
          Apply Filters
        </button>
      </form>
    </aside>
  );
}