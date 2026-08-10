"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGetUserBidsQuery } from "@/store/services/apiSlice";
import { useSocket } from "@/hooks/useSocket";
import { useAppSelector } from "@/store/hooks";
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

// Compact Live Countdown Timer Component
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
    <div>
      <span className="text-[10px] text-gray-400 block mb-1 font-medium">Time Left</span>
      <div className="flex items-center gap-1">
        <div className="border border-gray-200 rounded px-1 py-0.5 text-center bg-gray-50 min-w-[24px]">
          <span className="font-bold text-[10px] text-gray-800 block">{timeLeft.days}</span>
          <span className="text-[7px] text-gray-400 block uppercase">Days</span>
        </div>
        <span className="text-[10px] font-bold text-gray-400">:</span>
        <div className="border border-gray-200 rounded px-1 py-0.5 text-center bg-gray-50 min-w-[24px]">
          <span className="font-bold text-[10px] text-gray-800 block">{String(timeLeft.hours).padStart(2, "0")}</span>
          <span className="text-[7px] text-gray-400 block uppercase">Hours</span>
        </div>
        <span className="text-[10px] font-bold text-gray-400">:</span>
        <div className="border border-gray-200 rounded px-1 py-0.5 text-center bg-gray-50 min-w-[24px]">
          <span className="font-bold text-[10px] text-gray-800 block">{String(timeLeft.mins).padStart(2, "0")}</span>
          <span className="text-[7px] text-gray-400 block uppercase">Mins</span>
        </div>
        <span className="text-[10px] font-bold text-gray-400">:</span>
        <div className="border border-gray-200 rounded px-1 py-0.5 text-center bg-gray-50 min-w-[24px]">
          <span className="font-bold text-[10px] text-gray-800 block">{String(timeLeft.secs).padStart(2, "0")}</span>
          <span className="text-[7px] text-gray-400 block uppercase">Secs</span>
        </div>
      </div>
    </div>
  );
}

type CarItem = {
  _id: string;
  status?: string;
  photos?: string[];
  category?: string;
  bids?: unknown[];
  totalBids?: number;
  title?: string;
  currentBid?: number;
  endDate?: string;
};

type UserBidItem = {
  car: CarItem;
  myBidAmount?: number;
  isHighestBidder?: boolean;
};

function getBidStatus(car: CarItem, isHighestBidder: boolean) {
  const ended = car.status !== "active";
  if (!ended && isHighestBidder) return { label: "LEADING", color: "bg-emerald-500 text-white", icon: <TrendingUp className="w-3 h-3" /> };
  if (!ended && !isHighestBidder) return { label: "OUTBID", color: "bg-orange-500 text-white", icon: <TrendingDown className="w-3 h-3" /> };
  if (ended && isHighestBidder) return { label: "WON", color: "bg-amber-500 text-white", icon: <Star className="w-3 h-3" /> };
  return { label: "LOST", color: "bg-gray-400 text-white", icon: null };
}

