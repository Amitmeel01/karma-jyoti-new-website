"use client";
import React, { useEffect } from "react";
import { Button } from "/components/ui/button";
import { gallery } from "/sections";
import Card from "/components/Card";

import { useRouter } from "next/navigation";

function Page() {
  const router = useRouter();

  useEffect(() => {
    const trackVisit = async () => {
      try {
        await fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ page: "Gallery" }),
        });
      } catch (error) {
        console.error("Tracking error:", error);
      }
    };

    trackVisit();
  }, []);

  return (
    <div className="flex flex-col w-full bg-white min-h-screen pt-12 pb-24 font-sans">
      
      {/* 1. DONATE BANNER (Emerald Theme) */}
      <div className="w-full px-6 max-w-4xl mx-auto mb-16 cursor-pointer" onClick={() => router.push('/donate')}>
        <Button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xl md:text-2xl font-bold py-8 rounded-2xl shadow-lg transition-transform hover:-translate-y-1 border border-emerald-500">
          ❤️ Donate Now!
        </Button>
      </div>

      {/* 2. PAGE HEADER (Navy & Emerald Theme) */}
      <div className="text-center mb-16 px-6">
        <span className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4 border border-emerald-100">
          Memories & Milestones
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
          Our Photo Gallery <span className="hidden md:inline text-emerald-600">- Karma Jyoti</span>
        </h1>
        <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
      </div>

      {/* 3. GALLERY GRID (Cleaned up mobile responsiveness) */}
      {/* Removed the broken negative margins and hardcoded widths. It now naturally fits any screen. */}
      <div className="max-w-[1400px] mx-auto w-full px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {gallery.map((item) => (
            <Card key={item.route} item={item} />
          ))}
        </div>
      </div>
      
    </div>
  );
}

export default Page;