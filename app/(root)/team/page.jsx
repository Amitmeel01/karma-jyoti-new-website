"use client";

import React, { useEffect } from "react";
import { Button } from "/components/ui/button";
import { useRouter } from "next/navigation";
import { team } from "/sections";
import Team from "/components/Team";

function Page() {
  const router = useRouter();

  // useEffect(() => {
  //     const trackVisit = async () => {
  //       try {
  //         await fetch("/api/track", {
  //           method: "POST",
  //           headers: { "Content-Type": "application/json" },
  //           body: JSON.stringify({ page: "Team" }),
  //         });
  //       } catch (error) {
  //         console.error("Tracking error:", error);
  //       }
  //     };
  //     trackVisit();
  // }, []);

  return (
    <div className="flex flex-col w-full bg-white min-h-screen pt-12 pb-24 font-sans">
      
      {/* 1. DONATE BANNER */}
      <div className="w-full px-6 max-w-4xl mx-auto mb-16 cursor-pointer" onClick={() => router.push("/donate")}>
        <Button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xl md:text-2xl font-bold py-8 rounded-2xl shadow-lg transition-transform hover:-translate-y-1 border border-emerald-500">
          ❤️ Donate Now!
        </Button>
      </div>

      {/* 2. MAIN PAGE HEADER */}
      <div className="text-center mb-16 px-6">
        <span className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4 border border-emerald-100">
          Meet The People Behind It All
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
          Karma Jyoti Team
        </h1>
        <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
      </div>

      {/* 3. TEAM GRID (Cleaned up responsiveness - No negative margins) */}
      <div className="max-w-[1400px] mx-auto w-full px-6 lg:px-12 flex flex-col gap-24">
        
        {/* Main Team */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.slice(0, 3).map((item) => (
              <Team key={item.name} item={item} />
            ))}
          </div>
        </section>

        {/* Heads */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Heads</h2>
            <div className="h-1 w-12 bg-emerald-400 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.slice(3, 9).map((item) => (
              <Team key={item.name} item={item} />
            ))}
          </div>
        </section>

        {/* Co-ordinators */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Co-ordinators</h2>
            <div className="h-1 w-12 bg-emerald-400 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.slice(9, 17).map((item) => (
              <Team key={item.name} item={item} />
            ))}
          </div>
        </section>

        {/* Faculty Team */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Faculty Team</h2>
            <div className="h-1 w-12 bg-emerald-400 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.slice(17, 22).map((item) => (
              <Team key={item.name} item={item} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default Page;