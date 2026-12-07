"use client";
import Image from "next/image";
import React from "react";
import { Button } from "/components/ui/button";
import { useRouter } from "next/navigation";

function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col w-full bg-white pb-20 font-sans">
      
      {/* 1. FULL-WIDTH BANNER IMAGE (Uncropped & Pure White Background) */}
      <section className="w-full pt-8 px-4 md:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto rounded-2xl overflow-hidden shadow-lg border border-slate-200">
          <Image
            src="/images/jumbotron_1200.jpg"
            width={1200}
            height={600}
            alt="Karma Jyoti Banner"
            className="w-full h-auto object-contain"
            priority
          />
        </div>
      </section>

      {/* 2. TEXT & CALL TO ACTION */}
      <section className="bg-white w-full pt-12 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <span className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest rounded-full mb-6 border border-emerald-100">
            IIT (ISM) Dhanbad Initiative
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
            Educate a Child. <span className="text-emerald-600">Empower a Nation.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
            Today&apos;s young readers are tomorrow&apos;s leaders. Join us in uplifting society through quality education, healthcare, and social care.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => router.push("/donate")}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-base md:text-lg font-bold px-10 py-6 rounded-full shadow-lg transition-transform hover:-translate-y-1"
            >
              Make an Impact
            </Button>
            <Button
              onClick={() => window.open("https://www.youtube.com/watch?v=C-b6Kod7VMM", "_blank")}
              className="bg-white hover:bg-slate-50 text-slate-900 text-base md:text-lg font-bold px-10 py-6 rounded-full border border-slate-300 transition-all shadow-sm"
            >
              Watch Video
            </Button>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section className="bg-white py-20 px-6 w-full text-center border-t border-slate-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">About Karma Jyoti</h2>
          <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-slate-600 leading-relaxed">
            Karma Jyoti is a non-profit voluntary organization run by scholars and students of IIT (ISM) Dhanbad. 
            We are dedicated to equipping underprivileged children with the education, life skills, and character 
            they need to build empowered lives, while spreading smiles across society.
          </p>
        </div>
      </section>

      {/* 4. MISSION & VISION */}
      <section className="bg-white py-10 px-6 w-full">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white p-10 md:p-12 rounded-2xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center mb-6 text-2xl">🎯</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              To create a world where everyone has equal opportunities to realize their full potential, 
              regardless of background or circumstances. A society where no one is left behind and every individual can thrive.
            </p>
          </div>
          
          <div className="bg-white p-10 md:p-12 rounded-2xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center mb-6 text-2xl">🔥</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              Upliftment of underprivileged communities by ensuring direct access to education, healthcare, and basic necessities, 
              striving toward a future where our support is no longer needed.
            </p>
          </div>
        </div>
      </section>

      {/* 5. CORE INITIATIVES */}
      <section className="bg-white py-20 px-6 w-full border-t border-slate-100 mt-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Our Core Initiatives</h2>
            <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-8 rounded-2xl bg-white shadow-md border border-slate-100 hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-white shadow-sm border border-slate-200 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">📚</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Free Education</h3>
              <p className="text-slate-600 leading-relaxed">Providing high-quality evening tuitions and learning resources to students from surrounding communities.</p>
            </div>
            
            <div className="p-8 rounded-2xl bg-white shadow-md border border-slate-100 hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-white shadow-sm border border-slate-200 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">🏥</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Healthcare</h3>
              <p className="text-slate-600 leading-relaxed">Organizing health checkup camps, distributing basic medicines, and promoting sanitation awareness.</p>
            </div>
            
            <div className="p-8 rounded-2xl bg-white shadow-md border border-slate-100 hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-white shadow-sm border border-slate-200 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">🌱</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Social Awareness</h3>
              <p className="text-slate-600 leading-relaxed">Conducting community engagement, environmental campaigns, and recreational sessions for kids.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LATEST UPDATES & EVENTS */}
      <section className="bg-slate-900 py-24 px-6 w-full mt-10 rounded-t-[3rem]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">Happenings at Karma Jyoti</h2>
            <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div
              className="group relative h-[360px] md:h-[450px] rounded-3xl overflow-hidden cursor-pointer shadow-xl"
              onClick={() => router.push("/news")}
            >
              <Image 
                src="/images/update.jpg" 
                fill 
                alt="Updates" 
                className="object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 text-white">
                <span className="inline-block px-3 py-1 bg-emerald-600 text-xs font-bold uppercase tracking-wider rounded-full mb-3">News</span>
                <h3 className="text-3xl font-bold mb-2">Recent Updates</h3>
                <p className="text-slate-300">Stay informed with our latest announcements.</p>
              </div>
            </div>

            <div
              className="group relative h-[360px] md:h-[450px] rounded-3xl overflow-hidden cursor-pointer shadow-xl"
              onClick={() => router.push("/gallery")}
            >
              <Image 
                src="/images/events.jpg" 
                fill 
                alt="Events" 
                className="object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 text-white">
                <span className="inline-block px-3 py-1 bg-emerald-600 text-xs font-bold uppercase tracking-wider rounded-full mb-3">Gallery</span>
                <h3 className="text-3xl font-bold mb-2">Our Events</h3>
                <p className="text-slate-300">Explore our photo gallery and past initiatives.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;