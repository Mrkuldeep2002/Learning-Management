"use client";
import React from "react";
import { Search, ArrowRight, Star } from "lucide-react";

const Landing = () => {
  return (
    <div className="w-full flex items-center justify-center min-h-[calc(100vh-100px)] py-12">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col lg:flex-row justify-between items-center gap-8">

        {/* Left Content */}
        <div className="w-full lg:w-1/2 flex flex-col gap-5 transition-all duration-700 ease-out transform translate-y-0 opacity-100">
          <div className="space-y-3">
            <h4 className="text-[#6b7280] font-semibold text-lg lg:text-xl tracking-wide">
              The Leader in Online Learning
            </h4>
            <h1 className="text-[#202020] text-4xl lg:text-5xl font-bold leading-[1.15]">
              Engaging &<br /> Accessible Online<br /> Courses For All
            </h1>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-full p-1.5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex items-center max-w-[500px] w-full mt-2 border border-gray-150">
            <div className="pl-4 text-[#ff4667] flex items-center justify-center">
              <Search size={20} strokeWidth={2.5} />
            </div>
            <input
              type="text"
              className="w-full outline-none text-gray-700 text-sm px-3 bg-transparent placeholder-gray-400"
              placeholder="Search School, Online educational centers, etc"
            />
            <button className="bg-[#ff4667] text-white h-10 w-10 rounded-full hover:bg-[#e03554] transition-all flex items-center justify-center shadow-md shadow-[#ff4667]/20 flex-shrink-0">
              <ArrowRight size={18} strokeWidth={2.5} className="text-white stroke-white" />
            </button>
          </div>

          {/* Trust Stats */}
          <div className="flex flex-col gap-1.5 mt-6">
            <p className="text-[#6b7280] text-base font-medium">
              Trusted by over 15K Users<br />worldwide since 2022
            </p>
            <div className="flex items-center gap-5 mt-1">
              <div className="text-4xl font-bold text-[#202020]">
                10K<span className="text-3xl font-medium">+</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="text-4xl font-bold text-[#202020]">
                  4.5
                </div>
                <div className="flex text-[#ffb54a]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" stroke="none" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end transition-all duration-700 ease-out transform scale-100 opacity-100">
          <img
            src="/hero-2.png"
            alt="Learning Illustration"
            className="w-full max-w-[480px] h-auto object-contain z-10"
          />
        </div>

      </div>
    </div>
  );
};

export default Landing;
