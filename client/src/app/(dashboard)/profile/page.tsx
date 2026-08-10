"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PersonalInfoTab from "@/components/profile/PersonalInfoTab";
import MyCarsTab from "@/components/profile/MyCarsTab";
import MyBidsTab from "@/components/profile/MyBidsTab";
import WishlistTab from "@/components/profile/WishlistTab";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

// Profile Loading Component
function ProfileLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full py-12 space-y-2 bg-white rounded-xl border border-gray-200">
      <LoadingSpinner size="lg" />
      <span className="text-xs font-semibold text-gray-500 animate-pulse">Loading Profile...</span>
    </div>
  );
}

export default function ProfilePage() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  const [activeTab, setActiveTab] = useState<"personal" | "cars" | "bids" | "wishlist">("personal");
  const [isTabLoading, setIsTabLoading] = useState(false);

  useEffect(() => {
    if (tabParam === "wishlist" || tabParam === "cars" || tabParam === "bids" || tabParam === "personal") {
      setActiveTab(tabParam as any);
    }
  }, [tabParam]);

  // Tab change handler with short transition loading effect
  const handleTabChange = (tab: "personal" | "cars" | "bids" | "wishlist") => {
    setIsTabLoading(true);
    setActiveTab(tab);
    setTimeout(() => {
      setIsTabLoading(false);
    }, 300); // Smooth minor transition
  };

  return (
    <div className="w-full max-w-[1280px] mx-auto py-10 px-4 md:px-8 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Sidebar Menu */}
        <aside className="w-full lg:w-[240px] bg-white rounded-xl border border-gray-200 shadow-sm p-3 shrink-0 space-y-1.5">
          <button
            onClick={() => handleTabChange("personal")}
            className={`w-full text-left px-4 py-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-between ${activeTab === "personal"
                ? "bg-[#EEF4FF] text-[#2E3D83] border-l-4 border-amber-400 font-bold shadow-sm"
                : "text-gray-600 hover:bg-gray-50 hover:text-[#2E3D83]"
              }`}
          >
            <span>Personal Information</span>
          </button>

          <button
            onClick={() => handleTabChange("cars")}
            className={`w-full text-left px-4 py-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-between ${activeTab === "cars"
                ? "bg-[#EEF4FF] text-[#2E3D83] border-l-4 border-amber-400 font-bold shadow-sm"
                : "text-gray-600 hover:bg-gray-50 hover:text-[#2E3D83]"
              }`}
          >
            <span>My Cars (Uploaded)</span>
          </button>

          <button
            onClick={() => handleTabChange("bids")}
            className={`w-full text-left px-4 py-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-between ${activeTab === "bids"
                ? "bg-[#EEF4FF] text-[#2E3D83] border-l-4 border-amber-400 font-bold shadow-sm"
                : "text-gray-600 hover:bg-gray-50 hover:text-[#2E3D83]"
              }`}
          >
            <span>My Bids & Wins</span>
          </button>

          <button
            onClick={() => handleTabChange("wishlist")}
            className={`w-full text-left px-4 py-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-between ${activeTab === "wishlist"
                ? "bg-[#EEF4FF] text-[#2E3D83] border-l-4 border-amber-400 font-bold shadow-sm"
                : "text-gray-600 hover:bg-gray-50 hover:text-[#2E3D83]"
              }`}
          >
            <span>Wishlist</span>
          </button>
        </aside>

        {/* Right Active Tab Content */}
        <main className="flex-1 w-full">
          {isTabLoading ? (
            <ProfileLoading />
          ) : (
            <Suspense fallback={<ProfileLoading />}>
              {activeTab === "personal" && <PersonalInfoTab />}
              {activeTab === "cars" && <MyCarsTab />}
              {activeTab === "bids" && <MyBidsTab />}
              {activeTab === "wishlist" && <WishlistTab />}
            </Suspense>
          )}
        </main>
      </div>
    </div>
  );
}