import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
      <div className="flex items-center justify-center space-x-3 text-blue-400 py-4">
        <svg
          className="animate-spin h-7 w-7"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        <span className="font-medium text-base text-slate-200">
          Memuat Halaman Todo List (cmlabs-ui Skeleton)...
        </span>
      </div>

      {/* cmlabs-ui Skeleton Components */}
      <Skeleton className="h-10 bg-slate-800 rounded-lg w-full" />
      <div className="space-y-3 pt-2">
        <Skeleton className="h-14 bg-slate-800/80 rounded-xl w-full" />
        <Skeleton className="h-14 bg-slate-800/80 rounded-xl w-full" />
        <Skeleton className="h-14 bg-slate-800/80 rounded-xl w-full" />
      </div>
    </div>
  );
}
