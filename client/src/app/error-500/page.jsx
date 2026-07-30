// src/app/error-500/page.jsx
"use client";
import React from "react";
import Link from "next/link";

export default function Error500Page() {
  return (
    <div className="min-h-screen bg-[#FAF9FF] flex flex-col justify-between p-6 relative overflow-hidden">
      
      {/* Floating Background Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <img src="/error/img-01.svg" alt="" className="absolute left-[5%] top-[12%] w-16 md:w-24 h-auto opacity-50" />
        <img src="/error/img-02.svg" alt="" className="absolute right-[5%] top-[15%] w-12 md:w-16 h-auto opacity-50" />
        <img src="/error/img-03.svg" alt="" className="absolute left-[8%] bottom-[25%] w-14 md:w-20 h-auto opacity-50" />
        <img src="/error/img-04.svg" alt="" className="absolute right-[10%] bottom-[15%] w-20 md:w-28 h-auto opacity-50" />
        <img src="/error/img-05.svg" alt="" className="absolute left-[20%] top-[25%] w-10 h-auto opacity-20" />
        <img src="/error/img-06.svg" alt="" className="absolute right-[25%] bottom-[25%] w-12 h-auto opacity-20" />
      </div>

      {/* Header Logo */}
      <header className="flex justify-center md:justify-start relative z-10">
        <Link href="/">
          <img src="/logo.svg" alt="Dreams LMS Logo" className="h-10 object-contain" />
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center py-10 relative z-10 w-full max-w-[570px] mx-auto space-y-6">
        <div className="w-full text-center space-y-6">
          <img
            src="/error/error-02.svg"
            alt="500 Internal Server Error"
            className="w-full max-w-[480px] md:max-w-[520px] h-auto mx-auto object-contain"
          />
          <div className="space-y-2">
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight">
              Server Error
            </h3>
            <p className="text-gray-500 text-xs leading-relaxed px-4">
              The server encountered an internal error or misconfiguration and was unable to complete your request. Please try again later.
            </p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="inline-block bg-[#ff4667] text-white-100 px-8 py-3.5 rounded-full font-bold text-xs hover:bg-[#e03554] shadow-md shadow-[#ff4667]/20 transition-all uppercase tracking-wider"
          >
            Refresh Page
          </button>
        </div>
      </main>

      {/* Footer copyright */}
      <footer className="text-center text-[10px] font-bold text-gray-400 relative z-10">
        &copy; {new Date().getFullYear()} DreamsLMS. All rights reserved.
      </footer>
    </div>
  );
}
