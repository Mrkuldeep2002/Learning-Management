// src/app/coming-soon/page.jsx
"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function ComingSoonPage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 54,
    hours: 10,
    minutes: 47,
    seconds: 0
  });

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    // Target date: 54 days in the future to match template style
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 54);

    const interval = setInterval(() => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference <= 0) {
        clearInterval(interval);
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor((difference % (1000 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail("");
    }, 3000);
  };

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

        {/* Heading Topic */}
        <div className="text-center space-y-2">
          <h3 className="text-2xl md:text-3xl font-black text-gray-900">
            We are Coming
            <span className="text-[#ff4667] ml-2">Soon!!!</span>
          </h3>
          <p className="text-gray-500 text-xs font-semibold">Stay tuned for something amazing</p>
        </div>

        {/* Countdown timer */}
        <div className="flex items-center justify-center gap-3 md:gap-5 flex-wrap">
          <div className="text-center">
            <span className="block text-2xl md:text-4xl font-black text-gray-900 bg-white-100 border border-gray-100 rounded-xl p-3 px-5 shadow-sm min-w-[70px]">
              {String(timeLeft.days).padStart(2, "0")}
            </span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 block">days</span>
          </div>

          <span className="text-xl font-bold text-gray-400 mt-[-20px] hidden sm:inline">&bull;</span>

          <div className="text-center">
            <span className="block text-2xl md:text-4xl font-black text-gray-900 bg-white-100 border border-gray-100 rounded-xl p-3 px-5 shadow-sm min-w-[70px]">
              {String(timeLeft.hours).padStart(2, "0")}
            </span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 block">Hrs</span>
          </div>

          <span className="text-xl font-bold text-gray-400 mt-[-20px] hidden sm:inline">&bull;</span>

          <div className="text-center">
            <span className="block text-2xl md:text-4xl font-black text-gray-900 bg-white-100 border border-gray-100 rounded-xl p-3 px-5 shadow-sm min-w-[70px]">
              {String(timeLeft.minutes).padStart(2, "0")}
            </span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 block">Min</span>
          </div>

          <span className="text-xl font-bold text-gray-400 mt-[-20px] hidden sm:inline">&bull;</span>

          <div className="text-center">
            <span className="block text-2xl md:text-4xl font-black text-gray-900 bg-white-100 border border-gray-100 rounded-xl p-3 px-5 shadow-sm min-w-[70px]">
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 block">Sec</span>
          </div>
        </div>

        {/* Content Image (coming-soon.svg) */}
        <div className="w-full max-w-[480px] md:max-w-[520px]">
          <img src="/error/coming-soon.svg" alt="Coming Soon Illustration" className="w-full h-auto object-contain" />
        </div>

        {/* Form notify me */}
        <div className="w-full px-6 text-center space-y-3">
          <b className="text-xs text-gray-700 block">Notify me when the website is launched</b>
          
          {subscribed ? (
            <div className="bg-green-50 text-green-600 text-xs p-3.5 rounded-xl border border-green-100 font-bold">
              Subscribed! We will notify you at your email.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="bg-white-100 border border-gray-100 rounded-xl p-1.5 flex items-center shadow-sm max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-transparent text-xs px-3 outline-none text-gray-800 placeholder-gray-400"
              />
              <button
                type="submit"
                className="bg-[#342777] text-white-100 hover:bg-[#ff4667] px-6 py-2.5 rounded-lg font-bold text-xs transition-colors flex-shrink-0 shadow-sm"
              >
                Notify Me!
              </button>
            </form>
          )}
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-3">
          {["facebook", "instagram", "twitter", "linkedin"].map((social, idx) => (
            <a
              key={idx}
              href="javascript:void(0);"
              className="h-9 w-9 bg-white-100 rounded-full border border-gray-100 shadow-sm flex items-center justify-center text-xs text-gray-500 hover:text-[#ff4667] hover:border-[#ff4667]/20 transition-all uppercase font-bold"
            >
              {social[0]}
            </a>
          ))}
        </div>

      </div>

    </div>
  );
}
