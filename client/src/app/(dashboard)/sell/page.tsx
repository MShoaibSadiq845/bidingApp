"use client";

import React, { Suspense } from "react";
import SellCarForm from "@/components/sell/SellCarForm";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

function SellLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full py-12 space-y-2">
      <LoadingSpinner size="lg" />
      <span className="text-xs font-semibold text-gray-500 animate-pulse">Loading Sell Form...</span>
    </div>
  );
}

export default function SellPage() {
  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <Suspense fallback={<SellLoading />}>
        <SellCarForm />
      </Suspense>
    </div>
  );
}