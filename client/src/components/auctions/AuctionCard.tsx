"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";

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
  onWishlist?: (carId: string, e: React.MouseEvent) => void;
}

export default function AuctionCard({ car, onWishlist }: AuctionCardProps) {
  const imageUrl =
    Array.isArray(car.photos) && car.photos.length > 0
      ? car.photos[0]
      : "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800";

  const statusLabel = car.status === "active" ? "Live" : car.status || "Auction";
  const currentPrice = car.currentBid ?? car.startingPrice ?? 0;

  return (
    <article className="bg-white rounded-xl overflow-hidden text-gray-900 shadow-sm border border-gray-200 p-4 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-all duration-300">

      {/* Left Section: Image + Title/Description */}
      <div className="flex flex-col sm:flex-row items-start gap-4 w-full md:w-3/5">
        <div className="relative h-[160px] w-full sm:w-[220px] shrink-0 rounded-lg overflow-hidden bg-gray-100">
          <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
            {statusLabel}
          </div>
          <Image
            src={imageUrl}
            alt={car.title}
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="flex flex-col justify-between h-full space-y-2 py-1">
          <div>
            <h3 className="font-['Lato'] text-lg font-bold text-slate-900 line-clamp-1">
              {car.title}
            </h3>
            {/* Stars rating placeholder */}
            <div className="flex text-amber-400 text-xs my-1 space-x-0.5">
              {"★".repeat(5)}
            </div>
            <p className="text-gray-500 text-xs line-clamp-2 mt-1">
              Lorem ipsum dolor sit amet consectetur. Eget amet aenean sed nunc. Malesuada dignissim viverra praesent aenean nulla.
            </p>
          </div>
          <Link
            href={`/auctions/${car._id}`}
            className="text-xs font-semibold text-[#2E3D83] hover:underline inline-block mt-2"
          >
            View Details...
          </Link>
        </div>
      </div>

      {/* Right Section: Pricing, Bids & Action Button */}
      <div className="flex flex-col sm:flex-row items-center justify-end gap-6 w-full md:w-2/5 border-t sm:border-t-0 pt-4 sm:pt-0 border-gray-100">
        <div className="text-left sm:text-right space-y-1">
          <p className="text-[#2E3D83] font-extrabold text-lg">${currentPrice.toLocaleString()}</p>
          <p className="text-gray-400 text-[11px]">Current Bid</p>
          <p className="text-gray-600 text-xs font-medium pt-2">04:00pm 03 Jan 2023</p>
          <p className="text-gray-400 text-[10px]">End Time</p>
        </div>

        <div className="w-full sm:w-auto">
          <Link
            href={`/auctions/${car._id}`}
            className="block w-full sm:w-[140px] rounded-md border border-[#2E3D83] py-2 text-center text-xs font-bold text-[#2E3D83] hover:bg-[#2E3D83] hover:text-white transition"
          >
            Submit A Bid
          </Link>
        </div>
      </div>

    </article>
  );
}