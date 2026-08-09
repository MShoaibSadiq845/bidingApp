"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useToggleWishlistMutation } from "@/store/services/apiSlice";
import { Heart } from "lucide-react";
import toast from "react-hot-toast";

export default function AuctionCard({ car, isLoading }: { car?: any; isLoading?: boolean }) {
  const [toggleWishlist] = useToggleWishlistMutation();

  // If loading or car data is not passed yet, render an animated skeleton card
  if (isLoading || !car) {
    return (
      <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex flex-col md:flex-row items-center justify-between gap-6 animate-pulse">
        {/* Skeleton Image */}
        <div className="w-full md:w-[220px] h-[140px] bg-gray-200 rounded-lg shrink-0"></div>

        {/* Skeleton Middle Info */}
        <div className="flex-1 space-y-3 w-full">
          <div className="h-6 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
        </div>

        {/* Skeleton Right Actions & Pricing */}
        <div className="w-full md:w-[220px] space-y-3 pt-3 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-gray-100">
          <div className="h-8 bg-gray-200 rounded w-full"></div>
          <div className="h-10 bg-gray-200 rounded w-full"></div>
        </div>
      </div>
    );
  }

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await toggleWishlist(car._id).unwrap();
      toast.success("❤️ Wishlist updated!");
    } catch (err) {
      toast.error("Please sign in to save to wishlist.");
    }
  };

  const formattedPrice = `$${(car.currentBid || car.startingPrice || 0).toLocaleString()}`;
  const formattedEndDate = car.endDate ? new Date(car.endDate).toLocaleDateString() : "Live";
  const photoUrl = car.photos && car.photos.length > 0 ? car.photos[0] : "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800";

  return (
    <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:shadow-lg transition-all flex flex-col md:flex-row items-center justify-between gap-6 relative group">
      {/* Top Right Wishlist Heart */}
      <button
        onClick={handleWishlist}
        aria-label="Add to Wishlist"
        className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors z-10 p-1.5 rounded-full hover:bg-red-50"
      >
        <Heart className="w-5 h-5" />
      </button>

      {/* Left: Car Image */}
      <div className="relative w-full md:w-[220px] h-[140px] shrink-0 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
        <Image
          src={photoUrl}
          alt={car.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 left-2 bg-[#2E3D83] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
          {car.category || "Car"}
        </span>
      </div>

      {/* Middle: Title & Specs & Description */}
      <div className="flex-1 flex flex-col justify-between space-y-2 text-left w-full">
        <div>
          <h3 className="font-['Lato'] font-bold text-[20px] text-[#2E3D83] line-clamp-1">
            {car.title}
          </h3>

          <div className="flex items-center space-x-2 my-1 text-xs text-gray-500 font-medium">
            <span>{car.year}</span>
            <span>•</span>
            <span>{car.make} {car.model}</span>
            <span>•</span>
            <span>{car.transmission || 'Automatic'}</span>
          </div>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed max-w-[420px] line-clamp-2">
          {car.description}
        </p>

        <Link
          href={`/auctions/${car._id}`}
          className="text-[#2E3D83] text-xs font-bold hover:underline"
        >
          View Specs & Detail →
        </Link>
      </div>

      {/* Right: Pricing, Stats & Action Button */}
      <div className="flex flex-col items-center md:items-end justify-between border-t md:border-t-0 md:border-l border-gray-100 pt-3 md:pt-0 md:pl-6 w-full md:w-[220px] shrink-0 space-y-3">
        <div className="w-full grid grid-cols-2 gap-2 text-xs text-gray-600">
          <div>
            <span className="font-extrabold text-[18px] text-[#2E3D83] block">
              {formattedPrice}
            </span>
            <span className="text-[11px] text-gray-400">Current Bid</span>
          </div>

          <div>
            <span className="font-bold text-[14px] text-gray-800 block uppercase">
              {car.status}
            </span>
            <span className="text-[11px] text-gray-400">Status</span>
          </div>

          <div className="col-span-2 mt-1">
            <span className="font-medium text-[12px] text-gray-700 block">
              Ends {formattedEndDate}
            </span>
            <span className="text-[11px] text-gray-400 font-mono">{car.lotNumber || 'LOT-ONLINE'}</span>
          </div>
        </div>

        <Link
          href={`/auctions/${car._id}`}
          className="w-full bg-[#2E3D83] hover:bg-[#202c61] text-white py-2.5 rounded-lg font-bold text-xs md:text-sm text-center transition-colors shadow-sm uppercase tracking-wider"
        >
          Submit A Bid
        </Link>
      </div>
    </div>
  );
}