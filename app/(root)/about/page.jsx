"use client";
import React, { useEffect } from "react";
import { Button } from "/components/ui/button";
import { useRouter } from "next/navigation";

function Page() {
  const router = useRouter();

  // useEffect(() => {
  //     const trackVisit = async () => {
  //       try {
  //         await fetch("/api/track", {
  //           method: "POST",
  //           headers: { "Content-Type": "application/json" },
  //           body: JSON.stringify({ page: "About" }),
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

      {/* 2. PAGE HEADER */}
      <div className="text-center mb-16 px-6">
        <span className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4 border border-emerald-100">
          Discover Our Roots
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
          About Karma Jyoti
        </h1>
        <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
      </div>

      {/* 3. MAIN CONTENT (Structured into clean, modern cards) */}
      <div className="max-w-[1200px] mx-auto w-full px-6 flex flex-col gap-8">
        
        {/* Introduction Card */}
        <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="text-emerald-500">🏢</span> Who We Are
          </h2>
          <div className="space-y-4 text-slate-600 text-base md:text-lg leading-relaxed">
            <p>
              Karma Jyoti is a not-for-profit group functional in Dhanbad, Jharkhand. It was formed by a group of scholars of the <strong>Indian Institute of Technology (Indian School of Mines), Dhanbad</strong> on 20th February, 2015. 
            </p>
            <p>
              Our aim is uplifting society from the very basic aspects like education, healthcare, sports, art, and culture through free teaching and social awareness.
            </p>
            <p className="inline-block mt-4 px-4 py-2 bg-emerald-100 text-emerald-800 rounded-lg text-sm font-semibold border border-emerald-200">
              ✓ Approved under the Centre of Societal Mission (CSM), IIT (ISM) Dhanbad w.e.f. 27/04/2015.
            </p>
          </div>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="text-emerald-500">👁️</span> Our Vision
            </h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              Karma Jyoti envisions enlightening the lives of the indigent and marginalized sections of society.
            </p>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="text-emerald-500">🎯</span> Our Mission
            </h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              To alleviate the lives of underprivileged children and youth through education, healthcare, and skill development programs, notwithstanding caste, gender, race, religion, or political affiliation.
            </p>
          </div>
        </div>

        {/* Objectives Card */}
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="text-emerald-500">📋</span> Our Objectives
          </h2>
          <ul className="space-y-4 text-slate-600 text-base md:text-lg leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="text-emerald-500 mt-1">✓</span> 
              <span>To provide quality education to underprivileged children in the society.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-500 mt-1">✓</span> 
              <span>To provide comprehensive solutions to address public health.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-500 mt-1">✓</span> 
              <span>To provide facilities for sports, art, and cultural activities to the indigent/underprivileged.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-500 mt-1">✓</span> 
              <span>To provide easy and direct access to information for semi-skilled training (RSETIs) to underprivileged youth for livelihood.</span>
            </li>
          </ul>
        </div>

      </div>

      {/* 4. ACTIVE CENTRES */}
      <div className="max-w-[1400px] mx-auto w-full px-6 mt-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Active Centres</h2>
          <div className="h-1 w-16 bg-emerald-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 text-xl group-hover:scale-110 transition-transform">🏫</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">NLHC IIT(ISM)</h3>
            <p className="text-slate-600 text-sm">School Class 9th and 10th</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 text-xl group-hover:scale-110 transition-transform">🏡</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">HIRAPUR</h3>
            <p className="text-slate-600 text-sm">Hindu Mission Orphanage Class 8th to 12th</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 text-xl group-hover:scale-110 transition-transform">🎓</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">SAC IIT(ISM)</h3>
            <p className="text-slate-600 text-sm">Class 11th, 12th and IIT-JEE</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 text-xl group-hover:scale-110 transition-transform">🎒</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">BAGULA BASTI</h3>
            <p className="text-slate-600 text-sm">Primary School</p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Page;