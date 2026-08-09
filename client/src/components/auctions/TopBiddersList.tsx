"use client";

import React from "react";
import Image from "next/image";
import { useGetBidsForCarQuery } from "@/store/services/apiSlice";
import { Trophy } from "lucide-react";

interface TopBiddersListProps {
  carId: string;
  carStatus?: string;
}

export default function TopBiddersList({ carId, carStatus }: TopBiddersListProps) {
  const { data: bids, isLoading } = useGetBidsForCarQuery(carId);

  // Bids are sorted by amount desc from server – first one is top bidder
  const topBidder = bids && bids.length > 0 ? bids[0] : null;

  if (isLoading) {
    return (
      <div className="w-full bg-[#D9E6FC]/60 border border-[#C5D8F9] rounded-lg overflow-hidden shadow-sm mt-8 animate-pulse">
        <div className="bg-[#2E3D83] text-white font-bold text-base px-5 py-3">Top Bidder</div>
        <div className="p-6 h-20 bg-gray-100" />
      </div>
    );
  }

  if (!topBidder) {
    return (
      <div className="w-full bg-[#D9E6FC]/60 border border-[#C5D8F9] rounded-lg overflow-hidden shadow-sm mt-8">
        <div className="bg-[#2E3D83] text-white font-bold text-base px-5 py-3">Top Bidder</div>
        <div className="p-6 text-center text-sm text-gray-500">
          No bids placed yet. Be the first bidder!
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#D9E6FC]/60 border border-[#C5D8F9] rounded-lg overflow-hidden shadow-sm mt-8">
      <div className="bg-[#2E3D83] text-white font-bold text-base px-5 py-3 flex items-center gap-2">
        <Trophy className="w-4 h-4 text-amber-400" />
        Top Bidder
      </div>

      <div className="p-6 flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* User Avatar — initials based */}
        <div className="relative w-[80px] h-[80px] rounded-full overflow-hidden border-2 border-[#2E3D83] shrink-0 bg-[#2E3D83] flex items-center justify-center">
          <span className="text-white text-2xl font-extrabold">
            {(topBidder.bidderName || "?").charAt(0).toUpperCase()}
          </span>
        </div>

        {/* User Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8 text-xs text-gray-700 w-full">
          <div>
            <span className="font-semibold text-gray-500 block mb-0.5">Bidder Name</span>
            <span className="font-bold text-sm text-gray-900">{topBidder.bidderName || "—"}</span>
          </div>

          <div>
            <span className="font-semibold text-gray-500 block mb-0.5">Highest Bid</span>
            <span className="font-extrabold text-sm text-[#2E3D83]">
              ${topBidder.amount?.toLocaleString()}
            </span>
          </div>

          <div>
            <span className="font-semibold text-gray-500 block mb-0.5">Total Bids</span>
            <span className="font-medium text-xs text-gray-800">{bids?.length ?? 0} bids</span>
          </div>

          <div>
            <span className="font-semibold text-gray-500 block mb-0.5">Bid Date</span>
            <span className="font-medium text-xs text-gray-800">
              {topBidder.createdAt
                ? new Date(topBidder.createdAt).toLocaleDateString()
                : "—"}
            </span>
          </div>

          <div>
            <span className="font-semibold text-gray-500 block mb-0.5">Status</span>
            <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
              carStatus !== "active" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
            }`}>
              {carStatus !== "active" ? "Won" : "Leading"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
