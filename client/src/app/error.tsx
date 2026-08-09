"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] px-4 text-center">
      <h2 className="text-2xl font-bold text-[#2E3D83] mb-4">Something went wrong!</h2>
      <p className="text-gray-600 mb-6">An unexpected error occurred while processing your request.</p>
      <button
        onClick={() => reset()}
        className="px-6 py-2 bg-[#2E3D83] text-white rounded-lg hover:opacity-90 transition-opacity"
      >
        Try again
      </button>
    </div>
  );
}