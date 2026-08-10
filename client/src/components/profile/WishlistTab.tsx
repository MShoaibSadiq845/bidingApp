"use client";

import React from "react";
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

            return (
              <div
                key={car._id}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="p-3 flex items-center justify-between">
                  <span className="bg-[#2E3D83] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {car.category}
                  </span>
                  <button
                    onClick={() => handleRemove(car._id)}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title="Remove from wishlist"
                  >
                    <Heart className="w-5 h-5 fill-red-500" />
                  </button>
                </div>

                <h3 className="font-['Lato'] font-bold text-center text-[18px] text-gray-800 my-1 px-4 line-clamp-1">
                  {car.title}
                </h3>

                <div className="relative w-full h-[140px] px-4 my-2">
                  <Image
                    src={photoUrl}
                    alt={car.title}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>

                <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-extrabold text-sm text-[#2E3D83] block">
                      ${(car.currentBid || car.startingPrice)?.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-gray-500">Current Bid</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-xs text-gray-800 block uppercase">{car.status}</span>
                    <span className="text-[10px] text-gray-500">Lot: {car.lotNumber}</span>
                  </div>
                </div>

                <div className="p-3">
                  <Link
                    href={`/auctions/${car._id}`}
                    className="w-full bg-[#2E3D83] hover:bg-[#202c61] text-white py-2 rounded-lg font-bold text-xs text-center transition-colors block shadow-sm"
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