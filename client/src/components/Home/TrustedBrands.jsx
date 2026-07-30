"use client";
import React from "react";

const TrustedBrands = () => {
  const logos = [
    "/client/22.svg",
    "/client/23.svg",
    "/client/24.svg",
    "/client/25.svg",
    "/client/26.svg",
    "/client/27.svg",
  ];

  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <span className="text-pink-500 font-bold text-xs uppercase tracking-widest mb-2 block">
            Trusted By
          </span>
          <h2 className="text-2xl font-bold text-gray-800">
            500+ Leading Universities And Companies
          </h2>
        </div>

        {/* Infinite Scrolling Marquee Wrapper */}
        <div className="w-full flex overflow-x-hidden gap-16 select-none relative py-4">
          
          {/* Logo Track 1 */}
          <div className="flex shrink-0 justify-around min-w-full gap-16 animate-marquee items-center">
            {logos.map((logo, idx) => (
              <img
                key={`logo1-${idx}`}
                src={logo}
                alt="Partner Brand Logo"
                className="h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
              />
            ))}
          </div>

          {/* Logo Track 2 - Duplicated for Seamless Loop */}
          <div className="flex shrink-0 justify-around min-w-full gap-16 animate-marquee items-center" aria-hidden="true">
            {logos.map((logo, idx) => (
              <img
                key={`logo2-${idx}`}
                src={logo}
                alt="Partner Brand Logo"
                className="h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Custom Marquee Style Injected safely in App Router */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee {
            animation: marquee 25s linear infinite;
          }
        `
      }} />
    </section>
  );
};

export default TrustedBrands;
