"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useGetCarFiltersQuery } from "@/store/services/apiSlice";

export default function HeroBanner() {
  const router = useRouter();
  const { data: filters } = useGetCarFiltersQuery(undefined);
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [price, setPrice] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (make) queryParams.set("make", make);
    if (model) queryParams.set("model", model);
    if (year) queryParams.set("year", year);
    if (price) {
      const [min, max] = price.split("-");
      if (min) queryParams.set("minPrice", min);
      if (max) queryParams.set("maxPrice", max);
    }
    router.push(`/auctions?${queryParams.toString()}`);
  };

  return (
    <div className="relative w-full h-[540px] md:h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/27.png"
          alt="Hero Dark Car"
          fill
          className="object-cover object-center brightness-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-1"></div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-[1240px] px-6 md:px-12 flex flex-col justify-between h-full pt-16 pb-12">
        <div className="max-w-[550px] text-white">
          <div className="inline-block bg-[#C5D8F9]/90 text-[#2E3D83] font-bold text-xs uppercase px-4 py-1.5 rounded-sm tracking-wider mb-4 shadow">
            WELCOME TO REALTIME CAR AUCTIONS
          </div>
          <h1 className="font-['Lato'] font-bold text-[44px] md:text-[60px] leading-[1.1] mb-4">
            Find & Bid Your <br />
            Dream Car
          </h1>
          <p className="font-['Lato'] text-[#D1D5DB] text-sm md:text-base leading-relaxed max-w-[460px]">
            Discover luxury, sports, and daily vehicles available for live bidding. Secure your next car with real-time bidding updates.
          </p>
        </div>

        {/* Dynamic Search Bar */}
        <form
          onSubmit={handleSearch}
          className="w-full bg-white rounded-lg p-3 md:p-4 shadow-2xl border border-gray-100 flex flex-col md:flex-row items-center gap-3 mt-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 flex-1 w-full">
            {/* Make */}
            <div className="flex flex-col">
              <label className="text-[11px] font-semibold text-gray-500 mb-1 px-1">Make</label>
              <select
                value={make}
                onChange={(e) => setMake(e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-800 bg-gray-50 focus:outline-none focus:border-[#2E3D83]"
              >
                <option value="">All Makes</option>
                {filters?.makes?.map((m: string) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            {/* Model */}
            <div className="flex flex-col">
              <label className="text-[11px] font-semibold text-gray-500 mb-1 px-1">Model</label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-800 bg-gray-50 focus:outline-none focus:border-[#2E3D83]"
              >
                <option value="">All Models</option>
                {filters?.models?.map((mod: string) => (
                  <option key={mod} value={mod}>{mod}</option>
                ))}
              </select>
            </div>

            {/* Year */}
            <div className="flex flex-col">
              <label className="text-[11px] font-semibold text-gray-500 mb-1 px-1">Year</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-800 bg-gray-50 focus:outline-none focus:border-[#2E3D83]"
              >
                <option value="">All Years</option>
                {filters?.years?.map((y: number) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div className="flex flex-col">
              <label className="text-[11px] font-semibold text-gray-500 mb-1 px-1">Price Range</label>
              <select
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-800 bg-gray-50 focus:outline-none focus:border-[#2E3D83]"
              >
                <option value="">Any Price</option>
                <option value="0-30000">Under $30,000</option>
                <option value="30000-80000">$30,000 - $80,000</option>
                <option value="80000-150000">$80,000 - $150,000</option>
                <option value="150000-1000000">$150,000+</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto bg-[#2E3D83] hover:bg-[#233069] text-white px-8 py-3.5 rounded-md font-semibold text-sm transition-all flex items-center justify-center space-x-2 shrink-0 shadow-md uppercase tracking-wider"
          >
            <span>Search Cars</span>
          </button>
        </form>
      </div>
    </div>
  );
}
