"use client";

import React, { useState } from "react";
import { useGetCarFiltersQuery } from "@/store/services/apiSlice";

interface FilterSidebarProps {
  onFilterChange: (filters: {
    make?: string;
    model?: string;
    category?: string;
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
  const [maxPrice, setMaxPrice] = useState<number>(300000);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterChange({
      make: make || undefined,
      model: model || undefined,
      category: category || undefined,
      maxPrice: maxPrice < 300000 ? maxPrice : undefined,
    });
  };

  const handleReset = () => {
    setMake("");
    setModel("");
    setCategory("");
    setMaxPrice(300000);
    onFilterChange({});
  };

  return (
    <aside className="w-full lg:w-[280px] bg-[#2E3D83] text-white p-5 rounded-xl shadow-lg shrink-0">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/20">
        <h2 className="font-['Lato'] font-bold text-[20px]">Filter By</h2>
        <button
          onClick={handleReset}
          className="text-xs text-amber-300 hover:underline font-semibold"
        >
          Reset All
        </button>
      </div>

      <form onSubmit={handleApply} className="space-y-4 text-sm">
        {/* Make */}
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

        {/* Category */}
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

        {/* Price Slider */}
        <div className="pt-2">
          <div className="flex justify-between text-xs text-gray-200 mb-1 font-semibold">
            <span>Max Price Filter:</span>
            <span className="text-amber-400 font-bold">${maxPrice.toLocaleString()}</span>
          </div>

          <input
            type="range"
            min="10000"
            max="300000"
            step="5000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer h-2 bg-gray-600 rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-gray-400 mt-1">
            <span>$10,000</span>
            <span>$300,000+</span>
          </div>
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
