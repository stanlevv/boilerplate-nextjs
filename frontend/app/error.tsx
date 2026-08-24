"use client";

import { useEffect } from "react";
import { Button } from "@/app/components/ui/button";
import { Callout } from "@/app/components/ui/callout";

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
    <div className="min-h-screen bg-surface flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-xl border border-border p-8 shadow-card flex flex-col gap-6 text-center">
        <Callout
          heading="Terjadi Kesalahan"
          className="bg-danger-10 text-danger-90"
        >
          {error.message || "Gagal memuat halaman Todo List."}
        </Callout>
        <p className="text-muted text-sm">
          Komponen error.tsx menangani error di sisi klien pada App Router Next.js.
        </p>
        <div className="flex justify-center gap-4">
          <Button variant="default" onClick={() => reset()}>
            Coba Lagi
          </Button>
        </div>
      </div>
    </div>
  );
}
