"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface AuctionCar {
  _id: string;
  title: string;
  photos?: string[];
  currentBid?: number;
  startingPrice?: number;
  category?: string;
  year?: number | string;
  status?: string;
  [key: string]: unknown;
}

interface AuctionCardProps {
  car: AuctionCar;
}

export default function AuctionCard({ car }: AuctionCardProps) {
  const imageUrl =
    Array.isArray(car.photos) && car.photos.length > 0
      ? car.photos[0]
      : "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800";

  const statusLabel = car.status === "active" ? "Live" : car.status || "Auction";
  const currentPrice = car.currentBid ?? car.startingPrice ?? 0;

  return (
    <article className="bg-white rounded-xl overflow-hidden text-gray-900 shadow-sm border border-gray-200 flex flex-col justify-between group hover:shadow-lg transition-all duration-300">
      <div className="p-4 pb-0 flex items-center justify-between">
        <div className="bg-red-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-sm uppercase tracking-wider">
          {statusLabel}
        </div>
      </div>

      <h3 className="font-['Lato'] font-bold text-[18px] text-center text-gray-800 mt-2 px-4 line-clamp-1">
        {car.title}
      </h3>

      <div className="relative w-full h-[180px] my-3 px-4">
        <Image
          src={imageUrl}
          alt={car.title}
          fill
          className="object-cover rounded-md group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="px-5 py-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between text-xs">
        <div>
          <span className="font-bold text-[15px] text-[#2E3D83] block">
            ${currentPrice.toLocaleString()}
          </span>
          <span className="text-gray-500 text-[11px]">{car.currentBid ? "Current Bid" : "Starting Price"}</span>
        </div>
        <div className="text-right">
          <span className="font-bold text-[13px] text-emerald-600 block capitalize">
            {car.category || "Classic"}
          </span>
          <span className="text-gray-500 text-[11px]">{car.year || "N/A"} Model</span>
        </div>
      </div>

      <div className="p-4 pt-3">
        <Link
          href={`/auctions/${car._id}`}
          className="w-full bg-[#2E3D83] hover:bg-[#202c61] text-white py-2.5 rounded font-semibold text-xs md:text-sm transition-colors text-center block shadow-sm"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}