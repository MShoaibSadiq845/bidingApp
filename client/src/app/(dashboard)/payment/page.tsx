"use client";

import React from "react";
import Link from "next/link";

export default function PaymentIndexPage() {
  return (
    <div className="w-full max-w-[1240px] mx-auto py-20 px-4 text-center space-y-6">
      <h1 className="font-extrabold text-3xl text-[#2E3D83]">Payment Checkout</h1>
      <p className="text-gray-600 max-w-md mx-auto text-sm leading-relaxed">
        No specific vehicle was selected for payment. Please go to your Won Auctions or profile to pay for a won vehicle.
      </p>
      <Link href="/auctions" className="inline-block bg-[#2E3D83] hover:bg-[#202c61] text-white px-6 py-2.5 rounded-lg font-bold text-sm transition-colors shadow">
        Browse Auctions
      </Link>
    </div>
  );
}
