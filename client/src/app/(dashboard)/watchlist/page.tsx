"use client";

import React, { Suspense } from "react";
import WishlistTab from "@/components/profile/WishlistTab";

function WatchlistLoading() {
  return (
    <div className="flex items-center justify-center min-h-[400px] w-full py-12">
      <div className="flex flex-col items-center space-y-3">
        <div className="w-10 h-10 border-4 border-[#2E3D83] border-t-transparent rounded-full animate-spin"></div>
        <span className="text-xs font-semibold text-gray-500">Loading Watchlist...</span>
      </div>
    </div>
  );
}

export default function WatchlistPage() {
  return (
    <div className="w-full max-w-[1280px] mx-auto py-10 px-4 md:px-8">
      <Suspense fallback={<WatchlistLoading />}>
        <WishlistTab />
      </Suspense>
    </div>
  );
}