export default function MyBidsTab() {
  const { data: userBids, isLoading, refetch } = useGetUserBidsQuery(undefined);
  const { socket, joinCarRoom, leaveCarRoom } = useSocket();
  const { user } = useAppSelector((s) => s.auth);
  const userId = user?._id;

  // Local copy of user bids to allow optimistic, immediate status updates
  const [localBids, setLocalBids] = useState<UserBidItem[]>([]);

  // Real-time Socket.IO synchronization for all active user-bid cars
  useEffect(() => {
    const bidsArray = (userBids as UserBidItem[]) || [];
    if (bidsArray.length === 0) return;

    const carIds: string[] = bidsArray
      .map((item: UserBidItem) => item.car?._id)
      .filter((id: unknown): id is string => typeof id === 'string' && id.length > 0);

    // Keep a local copy for immediate UI updates
    setLocalBids(bidsArray);

    // Join socket rooms for each car the user has bid on
    carIds.forEach((id: string) => joinCarRoom(id));

    if (socket) {
      const handleBidUpdate = (newBid: { carId: string; bidderId?: string; amount?: number; winnerId?: string; currentBid?: number }) => {
        if (!carIds.includes(newBid.carId)) return;

        // Optimistically update local bid statuses so users see LEADING/OUTBID immediately
        setLocalBids((prev) =>
          prev.map((item) => {
            if (item.car._id !== newBid.carId) return item;
            const isHighest = Boolean(newBid.winnerId ? newBid.winnerId === userId : newBid.bidderId === userId);
            return {
              ...item,
              isHighestBidder: isHighest,
              myBidAmount: item.myBidAmount ?? item.myBidAmount,
              car: {
                ...item.car,
                currentBid: newBid.currentBid ?? newBid.amount ?? item.car.currentBid,
              },
            };
          })
        );

        // Also refresh authoritative data from the server (keeps counts, winnerId, etc.)
        refetch();
      };

      const handleAuctionStateChange = (updatedCar: { _id?: string; carId?: string }) => {
        const carId = updatedCar?._id || updatedCar?.carId;
        if (carId && carIds.includes(carId)) {
          refetch();
        }
      };

      socket.on("bid_updated", handleBidUpdate);
      socket.on("auction_ended", handleAuctionStateChange);
      socket.on("auction_started", handleAuctionStateChange);

      return () => {
        socket.off("bid_updated", handleBidUpdate);
        socket.off("auction_ended", handleAuctionStateChange);
        socket.off("auction_started", handleAuctionStateChange);
        carIds.forEach((id: string) => leaveCarRoom(id));
      };
    }
  }, [userBids, socket, joinCarRoom, leaveCarRoom, refetch]);

  const typedUserBids = (userBids as UserBidItem[]) || [];
  const displayBids = localBids.length > 0 ? localBids : typedUserBids;

  return (
    <div className="w-full space-y-6">
      <div className="border-b border-gray-200 pb-3 flex justify-between items-center">
        <div>
          <h2 className="font-['Lato'] font-bold text-[22px] text-[#2E3D83]">My Bids & Auctions</h2>
          <div className="w-[40px] h-[3px] bg-[#2E3D83] rounded mt-1" />
        </div>

      </div>

      {isLoading && <MyBidsLoading />}

      {!isLoading && typedUserBids.length === 0 && (
        <div className="text-center py-12 bg-gray-50 border border-gray-200 rounded-xl">
          <Trophy className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-600 text-sm">You haven&apos;t placed any bids yet.</p>
          <Link href="/auctions" className="inline-block mt-3 text-[#2E3D83] font-bold text-sm underline">
            Explore active auctions →
          </Link>
        </div>
      )}

      {!isLoading && typedUserBids.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayBids.map(({ car, myBidAmount, isHighestBidder }: UserBidItem) => {
            if (!car || !car._id) return null;

            const highestBidderBool = Boolean(isHighestBidder);
            const status = getBidStatus(car, highestBidderBool);
            const isWon = car?.status !== "active" && highestBidderBool;
            const photoUrl = car.photos?.[0] || "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800";
            const totalBidsCount = car.bids ? car.bids.length : (car.totalBids || 0);

            return (
              <div
                key={car._id}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 flex items-center justify-between">
                    <span className="bg-[#2E3D83] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      {car.category || "Sedan"}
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
                    <Image src={photoUrl} alt={car.title || "Car image"} fill className="object-cover rounded-lg" />
                    {isWon && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-amber-500/90 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                          <Trophy className="w-3.5 h-3.5" /> You Won!
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Pricing grid */}
                  <div className="grid grid-cols-2 gap-2 px-3 py-2 text-xs">
                    <div className="bg-[#EEF4FF] p-2 rounded-lg text-center">
                      <span className="font-extrabold text-xs text-gray-900 block">${car.currentBid?.toLocaleString()}</span>
                      <span className="text-[10px] text-gray-500">Current Highest</span>
                    </div>
                    <div className={`p-2 rounded-lg text-center ${highestBidderBool ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
                      <span className="font-extrabold text-xs block">${myBidAmount?.toLocaleString()}</span>
                      <span className="text-[10px]">Your Bid</span>
                    </div>
                  </div>

                  {/* Timer & Total Bids Row */}
                  <div className="px-4 py-2 border-t border-gray-100 flex items-center justify-between">
                    {car.status === "active" && car.endDate ? (
                      <CountdownTimer endDate={car.endDate} />
                    ) : (
                      <div>
                        <span className="text-[10px] text-gray-400 block mb-0.5 font-medium">Auction Status</span>
                        <span className="text-xs font-bold text-gray-700 uppercase">{car.status}</span>
                      </div>
                    )}
                    <div className="text-right">
                      <span className="text-[10px] text-gray-400 block mb-0.5 font-medium">Total Bids</span>
                      <span className="font-extrabold text-sm text-gray-800 block">{totalBidsCount}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 pt-2 space-y-2">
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
                    className="w-full bg-[#2E3D83] hover:bg-[#202c61] text-white py-2 rounded-lg font-bold text-xs transition-colors block text-center shadow-sm uppercase tracking-wider"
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