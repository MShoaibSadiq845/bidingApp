"use client";

import React from "react";
import HeroBanner from "@/components/home/HeroBanner";
import LiveAuctionsSlider from "@/components/home/LiveAuctionsSlider";

export default function Home() {
  return (
    <div className="w-full flex flex-col min-h-screen bg-white">
      <HeroBanner />
      {/* White Spacing Band according to Figma */}
      <div className="w-full h-[50px] bg-white"></div>
      <LiveAuctionsSlider />
      {/* White Spacing Band according to Figma */}
      <div className="w-full h-[50px] bg-white"></div>
    </div>
  );
}
