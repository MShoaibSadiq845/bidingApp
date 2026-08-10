"use client";

import React, { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import BidSection from "@/components/auctions/BidSection";
import TopBiddersList from "@/components/auctions/TopBiddersList";
import AuctionCard from "@/components/auctions/AuctionCard";
import { useGetCarByIdQuery, useGetCarsQuery, useToggleWishlistMutation, useGetWishlistQuery } from "@/store/services/apiSlice";
import { Heart, CreditCard } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import toast from "react-hot-toast";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

function AuctionDetailLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] w-full py-12 space-y-3">
      <LoadingSpinner size="lg" />
      <span className="text-xs font-semibold text-gray-500 animate-pulse">Loading Auction Details...</span>
    </div>
  );
}

export default function AuctionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const carId = resolvedParams.id;

  const { data: car, isLoading, isError } = useGetCarByIdQuery(carId);
  const { data: relatedCars } = useGetCarsQuery({ category: car?.category });
  const [toggleWishlist, { isLoading: isTogglingWishlist }] = useToggleWishlistMutation();
  const { user } = useAppSelector((state) => state.auth);
  const { data: wishlistData } = useGetWishlistQuery(undefined, { skip: !user });

  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  if (isLoading) {
    return (
      <div className="w-full max-w-[1280px] mx-auto py-16 px-4 md:px-8 space-y-6">
        <AuctionDetailLoading />
      </div>
    );
  }

  if (isError || !car) {
    return (
      <div className="w-full max-w-[1280px] mx-auto py-20 text-center">
        <h2 className="text-2xl font-bold text-red-600">Auction Not Found</h2>
        <p className="text-gray-600 mt-2">The requested car auction does not exist or has been removed.</p>
        <Link href="/auctions" className="inline-block mt-4 bg-[#2E3D83] text-white px-6 py-2 rounded-lg font-semibold">
          Back to All Auctions
        </Link>
      </div>
    );
  }

  const photos = car.photos && car.photos.length > 0 ? car.photos : ["https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800"];
  const mainPhoto = photos[selectedPhotoIndex] || photos[0];

  // Check if the auction has officially ended
  const isAuctionEnded = car.status === "ended" || car.status === "sold" || car.status === "completed";

  // Identify the winner via winnerId or fall back to the highest bidder in the bids array
  const highestBidderId = car.winnerId?._id || car.winnerId || (car.bids && car.bids.length > 0 ? (car.bids[0].userId?._id || car.bids[0].userId) : null);

  // Winner status is true ONLY if the auction has ended AND the logged-in user matches the highest bidder
  const isWinner = isAuctionEnded && user && highestBidderId === user._id;

  // Check if this car is in the user's wishlist
  const isInWishlist = wishlistData
    ? wishlistData.some((w: any) => w._id === car._id || w === car._id)
    : false;

  const handleWishlist = async () => {
    if (!user) {
      toast.error("Please sign in to save to wishlist.");
      return;
    }
    try {
      await toggleWishlist(car._id).unwrap();
      if (isInWishlist) {
        toast.success("💔 Removed from wishlist");
      } else {
        toast.success("❤️ Added to wishlist!");
      }
    } catch (err) {
      toast.error("Failed to update wishlist.");
    }
  };

  return (
    <div className="w-full max-w-[1280px] mx-auto py-10 px-4 md:px-8 space-y-8 min-h-screen">
      {/* Top Title Bar */}
      <div className="bg-[#2E3D83] text-white px-6 py-4 rounded-t-xl flex items-center justify-between shadow-md">
        <div>
          <h2 className="font-['Lato'] font-extrabold text-[24px]">{car.title}</h2>
          <p className="text-xs text-amber-300 font-medium">
            Lot Number: {car.lotNumber || 'LOT-ONLINE'} • Status: {car.status.toUpperCase()}
          </p>
        </div>
        <button
          onClick={handleWishlist}
          disabled={isTogglingWishlist}
          className="text-white hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/10 disabled:opacity-60"
          aria-label={isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
          title={isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart
            className={`w-6 h-6 transition-all ${isInWishlist ? "fill-red-500 text-red-400 scale-110" : ""
              }`}
          />
        </button>
      </div>

      {/* Winner Banner if current user won and auction has ended */}
      {isWinner && (
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-5 rounded-xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-lg">🎉 Congratulations! You are the winning bidder!</h3>
            <p className="text-xs text-emerald-100">Proceed to complete your payment and track shipping delivery.</p>
          </div>
          <Link
            href={`/payment/${car._id}`}
            className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-extrabold px-6 py-3 rounded-lg text-sm shadow flex items-center gap-2 uppercase tracking-wider shrink-0"
          >
            <CreditCard className="w-5 h-5" /> Make Payment Now
          </Link>
        </div>
      )}

      {/* Car Gallery Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Main Hero Image */}
        <div className="lg:col-span-2 relative w-full h-[360px] md:h-[460px] rounded-xl overflow-hidden border border-gray-200 shadow-md bg-gray-100">
          <div className="absolute top-4 left-4 z-10 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded shadow uppercase tracking-wider">
            {car.status === 'active' ? 'Live Auction' : car.status}
          </div>
          <Image
            src={mainPhoto}
            alt={car.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Right Thumbnail Grid */}
        <div className="grid grid-cols-3 lg:grid-cols-2 gap-3">
          {photos.map((img: string, idx: number) => (
            <div
              key={idx}
              onClick={() => setSelectedPhotoIndex(idx)}
              className={`relative h-[110px] md:h-[140px] rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${selectedPhotoIndex === idx
                ? "border-[#2E3D83] shadow-md scale-[1.02]"
                : "border-transparent opacity-75 hover:opacity-100"
                }`}
            >
              <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Stats Summary Bar */}
      <div className="bg-[#D9E6FC]/80 border border-[#C5D8F9] rounded-xl p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center shadow-sm">
        <div className="border-r border-gray-300/60 last:border-0">
          <span className="text-[11px] text-gray-500 block uppercase font-medium">Starting Price</span>
          <span className="font-bold text-sm text-gray-900">${car.startingPrice?.toLocaleString()}</span>
        </div>

        <div className="border-r border-gray-300/60 last:border-0">
          <span className="text-[11px] text-gray-500 block uppercase font-medium">Current Bid</span>
          <span className="font-extrabold text-base text-[#2E3D83]">${car.currentBid?.toLocaleString()}</span>
        </div>

        <div className="border-r border-gray-300/60 last:border-0">
          <span className="text-[11px] text-gray-500 block uppercase font-medium">End Date</span>
          <span className="font-bold text-xs md:text-sm text-gray-900">
            {new Date(car.endDate).toLocaleDateString()}
          </span>
        </div>

        <div className="border-r border-gray-300/60 last:border-0">
          <span className="text-[11px] text-gray-500 block uppercase font-medium">Body Type</span>
          <span className="font-bold text-xs md:text-sm text-gray-900 capitalize">{car.category}</span>
        </div>

        <div className="border-r border-gray-300/60 last:border-0">
          <span className="text-[11px] text-gray-500 block uppercase font-medium">Transmission</span>
          <span className="font-bold text-xs md:text-sm text-gray-900">{car.transmission || 'Automatic'}</span>
        </div>

        <div>
          <span className="text-[11px] text-gray-500 block uppercase font-medium">Mileage</span>
          <span className="font-bold text-xs md:text-sm text-gray-900">{car.mileage?.toLocaleString() || 0} mi</span>
        </div>
      </div>

      {/* Description & Bidding Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left 2 Columns: Description & Top Bidder */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="font-['Lato'] font-bold text-[20px] text-[#2E3D83] border-b border-gray-100 pb-2">
              Vehicle Overview & Specs
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">{car.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100 text-xs">
              <div>
                <span className="text-gray-400 block">Make</span>
                <span className="font-bold text-gray-800">{car.make}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Model</span>
                <span className="font-bold text-gray-800">{car.model}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Year</span>
                <span className="font-bold text-gray-800">{car.year}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Fuel Type</span>
                <span className="font-bold text-gray-800">{car.fuelType || 'Gasoline'}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Seller</span>
                <span className="font-bold text-[#2E3D83]">
                  {car.sellerId?.name || 'Verified Dealer'}
                </span>
              </div>
            </div>
          </div>

          {/* Top Bidder Card */}
          <TopBiddersList carId={car._id} carStatus={car.status} />
        </div>

        {/* Right 1 Column: Bid Section */}
        <div>
          <BidSection
            carId={car._id}
            startingPrice={car.startingPrice}
            currentBid={car.currentBid}
            minIncrement={car.minIncrement}
            sellerId={car.sellerId?._id || car.sellerId}
            status={car.status}
          />
        </div>
      </div>

      {/* Related Auctions */}
      {relatedCars && relatedCars.length > 0 && (
        <div className="pt-10 border-t border-gray-200">
          <h3 className="font-bold text-2xl text-[#2E3D83] mb-6">Related Auctions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedCars.filter((c: any) => c._id !== car._id).slice(0, 2).map((rel: any) => (
              <AuctionCard key={rel._id} car={rel} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}