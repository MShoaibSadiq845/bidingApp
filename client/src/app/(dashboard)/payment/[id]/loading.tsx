import { LoadingSpinner } from "@/components/common/LoadingSpinner";

export default function PaymentDetailLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full py-12 space-y-2">
      <LoadingSpinner size="lg" />
      <span className="text-xs font-semibold text-gray-500 animate-pulse">Loading Payment Details...</span>
    </div>
  );
}
