"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import AuctionCard from "@/components/auctions/AuctionCard";
import FilterSidebar from "@/components/auctions/FilterSidebar";
import { useGetCarsQuery } from "@/store/services/apiSlice";

export default function AuctionsPage() {
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<{
    make?: string;
    model?: string;
    category?: string;
    maxPrice?: number;
    search?: string;
  }>({
    make: searchParams.get("make") || undefined,
    model: searchParams.get("model") || undefined,
    category: searchParams.get("category") || undefined,
    minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
    maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
  } as any);

  const { data: cars, isLoading, isError } = useGetCarsQuery(filters);

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
  };

  return (
    <div className="w-full max-w-[1280px] mx-auto py-10 px-4 md:px-8 min-h-screen">
      {/* Top Results Header */}
      <div className="w-full bg-[#2E3D83] text-white px-5 py-4 rounded-t-xl flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 shadow">
        <span className="text-sm font-medium">
          Showing {cars ? cars.length : 0} Live Auction Results
        </span>
      </div>

      {/* Content Layout: Left Cards List + Right Sidebar */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Column: Car Cards List */}
        <div className="flex-1 w-full space-y-4">
          {isLoading && (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-gray-100 animate-pulse h-40 rounded-xl"></div>
              ))}
            </div>
          )}

          {isError && (
            <div className="text-center py-10 text-red-500 font-semibold">
              Error fetching auctions from server.
            </div>
          )}

          {!isLoading && (!cars || cars.length === 0) && (
            <div className="text-center py-16 bg-white border border-gray-200 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold text-gray-700">No cars found matching filters</h3>
              <p className="text-sm text-gray-500 mt-2">Try adjusting or clearing your filter criteria in the sidebar.</p>
            </div>
          )}

          {!isLoading && cars && cars.length > 0 && (
            <div className="space-y-4">
              {cars.map((car: any) => (
                <AuctionCard key={car._id} car={car} />
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Filter Sidebar */}
        <FilterSidebar
          onFilterChange={handleFilterChange}
          initialMake={filters.make}
          initialModel={filters.model}
          initialCategory={filters.category}
        />
      </div>
    </div>
  );
}
