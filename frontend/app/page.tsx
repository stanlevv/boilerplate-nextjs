import Link from "next/link";
import { Button } from "@/app/components/ui/button";

// Server Component (RSC) dengan artificial delay untuk demonstrasi loading.tsx
export default async function Home() {
  // Simulasi asinkron untuk mendemonstrasikan loading.tsx bawaan Next.js
  await new Promise((resolve) => setTimeout(resolve, 600));

  return (
    <div className="relative min-h-screen w-full bg-white flex items-center justify-center p-6 md:p-16 overflow-hidden">
      {/* Background Soft Blue Gradient Glow (Top Left) */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-[#bcdffc]/40 blur-3xl"
      />

      <main className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Kolom Kiri: Hero Content (Persis Template PDF) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="space-y-2">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-[#0f172a] leading-[1.1]">
              Welcome to<br />
              My <span className="text-[#1f95f5]">Project</span>
            </h1>
          </div>

          <p className="text-[#64748b] text-base leading-relaxed max-w-xl font-normal">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
            veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
            commodo consequat.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <Link href="/todo-list">
              <Button 
                className="bg-[#1f95f5] hover:bg-[#1977c4] text-white font-medium px-6 py-2.5 rounded-lg text-sm shadow-sm transition-all"
              >
                Mulai
              </Button>
            </Link>
            <Button 
              variant="outline" 
              className="border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f8fafc] font-medium px-6 py-2.5 rounded-lg text-sm shadow-sm transition-all"
            >
              Login
            </Button>
          </div>
        </div>

        {/* Kolom Kanan: PREVIEW KOMPONEN (Persis Template PDF) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#e2e8f0] p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.06)] flex flex-col gap-6">
            
            {/* Header Preview */}
            <div className="border-b border-[#e2e8f0] pb-4">
              <span className="text-[11px] font-semibold tracking-wider text-[#64748b] uppercase font-mono">
                PREVIEW KOMPONEN
              </span>
            </div>

            {/* Inner Component Card (Team Plan) */}
            <div className="rounded-xl border border-[#e2e8f0] p-5 sm:p-6 bg-white flex flex-col gap-4">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#0f172a]">
                  Team Plan
                </h3>
                <p className="text-xs text-[#64748b]">
                  For small teams shipping fast.
                </p>
              </div>

              <p className="text-xs text-[#64748b] leading-relaxed">
                Unlimited projects, shared components, and priority support.
              </p>

              <div className="flex items-center gap-2 pt-2">
                <Button 
                  size="sm" 
                  className="bg-[#1f95f5] hover:bg-[#1977c4] text-white text-xs px-4 py-2 rounded-md font-medium"
                >
                  Choose plan
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary"
                  className="bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#334155] text-xs px-4 py-2 rounded-md font-medium border-0"
                >
                  Compare
                </Button>
              </div>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
}
