"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useGetCarsQuery, useToggleWishlistMutation } from "@/store/services/apiSlice";
import { Heart } from "lucide-react";
import toast from "react-hot-toast";

export default function LiveAuctionsSlider() {
  const { data: cars, isLoading, isFetching, isError } = useGetCarsQuery({ status: "active" });
  const showLoading = isLoading || isFetching;
  const [toggleWishlist] = useToggleWishlistMutation();

  const handleWishlist = async (carId: string, e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await toggleWishlist(carId).unwrap();
      toast.success("❤️ Wishlist updated!");
    } catch (err) {
      toast.error("Please sign in to save to wishlist.");
    }
  };

  return (
    <section className="w-full bg-[#2A3978] text-white py-16 px-4 md:px-[118px]">
      {/* Title Section */}
      <div className="flex flex-col items-center justify-center text-center mb-10">
        <h2 className="font-['Lato'] font-bold text-[36px] md:text-[42px] tracking-wide mb-3">
          Live Auction
        </h2>
        {/* Yellow Diamond Decorator */}
        <div className="relative flex items-center justify-center w-full max-w-[200px]">
          <div className="h-[1px] bg-white/40 flex-1"></div>
          <div className="w-3 h-3 bg-amber-400 rotate-45 mx-3"></div>
          <div className="h-[1px] bg-white/40 flex-1"></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-white/20 mb-10 flex justify-start">
        <button className="font-['Lato'] font-semibold text-[16px] text-white pb-3 border-b-2 border-amber-400 px-2">
          Live Auctions ({showLoading ? "..." : cars?.length || 0})
        </button>
      </div>

      {/* Loading Skeletons */}
      {showLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="bg-white/10 animate-pulse rounded-lg h-[380px] p-4 flex flex-col justify-between space-y-4 border border-white/5 shadow-inner">
              <div className="flex justify-between items-center">
                <div className="w-16 h-5 bg-white/20 rounded"></div>
                <div className="w-8 h-8 rounded-full bg-white/20"></div>
              </div>
              <div className="w-3/4 h-5 bg-white/20 rounded mx-auto"></div>
              <div className="w-full h-[150px] bg-white/20 rounded-md"></div>
              <div className="space-y-2">
                <div className="w-full h-10 bg-white/20 rounded"></div>
                <div className="w-full h-10 bg-white/30 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="text-center py-10 text-red-300">
          Failed to load live auctions from database.
        </div>
      )}

      {!showLoading && (!cars || cars.length === 0) && (
        <div className="text-center py-12 text-white/80 bg-white/5 rounded-xl border border-white/10">
          <p className="text-lg font-medium">No live auctions right now.</p>
          <Link href="/sell" className="inline-block mt-4 text-amber-400 font-bold underline">
            Be the first to list a car!
          </Link>
        </div>
      )}

      {/* Dynamic Cards Grid */}
      {!showLoading && cars && cars.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cars.map((item: any) => (
            <div
              key={item._id}
              className="bg-white rounded-lg overflow-hidden text-gray-900 shadow-xl border border-gray-100 flex flex-col justify-between group hover:shadow-2xl transition-all duration-300"
            >
              {/* Top Bar: Trending Badge & Heart Icon */}
              <div className="p-4 pb-0 flex items-center justify-between relative">
                <div className="bg-red-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-sm flex items-center space-x-1 uppercase tracking-wider">
                  <span>Live</span>
                  <span className="text-[10px]">⚡</span>
                </div>
                <button
                  onClick={(e) => handleWishlist(item._id, e)}
                  aria-label="Add to Wishlist"
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              {/* Car Name */}
              <h3 className="font-['Lato'] font-bold text-[18px] text-center text-gray-800 mt-2 px-4 line-clamp-1">
                {item.title}
              </h3>

              {/* Car Image Container */}
              <div className="relative w-full h-[150px] my-3 px-4">
                <Image
                  src={item.photos && item.photos.length > 0 ? item.photos[0] : "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800"}
                  alt={item.title}
                  fill
                  className="object-cover rounded-md group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Pricing & Info */}
              <div className="px-5 py-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[15px] text-[#2E3D83] block">
                    ${item.currentBid?.toLocaleString() || item.startingPrice?.toLocaleString()}
                  </span>
                  <span className="text-gray-500 text-[11px]">Current Bid</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-[13px] text-emerald-600 block capitalize">
                    {item.category}
                  </span>
                  <span className="text-gray-500 text-[11px]">{item.year} Model</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 pt-3">
                <Link
                  href={`/auctions/${item._id}`}
                  className="w-full bg-[#2E3D83] hover:bg-[#202c61] text-white py-2.5 rounded font-semibold text-xs md:text-sm transition-colors text-center block shadow-sm"
                >
                  Submit A Bid
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}