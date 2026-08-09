"use client";

import React from "react";
import HeroBanner from "@/components/home/HeroBanner";
import LiveAuctionsSlider from "@/components/home/LiveAuctionsSlider";
import BodyTypeTabs from "@/components/home/BodyTypeTabs";
import CategoriesGrid from "@/components/home/CategoriesGrid";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col min-h-screen bg-white">
      <HeroBanner />
      <CategoriesGrid />
      <LiveAuctionsSlider />
      <BodyTypeTabs />
    </div>
  );
}
