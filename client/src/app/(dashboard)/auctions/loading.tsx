import { SkeletonCard } from "@/components/common/LoadingSpinner";

export default function AuctionsLoading() {
  return (
    <div className="w-full max-w-[1280px] mx-auto py-10 px-4 md:px-8 space-y-6">
      <div className="flex justify-between items-center pb-4 border-b border-gray-200">
        <div className="h-8 bg-gray-200 w-48 rounded animate-pulse" />
        <div className="h-10 bg-gray-200 w-32 rounded animate-pulse" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}