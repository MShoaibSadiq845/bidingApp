"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useGetMyCarsQuery } from "@/store/services/apiSlice";
import { PlusCircle } from "lucide-react";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

function MyCarsLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full py-12 space-y-2">
      <LoadingSpinner size="lg" />
      <span className="text-xs font-semibold text-gray-500 animate-pulse">Loading Uploaded Cars...</span>
    </div>
  );
}

export default function MyCarsTab() {
  const { data: myCars, isLoading } = useGetMyCarsQuery(undefined);

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <div>
          <h2 className="font-['Lato'] font-bold text-[22px] text-[#2E3D83]">My Uploaded Cars</h2>
          <div className="w-[40px] h-[3px] bg-[#2E3D83] rounded mt-1"></div>
        </div>
        <Link
          href="/sell"
          className="bg-[#2E3D83] hover:bg-[#202c61] text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors"
        >
          <PlusCircle className="w-4 h-4" /> Upload New Car
        </Link>
      </div>

      {isLoading && <MyCarsLoading />}

      {!isLoading && (!myCars || myCars.length === 0) && (
        <div className="text-center py-12 bg-gray-50 border border-gray-200 rounded-xl">
          <p className="text-gray-600 text-sm">You haven't listed any cars for auction yet.</p>
          <Link href="/sell" className="inline-block mt-3 text-[#2E3D83] font-bold text-sm underline">
            List your first car now →
          </Link>
        </div>
      )}

      {!isLoading && myCars && myCars.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {myCars.map((car: any) => (
            <div
              key={car._id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-3 bg-[#2E3D83] text-white text-[10px] font-bold inline-block rounded-br uppercase tracking-wider">
                {car.status}
              </div>

              <h3 className="font-['Lato'] font-bold text-center text-[18px] text-gray-800 my-2 line-clamp-1 px-4">
                {car.title}
              </h3>

              <div className="relative w-full h-[160px] px-4 my-2">
                <Image
                  src={car.photos?.[0] || "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800"}
                  alt={car.title}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>

              <div className="bg-[#EEF4FF] px-4 py-3 flex justify-between items-center text-xs">
                <div>
                  <span className="font-extrabold text-sm text-[#2E3D83] block">
                    ${car.currentBid?.toLocaleString() || car.startingPrice?.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-gray-500">Current Bid</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-xs text-gray-800 block uppercase">{car.category}</span>
                  <span className="text-[11px] text-gray-500">Lot: {car.lotNumber}</span>
                </div>
              </div>

              <div className="p-4">
                <Link
                  href={`/auctions/${car._id}`}
                  className="w-full bg-[#2E3D83] hover:bg-[#202c61] text-white py-2.5 rounded-lg font-bold text-xs md:text-sm text-center block transition-colors shadow"
                >
                  View Auction Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}