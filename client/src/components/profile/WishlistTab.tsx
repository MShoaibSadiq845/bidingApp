"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGetWishlistQuery, useToggleWishlistMutation } from "@/store/services/apiSlice";
import { Heart } from "lucide-react";
import toast from "react-hot-toast";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

function WishlistLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full py-12 space-y-2">
      <LoadingSpinner size="lg" />
      <span className="text-xs font-semibold text-gray-500 animate-pulse">Loading Wishlist...</span>
    </div>
  );
}

// Live Countdown Timer Component
function CountdownTimer({ endDate }: { endDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const difference = +new Date(endDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          mins: Math.floor((difference / 1000 / 60) % 60),
          secs: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
      }
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div className="flex items-center gap-1">
      <div className="border border-gray-200 rounded px-1.5 py-0.5 text-center bg-gray-50 min-w-[26px]">
        <span className="font-bold text-[11px] text-gray-800 block">{timeLeft.days}</span>
        <span className="text-[8px] text-gray-400 block uppercase">Days</span>
      </div>
      <span className="text-xs font-bold text-gray-400">:</span>
      <div className="border border-gray-200 rounded px-1.5 py-0.5 text-center bg-gray-50 min-w-[26px]">
        <span className="font-bold text-[11px] text-gray-800 block">{String(timeLeft.hours).padStart(2, "0")}</span>
        <span className="text-[8px] text-gray-400 block uppercase">Hours</span>
      </div>
      <span className="text-xs font-bold text-gray-400">:</span>
      <div className="border border-gray-200 rounded px-1.5 py-0.5 text-center bg-gray-50 min-w-[26px]">
        <span className="font-bold text-[11px] text-gray-800 block">{String(timeLeft.mins).padStart(2, "0")}</span>
        <span className="text-[8px] text-gray-400 block uppercase">Mins</span>
      </div>
      <span className="text-xs font-bold text-gray-400">:</span>
      <div className="border border-gray-200 rounded px-1.5 py-0.5 text-center bg-gray-50 min-w-[26px]">
        <span className="font-bold text-[11px] text-gray-800 block">{String(timeLeft.secs).padStart(2, "0")}</span>
        <span className="text-[8px] text-gray-400 block uppercase">Secs</span>
      </div>
    </div>
  );
}

export default function WishlistTab() {
  const { data: wishlist, isLoading } = useGetWishlistQuery(undefined);
  const [toggleWishlist] = useToggleWishlistMutation();

  const handleRemove = async (carId: string) => {
    try {
      await toggleWishlist(carId).unwrap();
      toast.success("Removed from wishlist 💔");
    } catch (err) {
      toast.error("Failed to remove from wishlist.");
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h2 className="font-['Lato'] font-bold text-[22px] text-[#2E3D83]">
          My Wishlist ({wishlist?.length || 0})
        </h2>
        <div className="w-[40px] h-[3px] bg-[#2E3D83] rounded mt-1"></div>
      </div>

      {isLoading && <WishlistLoading />}

      {!isLoading && (!wishlist || wishlist.length === 0) && (
        <div className="text-center py-12 bg-gray-50 border border-gray-200 rounded-xl">
          <p className="text-gray-600 text-sm">Your wishlist is currently empty.</p>
          <Link href="/auctions" className="inline-block mt-3 text-[#2E3D83] font-bold text-sm underline">
            Browse auctions to add favorites →
          </Link>
        </div>
      )}

      {!isLoading && wishlist && wishlist.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((car: any) => {
            const photoUrl = car.photos?.[0] || "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800";
            const totalBidsCount = car.bids ? car.bids.length : (car.totalBids || 0);

            return (
              <div
                key={car._id}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {/* Category & Wishlist Heart Button */}
                  <div className="p-3 pb-1 flex items-center justify-between">
                    <span className="bg-[#2E3D83] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      {car.category || 'Sedan'}
                    </span>
                    <button
                      onClick={() => handleRemove(car._id)}
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                      title="Remove from wishlist"
                    >
                      <Heart className="w-5 h-5 fill-red-500" />
                    </button>
                  </div>

                  {/* Title */}
                  <h3 className="font-['Lato'] font-bold text-center text-[18px] text-gray-800 my-1 px-4 line-clamp-1">
                    {car.title}
                  </h3>

                  {/* Image */}
                  <div className="relative w-full h-[150px] px-4 my-2">
                    <Image
                      src={photoUrl}
                      alt={car.title}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>

                  {/* Pricing and Total Bids Section */}
                  <div className="px-4 py-2 flex justify-between items-center">
                    <div>
                      <span className="font-extrabold text-base text-[#2E3D83] block">
                        ${(car.currentBid || car.startingPrice)?.toLocaleString()}
                      </span>
                      <span className="text-[11px] text-gray-400 font-medium">Current Bid</span>
                    </div>

                  </div>

                  {/* Timer and End Time Display */}
                  <div className="px-4 py-2 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 block mb-0.5 font-medium">Time Left</span>
                      {car.endDate ? (
                        <CountdownTimer endDate={car.endDate} />
                      ) : (
                        <span className="text-xs font-bold text-gray-700">Active</span>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-gray-400 block mb-0.5 font-medium">End Time</span>
                      <span className="text-[11px] font-bold text-gray-800 block">
                        {car.endDate ? new Date(car.endDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "N/A"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Submit A Bid Button */}
                <div className="p-3 pt-2">
                  <Link
                    href={`/auctions/${car._id}`}
                    className="w-full bg-[#2E3D83] hover:bg-[#202c61] text-white py-2.5 rounded-lg font-bold text-xs text-center transition-colors block shadow-sm uppercase tracking-wider"
                  >
                    Submit A Bid
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}