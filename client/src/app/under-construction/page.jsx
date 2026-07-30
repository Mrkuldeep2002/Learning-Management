// src/app/under-construction/page.jsx
"use client";
import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function UnderConstructionPage() {
  return (
    <div className="min-h-screen bg-[#FAF9FF] flex flex-col justify-between p-6 relative overflow-hidden">
      
      {/* Floating Background Shapes (Exactly like DreamsLMS error-box background) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <img src="/error/img-01.svg" alt="" className="absolute left-[5%] top-[12%] w-16 md:w-24 h-auto opacity-50" />
        <img src="/error/img-02.svg" alt="" className="absolute right-[5%] top-[15%] w-12 md:w-16 h-auto opacity-50" />
        <img src="/error/img-03.svg" alt="" className="absolute left-[8%] bottom-[25%] w-14 md:w-20 h-auto opacity-50" />
        <img src="/error/img-04.svg" alt="" className="absolute right-[10%] bottom-[15%] w-20 md:w-28 h-auto opacity-50" />
        <img src="/error/img-05.svg" alt="" className="absolute left-[20%] top-[25%] w-10 h-auto opacity-20" />
        <img src="/error/img-06.svg" alt="" className="absolute right-[25%] bottom-[25%] w-12 h-auto opacity-20" />
      </div>

      {/* Main Wrapper */}
      <div className="flex-grow flex flex-col items-center justify-center py-10 relative z-10 w-full max-w-[570px] mx-auto space-y-8">
        
        {/* Logo */}
        <div className="text-center">
          <Link href="/">
            <img src="/logo.svg" alt="Dreams LMS Logo" className="h-10 mx-auto object-contain" />
          </Link>
        </div>

        {/* Content Image (error-03.svg) */}
        <div className="w-full max-w-[480px] md:max-w-[520px]">
          <img src="/error/error-03.svg" alt="Under Construction Illustration" className="w-full h-auto object-contain" />
        </div>

        {/* Heading & Subtitle */}
        <div className="text-center space-y-3 px-4">
          <h3 className="text-2xl md:text-3xl font-black text-gray-900">
            The Website is Under
            <span className="text-[#ff4667] ml-2">Construction</span>
          </h3>
          <p className="text-gray-500 text-xs md:text-sm font-semibold leading-relaxed">
            We are working on fixing the problem. We back soon
          </p>
        </div>

        {/* Back to Home Button */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex bg-[#342777] text-white-100 hover:bg-[#ff4667] px-8 py-3.5 rounded-full font-bold text-xs shadow-md shadow-[#342777]/20 transition-all uppercase tracking-wider items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>

      </div>

      {/* Footer copyright */}
      <footer className="text-center text-[10px] font-bold text-gray-400 relative z-10">
        &copy; {new Date().getFullYear()} DreamsLMS. All rights reserved.
      </footer>
    </div>
  );
}
