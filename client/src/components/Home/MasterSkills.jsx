"use client";
import React from "react";
import { motion } from "framer-motion";

const MasterSkills = () => {
  const points = [
    {
      icon: "/icons/icon-22.svg",
      text: "Stay motivated with engaging instructors",
    },
    {
      icon: "/icons/icon-17.svg",
      text: "Keep up with in the latest in cloud",
    },
    {
      icon: "/icons/icon-23.svg",
      text: "Get certified with 100+ certification courses",
    },
    {
      icon: "/icons/icon-16.svg",
      text: "Build skills your way, from labs to courses",
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-pink-500 font-bold text-sm lg:text-lg tracking-wide uppercase">
                What's New
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                Master the skills to drive your career
              </h2>
            </div>
            
            <p className="text-gray-500 text-base lg:text-lg leading-relaxed">
              Get certified, master modern tech skills, and level up your career — whether you’re
              starting out or a seasoned pro. 95% of eLearning learners report our hands-on
              content directly helped their careers.
            </p>

            {/* Checklist Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {points.map((point, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="w-12 h-12 flex-shrink-0 flex items-center justify-content-center bg-pink-50 rounded-lg p-2.5">
                    <img src={point.icon} alt="Icon" className="w-full h-full object-contain" />
                  </div>
                  <p className="text-gray-700 text-sm font-semibold leading-snug">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Animated Illustration */}
          <div className="relative flex justify-center items-center lg:pl-10 w-full">
            
            {/* Main Student Image and Badges Container (Full column width with top padding padding to prevent clipping) */}
            <div className="relative w-full pt-16 pb-12">
              {/* Background Pattern */}
              <img 
                src="/bg-2.png" 
                alt="Background pattern" 
                className="absolute top-0 left-0 right-0 mx-auto z-0 object-contain w-[90%] max-w-[450px]"
              />

              {/* Main Student Image */}
              <img 
                src="/feature-16.png" 
                alt="Student Master Skills" 
                className="w-full max-w-[400px] h-auto object-contain mx-auto relative z-10 block"
              />

              {/* Floating Badge 1 - Top Left */}
              <motion.img 
                src="/icons/icon-18.svg" 
                alt="floating icon 1" 
                className="absolute top-[-20px] left-[-20px] w-20 h-20 md:w-24 md:h-24 z-20 object-contain"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating Badge 2 - Top Right */}
              <motion.img 
                src="/icons/icon-19.svg" 
                alt="floating icon 2" 
                className="absolute top-[-30px] right-[-20px] w-20 h-20 md:w-24 md:h-24 z-20 object-contain"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating Badge 3 - Bottom Left */}
              <motion.img 
                src="/icons/icon-20.svg" 
                alt="floating icon 3" 
                className="absolute bottom-[60px] left-[-30px] w-20 h-20 md:w-24 md:h-24 z-20 object-contain"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating Badge 4 - Bottom Right */}
              <motion.img 
                src="/icons/icon-21.svg" 
                alt="floating icon 4" 
                className="absolute bottom-4 right-[-30px] w-20 h-20 md:w-24 md:h-24 z-20 object-contain"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default MasterSkills;
