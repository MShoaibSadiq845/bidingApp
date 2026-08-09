"use client";

import React from "react";

// Spinner component
export function LoadingSpinner({ size = "md", color = "primary" }: { size?: "sm" | "md" | "lg"; color?: "primary" | "secondary" | "white" }) {
  const sizeClasses = {
    sm: "w-5 h-5 border-2",
    md: "w-10 h-10 border-3",
    lg: "w-16 h-16 border-4",
  };

  const colorClasses = {
    primary: "border-t-[#2E3D83] border-gray-200",
    secondary: "border-t-amber-500 border-gray-200",
    white: "border-t-white border-white/20",
  };

  return (
    <div className="flex items-center justify-center p-6">
      <div
        className={`animate-spin rounded-full ${sizeClasses[size]} ${colorClasses[color]}`}
        role="status"
        aria-label="loading"
      />
    </div>
  );
}

// Skeleton Card
export function SkeletonCard() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm animate-pulse flex flex-col justify-between h-[360px]">
      <div className="p-3 flex justify-between items-center">
        <div className="w-16 h-5 bg-gray-200 rounded" />
        <div className="w-10 h-5 bg-gray-200 rounded" />
      </div>
      <div className="px-4 py-2">
        <div className="w-3/4 h-6 bg-gray-200 rounded mx-auto mb-3" />
      </div>
      <div className="w-full h-[140px] bg-gray-200" />
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
        <div>
          <div className="w-16 h-4 bg-gray-200 rounded mb-1" />
          <div className="w-10 h-3 bg-gray-200 rounded" />
        </div>
        <div className="text-right">
          <div className="w-14 h-4 bg-gray-200 rounded mb-1" />
          <div className="w-10 h-3 bg-gray-200 rounded" />
        </div>
      </div>
      <div className="p-3">
        <div className="w-full h-8 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

// Skeleton Detail Page
export function SkeletonDetail() {
  return (
    <div className="w-full max-w-[1280px] mx-auto py-10 px-4 md:px-8 space-y-8 animate-pulse">
      {/* Title bar */}
      <div className="bg-gray-200 h-16 rounded-xl" />
      
      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[400px] bg-gray-200 rounded-xl" />
        <div className="grid grid-cols-3 lg:grid-cols-2 gap-3">
          <div className="h-[120px] bg-gray-200 rounded-xl" />
          <div className="h-[120px] bg-gray-200 rounded-xl" />
          <div className="h-[120px] bg-gray-200 rounded-xl" />
          <div className="h-[120px] bg-gray-200 rounded-xl" />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-gray-200 h-20 rounded-xl" />

      {/* Specs / Description Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gray-200 h-64 rounded-xl" />
          <div className="bg-gray-200 h-48 rounded-xl" />
        </div>
        <div className="bg-gray-200 h-[360px] rounded-xl" />
      </div>
    </div>
  );
}

// Skeleton Table / List Row
export function SkeletonTableRow() {
  return (
    <tr className="animate-pulse border-b border-gray-100">
      <td className="p-4"><div className="h-4 bg-gray-200 rounded w-8" /></td>
      <td className="p-4"><div className="h-4 bg-gray-200 rounded w-24" /></td>
      <td className="p-4"><div className="h-4 bg-gray-200 rounded w-32" /></td>
      <td className="p-4"><div className="h-4 bg-gray-200 rounded w-16" /></td>
      <td className="p-4"><div className="h-4 bg-gray-200 rounded w-20" /></td>
      <td className="p-4"><div className="h-8 bg-gray-200 rounded w-24" /></td>
    </tr>
  );
}
