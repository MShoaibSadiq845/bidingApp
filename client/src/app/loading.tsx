// src/app/loading.tsx
import {LoadingSpinner} from "@/components/common/LoadingSpinner";

export default function GlobalLoading() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <LoadingSpinner />
    </div>
  );
}