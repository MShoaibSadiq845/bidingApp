"use client";

import React, { useState, useEffect } from "react";
import { usePlaceBidMutation, useGetBidsForCarQuery } from "@/store/services/apiSlice";
import { useAppSelector } from "@/store/hooks";
import { useSocket } from "@/hooks/useSocket";
import toast from "react-hot-toast";

interface BidSectionProps {
  carId: string;
  startingPrice: number;
  currentBid: number;
  minIncrement?: number;
  sellerId: string;
  status: string;
}

export default function BidSection({
  carId,
  startingPrice,
  currentBid: initialCurrentBid,
  minIncrement = 100,
  sellerId,
  status,
}: BidSectionProps) {
  const { user } = useAppSelector((state) => state.auth);
  const { socket, joinCarRoom, leaveCarRoom } = useSocket();

  const { data: initialBids, refetch } = useGetBidsForCarQuery(carId);
  const [placeBid, { isLoading }] = usePlaceBidMutation();

  const [currentBid, setCurrentBid] = useState<number>(initialCurrentBid || startingPrice);
  const [bidAmount, setBidAmount] = useState<number>((initialCurrentBid || startingPrice) + minIncrement);
  const [liveBids, setLiveBids] = useState<any[]>([]);

  const isOwner = user && (user._id === sellerId || user._id === (sellerId as any)?._id);
  const isAuctionEnded = status !== "active";

  useEffect(() => {
    if (initialCurrentBid) {
      setCurrentBid(initialCurrentBid);
      if (bidAmount <= initialCurrentBid) {
        setBidAmount(initialCurrentBid + minIncrement);
      }
    }
  }, [initialCurrentBid, minIncrement]);

  useEffect(() => {
    if (initialBids) {
      setLiveBids(initialBids);
    }
  }, [initialBids]);

  // Real-time Socket.IO listener for live bids
  useEffect(() => {
    if (carId) {
      joinCarRoom(carId);
    }

    if (socket) {
      const handleLiveBid = (newBid: any) => {
        if (newBid.carId === carId) {
          setCurrentBid(newBid.amount);
          setBidAmount((prev) => Math.max(prev, newBid.amount + minIncrement));
          setLiveBids((prev) => [newBid, ...prev]);
          refetch();
        }
      };

      socket.on("bid_updated", handleLiveBid);

      return () => {
        socket.off("bid_updated", handleLiveBid);
        leaveCarRoom(carId);
      };
    }
  }, [socket, carId]);

  const handleIncrement = () => setBidAmount((prev) => prev + minIncrement);
  const handleDecrement = () =>
    setBidAmount((prev) => Math.max(currentBid + minIncrement, prev - minIncrement));

  const handlePlaceBidSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please sign in to place a bid.");
      return;
    }

    if (isOwner) {
      toast.error("You cannot place a bid on your own uploaded car.");
      return;
    }

    const tid = toast.loading("Placing your bid…");
    try {
      await placeBid({ carId, amount: bidAmount }).unwrap();
      toast.success(`🎉 Bid of $${bidAmount.toLocaleString()} placed successfully!`, { id: tid });
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to place bid. Please try again.", { id: tid });
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Bid Placement Box */}
      <div className="bg-[#D9E6FC]/80 border border-[#C5D8F9] rounded-xl p-5 shadow-md space-y-4">
        <div className="flex justify-between items-center text-xs text-gray-700">
          <div>
            <span className="text-gray-500 block">Bid Start Price</span>
            <span className="font-bold text-sm">${startingPrice?.toLocaleString()}</span>
          </div>
          <div className="text-right">
            <span className="text-gray-500 block">Current Bid</span>
            <span className="font-extrabold text-base text-[#2E3D83]">
              ${currentBid?.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Range Slider for Bid Input */}
        <div className="space-y-2 pt-2">
          <div className="flex justify-between items-center text-xs text-gray-600 font-semibold">
            <span>{liveBids.length} Total Bids</span>
            <span>Increment: ${minIncrement}</span>
          </div>

          <input
            type="range"
            min={currentBid + minIncrement}
            max={currentBid + minIncrement * 50}
            step={minIncrement}
            value={bidAmount}
            onChange={(e) => setBidAmount(Number(e.target.value))}
            disabled={isOwner || isAuctionEnded}
            className="w-full accent-[#2E3D83] cursor-pointer h-2 bg-gray-200 rounded-lg"
          />

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleDecrement}
              disabled={isOwner || isAuctionEnded || bidAmount <= currentBid + minIncrement}
              className="w-10 h-10 bg-white border border-gray-300 rounded-lg font-bold text-lg flex items-center justify-center hover:bg-gray-100 text-gray-700 disabled:opacity-40"
            >
              -
            </button>
            <input
              type="text"
              readOnly
              value={`$${bidAmount.toLocaleString()}`}
              className="flex-1 bg-white border border-gray-300 rounded-lg text-center py-2 font-extrabold text-lg text-[#2E3D83]"
            />
            <button
              type="button"
              onClick={handleIncrement}
              disabled={isOwner || isAuctionEnded}
              className="w-10 h-10 bg-white border border-gray-300 rounded-lg font-bold text-lg flex items-center justify-center hover:bg-gray-100 text-gray-700 disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>

        {/* Owner warning banner */}
        {isOwner && (
          <div className="text-center text-xs text-amber-800 font-bold bg-amber-100 p-2.5 rounded-lg border border-amber-300">
            ⚠️ You are the owner of this car listing. You cannot place bids on your own car.
          </div>
        )}

        {isAuctionEnded && (
          <div className="text-center text-xs text-red-700 font-bold bg-red-100 p-2.5 rounded-lg border border-red-300">
            🚫 This auction has ended or is already paid for.
          </div>
        )}

        {/* Submit Bid Button */}
        <button
          type="button"
          onClick={handlePlaceBidSubmit}
          disabled={isLoading || isOwner || isAuctionEnded}
          className={`w-full bg-[#2E3D83] hover:bg-[#202c61] text-white font-extrabold py-3.5 rounded-lg text-sm transition-all shadow-md uppercase tracking-wider ${
            isLoading || isOwner || isAuctionEnded ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {isLoading ? "Submitting Bid..." : "Submit A Bid"}
        </button>


      </div>

      {/* Real-time Bidders List Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-md overflow-hidden">
        <div className="bg-[#2E3D83] text-white font-bold text-sm px-4 py-3 flex justify-between items-center">
          <span>Live Bidders List</span>
          <span className="text-xs bg-amber-400 text-gray-900 px-2 py-0.5 rounded font-mono">
            LIVE SOCKET.IO
          </span>
        </div>
        <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto">
          {liveBids.length === 0 ? (
            <div className="px-4 py-6 text-center text-xs text-gray-500">
              No bids placed yet. Be the first bidder!
            </div>
          ) : (
            liveBids.map((b: any, idx: number) => (
              <div
                key={b._id || b.id || idx}
                className="px-4 py-3 flex items-center justify-between text-xs hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-[#2E3D83]">#{idx + 1}</span>
                  <span className="font-semibold text-gray-800">{b.bidderName || b.name}</span>
                </div>
                <span className="font-extrabold text-[#2E3D83]">${b.amount?.toLocaleString()}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
