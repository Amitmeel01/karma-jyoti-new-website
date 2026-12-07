"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { navLinks } from "/sections";
import { usePathname } from "next/navigation";

function Sidebar() {
  const pathName = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState({});
  const dropdownRefs = useRef({});

  const toggleDropdown = (label) => {
    setIsDropdownOpen((prevState) => ({
      ...prevState,
      [label]: !prevState[label],
    }));
  };

  const handleClickOutside = (event) => {
    Object.keys(dropdownRefs.current).forEach((key) => {
      if (
        dropdownRefs.current[key] &&
        !dropdownRefs.current[key].contains(event.target)
      ) {
        setIsDropdownOpen((prevState) => ({ ...prevState, [key]: false }));
      }
    });
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-slate-900 shadow-md px-4 xl:px-8 py-5 flex items-center justify-between sticky top-0 z-50">
      
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 xl:gap-3 shrink-0 mr-2">
        <Image
          src="/images/logo.jpg"
          alt="KarmaJyoti Logo"
          width={50}
          height={50}
          className="rounded-full bg-white p-1 shrink-0"
        />
        <span className="text-xl xl:text-2xl font-bold text-white tracking-widest">KARMAJYOTI</span>
      </Link>

      {/* Desktop Navigation Links & Donate Button */}
      <nav className="w-full flex justify-end items-center gap-3 xl:gap-6">
        <ul className="flex items-center gap-1 xl:gap-4">
          {navLinks.map((item, index) => {
            const isActive = item.route === pathName;

            if (item.subLinks) {
              return (
                <li key={index} className="relative group" ref={(el) => (dropdownRefs.current[item.label] = el)}>
                  <button
                    onClick={() => toggleDropdown(item.label)}
                    className={`flex items-center gap-2 px-2 xl:px-4 py-2 rounded-full text-sm xl:text-base font-medium transition-all duration-300 whitespace-nowrap ${
                      isActive ? "bg-emerald-500/10 text-emerald-400" : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800"
                    }`}
                  >
                    {/* FIXED ICON: No filters, just opacity */}
                    <div className="w-5 h-5 xl:w-6 xl:h-6 shrink-0 relative flex items-center justify-center block">
                      <Image 
                        src={item.icon} 
                        alt={item.label} 
                        width={24} 
                        height={24} 
                        className={`object-contain w-full h-full transition-opacity ${isActive ? "opacity-100" : "opacity-70 group-hover:opacity-100"}`} 
                      />
                    </div>
                    {item.label}
                    <span className="text-[10px] ml-1">{isDropdownOpen[item.label] ? "▲" : "▼"}</span>
                  </button>
                  
                  {/* Dropdown Menu */}
                  {isDropdownOpen[item.label] && (
                    <ul className="absolute right-0 mt-3 w-48 bg-white shadow-xl rounded-xl overflow-hidden border border-slate-100 flex flex-col z-50">
                      {item.subLinks.map((subItem, subIndex) => (
                        <li key={subIndex} className="hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-none">
                          <Link
                            className="flex items-center gap-3 p-4 text-slate-700 hover:text-emerald-600 font-medium text-sm"
                            href={subItem.route}
                            onClick={() => setIsDropdownOpen((prevState) => ({ ...prevState, [item.label]: false }))}
                          >
                            <div className="w-5 h-5 shrink-0 relative flex items-center justify-center block">
                                <Image src={subItem.icon} alt={subItem.label} width={20} height={20} className="object-contain w-full h-full" />
                            </div>
                            {subItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            }

            return (
              <li key={index} className="group">
                <Link
                  href={item.route}
                  className={`flex items-center gap-2 px-2 xl:px-4 py-2 rounded-full text-sm xl:text-base font-medium transition-all duration-300 whitespace-nowrap ${
                    isActive ? "bg-emerald-500/10 text-emerald-400" : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800"
                  }`}
                >
                  {/* FIXED ICON: No filters, just opacity */}
                  <div className="w-5 h-5 xl:w-6 xl:h-6 shrink-0 relative flex items-center justify-center block">
                    <Image 
                      src={item.icon} 
                      alt={item.label} 
                      width={24} 
                      height={24} 
                      className={`object-contain w-full h-full transition-opacity ${isActive ? "opacity-100" : "opacity-70 group-hover:opacity-100"}`} 
                    />
                  </div>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* EMERALD DONATE BUTTON */}
        <Link
          href="/donate"
          className="flex items-center gap-2 px-6 xl:px-8 py-2.5 bg-emerald-600 text-white text-sm xl:text-base font-bold rounded-full shadow-lg hover:bg-emerald-500 hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap shrink-0"
        >
          Donate Now
        </Link>
      </nav>
    </header>
  );
}

export default Sidebar;