"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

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
}

export default function AuctionCard({ car }: AuctionCardProps) {
  const imageUrl =
    Array.isArray(car.photos) && car.photos.length > 0
      ? car.photos[0]
      : "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800";

  const statusLabel = car.status === "active" ? "Live" : car.status || "Auction";
  const currentPrice = car.currentBid ?? car.startingPrice ?? 0;

  return (
    <article className="bg-white rounded-xl overflow-hidden text-gray-900 shadow-sm border border-gray-200 flex flex-col justify-between group hover:shadow-lg transition-all duration-300">
      <div className="p-4 pb-0 flex items-center justify-between">
        <div className="bg-red-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-sm uppercase tracking-wider">
          {statusLabel}
        </div>
      </div>

      <div className="relative h-[230px] w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={car.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-red-600 text-white text-[11px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full shadow-lg">
          {statusLabel}
        </div>
      </div>

      <div className="px-5 py-4 space-y-4">
        <div className="text-center">
          <h3 className="font-['Lato'] text-xl font-extrabold text-slate-900 line-clamp-1">
            {car.title}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <p className="text-slate-900 font-bold text-lg">${currentPrice.toLocaleString()}</p>
            <p className="text-slate-500 text-[11px] uppercase tracking-[0.24em] mt-2">
              {car.currentBid ? 'Current Bid' : 'Starting Price'}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <p className="text-emerald-600 font-semibold capitalize">{car.category || 'Sedan'}</p>
            <p className="text-slate-500 text-[11px] mt-2">{car.year || '2024'} Model</p>
          </div>
        </div>

        <Link
          href={`/auctions/${car._id}`}
          className="block rounded-2xl bg-[#2E3D83] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#1f2d5d]"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}