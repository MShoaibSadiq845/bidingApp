"use client";

import React from "react";
import Link from "next/link";

const brandLogos = [
  { name: "Porsche", logo: "🏎️", query: "Porsche" },
  { name: "BMW", logo: "🚗", query: "BMW" },
  { name: "Mercedes", logo: "🚘", query: "Mercedes-Benz" },
  { name: "Audi", logo: "🚙", query: "Audi" },
  { name: "Volkswagen", logo: "🚙", query: "Volkswagen" },
  { name: "Chevrolet", logo: "🛻", query: "Chevrolet" },
];

export default function CategoriesGrid() {
  return (
    <section className="w-full bg-gray-50 py-12 px-4 md:px-[118px] border-y border-gray-200">
      <div className="flex flex-col items-center justify-center text-center mb-8">
        <h3 className="font-bold text-2xl text-[#2E3D83]">Browse By Top Brands</h3>
        <p className="text-sm text-gray-500 mt-1">Explore auctions filtered by luxury automotive manufacturers</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {brandLogos.map((brand) => (
          <Link
            key={brand.name}
            href={`/auctions?make=${encodeURIComponent(brand.query)}`}
            className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col items-center justify-center gap-2 hover:border-[#2E3D83] hover:shadow-md transition-all group"
          >
            <span className="text-4xl group-hover:scale-110 transition-transform">{brand.logo}</span>
            <span className="font-bold text-sm text-gray-800 group-hover:text-[#2E3D83]">{brand.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
