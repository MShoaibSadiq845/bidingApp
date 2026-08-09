"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGetCarsQuery } from "@/store/services/apiSlice";

const defaultCategories = ["all", "sedan", "sports", "hatchback", "convertible", "suv", "coupe"];

export default function BodyTypeTabs() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const { data: cars, isLoading } = useGetCarsQuery({
    category: activeTab === "all" ? undefined : activeTab,
  });

  return (
    <section className="w-full bg-white py-16 px-4 md:px-[118px]">
      <div className="flex flex-col items-center justify-center text-center mb-10">
        <h2 className="font-['Lato'] font-bold text-[36px] md:text-[42px] text-[#2E3D83] tracking-wide mb-3">
          Explore By Car Body Type
        </h2>
        <div className="relative flex items-center justify-center w-full max-w-[200px]">
          <div className="h-[1px] bg-[#2E3D83]/20 flex-1"></div>
          <div className="w-3 h-3 bg-[#2E3D83] rotate-45 mx-3"></div>
          <div className="h-[1px] bg-[#2E3D83]/20 flex-1"></div>
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
        {defaultCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-5 py-2.5 rounded-full font-bold text-sm capitalize transition-all ${
              activeTab === cat
                ? "bg-[#2E3D83] text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Loading state */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-gray-100 animate-pulse h-64 rounded-xl"></div>
          ))}
        </div>
      )}

      {/* Cars Grid */}
      {!isLoading && cars && cars.length === 0 && (
        <div className="text-center py-10 text-gray-500">
          No cars found for category "{activeTab}".
        </div>
      )}

      {!isLoading && cars && cars.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car: any) => (
            <div
              key={car._id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group flex flex-col justify-between"
            >
              <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <Image
                  src={car.photos?.[0] || "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800"}
                  alt={car.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-[#2E3D83] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  {car.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 line-clamp-1 mb-1">{car.title}</h3>
                  <p className="text-xs text-gray-500 font-medium">
                    {car.year} • {car.make} {car.model}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-gray-500 block">Current Bid</span>
                    <span className="text-lg font-extrabold text-[#2E3D83]">
                      ${car.currentBid?.toLocaleString() || car.startingPrice?.toLocaleString()}
                    </span>
                  </div>
                  <Link
                    href={`/auctions/${car._id}`}
                    className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold px-4 py-2 rounded-lg text-xs transition-colors"
                  >
                    View & Bid
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
