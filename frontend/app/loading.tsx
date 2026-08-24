import { Skeleton } from "@/app/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-surface p-8 flex items-center justify-center">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left column skeleton */}
        <div className="flex flex-col gap-6 p-6 bg-white rounded-xl border border-border shadow-card">
          <Skeleton className="h-10 w-3/4 rounded-md" />
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-5/6 rounded-md" />
          <div className="flex gap-3 pt-2">
            <Skeleton className="h-10 w-28 rounded-md" />
            <Skeleton className="h-10 w-24 rounded-md" />
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <Skeleton className="h-14 w-full rounded-lg" />
            <Skeleton className="h-14 w-full rounded-lg" />
            <Skeleton className="h-14 w-full rounded-lg" />
          </div>
        </div>

        {/* Right column skeleton */}
        <div className="flex flex-col gap-4 p-6 bg-white rounded-xl border border-border shadow-card">
          <Skeleton className="h-6 w-1/3 rounded-md" />
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
