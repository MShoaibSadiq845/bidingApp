"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useGetUserBidsQuery } from "@/store/services/apiSlice";
import { Trophy, CreditCard, TrendingUp, TrendingDown, Star } from "lucide-react";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

function MyBidsLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full py-12 space-y-2">
      <LoadingSpinner size="lg" />
      <span className="text-xs font-semibold text-gray-500 animate-pulse">Loading Bids & Auctions...</span>
    </div>
  );
}

function getBidStatus(car: any, isHighestBidder: boolean) {
  const ended = car.status !== "active";
  if (!ended && isHighestBidder) return { label: "LEADING", color: "bg-emerald-500 text-white", icon: <TrendingUp className="w-3 h-3" /> };
  if (!ended && !isHighestBidder) return { label: "OUTBID", color: "bg-orange-500 text-white", icon: <TrendingDown className="w-3 h-3" /> };
  if (ended && isHighestBidder) return { label: "WON", color: "bg-amber-500 text-white", icon: <Star className="w-3 h-3" /> };
  return { label: "LOST", color: "bg-gray-400 text-white", icon: null };
}

export default function MyBidsTab() {
  const { data: userBids, isLoading } = useGetUserBidsQuery(undefined);

  return (
    <div className="w-full space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h2 className="font-['Lato'] font-bold text-[22px] text-[#2E3D83]">My Bids & Auctions</h2>
        <div className="w-[40px] h-[3px] bg-[#2E3D83] rounded mt-1" />
      </div>

      {isLoading && <MyBidsLoading />}

      {!isLoading && (!userBids || userBids.length === 0) && (
        <div className="text-center py-12 bg-gray-50 border border-gray-200 rounded-xl">
          <Trophy className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-600 text-sm">You haven&apos;t placed any bids yet.</p>
          <Link href="/auctions" className="inline-block mt-3 text-[#2E3D83] font-bold text-sm underline">
            Explore active auctions →
          </Link>
        </div>
      )}

      {!isLoading && userBids && userBids.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {userBids.map(({ car, myBidAmount, isHighestBidder }: any) => {
            const status = getBidStatus(car, isHighestBidder);
            const isWon = car.status !== "active" && isHighestBidder;
            const photoUrl = car.photos?.[0] || "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800";

            return (
              <div
                key={car._id}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 flex items-center justify-between">
                    <span className="bg-[#2E3D83] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      {car.category}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 ${status.color}`}>
                      {status.icon}
                      {status.label}
                    </span>
                  </div>

                  <h3 className="font-['Lato'] font-bold text-center text-[16px] text-gray-800 my-1 px-4 line-clamp-1">
                    {car.title}
                  </h3>

                  <div className="relative w-full h-[130px] px-4 my-2">
                    <Image src={photoUrl} alt={car.title} fill className="object-cover rounded-lg" />
                    {isWon && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-amber-500/90 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                          <Trophy className="w-3.5 h-3.5" /> You Won!
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 px-3 py-2 text-xs">
                    <div className="bg-[#EEF4FF] p-2 rounded-lg text-center">
                      <span className="font-extrabold text-xs text-gray-900 block">${car.currentBid?.toLocaleString()}</span>
                      <span className="text-[10px] text-gray-500">Current Highest</span>
                    </div>
                    <div className={`p-2 rounded-lg text-center ${isHighestBidder ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
                      <span className="font-extrabold text-xs block">${myBidAmount?.toLocaleString()}</span>
                      <span className="text-[10px]">Your Bid</span>
                    </div>
                  </div>

                  <div className="px-3 pb-1 text-center">
                    <span className="text-[10px] text-gray-400 uppercase font-medium">
                      Auction {car.status === "active" ? "Live" : car.status}
                    </span>
                  </div>
                </div>

                <div className="p-3 pt-0 space-y-2">
                  {isWon && (
                    <Link
                      href={`/payment/${car._id}`}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow"
                    >
                      <CreditCard className="w-4 h-4" /> Pay & Track Delivery
                    </Link>
                  )}
                  <Link
                    href={`/auctions/${car._id}`}
                    className="w-full bg-[#2E3D83] hover:bg-[#202c61] text-white py-2 rounded-lg font-bold text-xs transition-colors block text-center shadow-sm"
                  >
                    View Auction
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