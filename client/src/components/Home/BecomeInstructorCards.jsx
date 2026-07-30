"use client";
import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const BecomeInstructorCards = () => {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative background shapes */}
      <img src="/bg/bg-5.png" alt="pattern 1" className="absolute bottom-0 left-0 w-28 h-auto opacity-40 pointer-events-none" />
      <img src="/bg/bg-6.png" alt="pattern 2" className="absolute bottom-0 right-0 w-28 h-auto opacity-40 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Become an Instructor Box (Purple Card) */}
          <motion.div 
            className="bg-[#392C7D] rounded-[20px] pt-10 px-10 pb-10 md:pb-0 min-h-[280px] relative overflow-hidden flex flex-col justify-between shadow-sm group hover:shadow-xl transition-all duration-300"
            whileHover={{ y: -5 }}
          >
            {/* Text Content (Width constrained to avoid image overlap) */}
            <div className="space-y-4 md:w-[58%] pb-6 z-10">
              <h3 className="text-2xl lg:text-3xl font-extrabold text-white">
                Become An Instructor
              </h3>
              <p className="text-gray-300 text-sm lg:text-base leading-relaxed">
                Top instructors from around the world teach millions of students on Mentoring.
              </p>
              <a 
                href="/become-instructor" 
                className="inline-flex items-center gap-2 bg-[#FF4667] text-white font-bold text-sm px-6 py-3.5 rounded-full hover:bg-[#ED1143] transition-colors duration-200 shadow-lg shadow-pink-900/20"
              >
                Register as Instructor <ArrowRight size={16} />
              </a>
            </div>
            
            {/* Absolute Positioned Corner Image */}
            <img 
              src="/feature-15.svg" 
              alt="Instructor Illustration" 
              className="absolute bottom-0 right-10 h-[220px] object-contain hidden md:block transition-transform duration-300 group-hover:scale-103 z-10"
            />
          </motion.div>

          {/* Transform Access To Education Box (Dark Card) */}
          <motion.div 
            className="bg-[#191919] rounded-[20px] pt-10 px-10 pb-10 md:pb-0 min-h-[280px] relative overflow-hidden flex flex-col justify-between shadow-sm group hover:shadow-xl transition-all duration-300"
            whileHover={{ y: -5 }}
          >
            {/* Text Content */}
            <div className="space-y-4 md:w-[58%] pb-6 z-10">
              <h3 className="text-2xl lg:text-3xl font-extrabold text-white">
                Transform Access To Education
              </h3>
              <p className="text-gray-300 text-sm lg:text-base leading-relaxed">
                Create an account to receive our newsletter course promotions.
              </p>
              <a 
                href="/register" 
                className="inline-flex items-center gap-2 bg-[#FF4667] text-white font-bold text-sm px-6 py-3.5 rounded-full hover:bg-[#ED1143] transition-colors duration-200 shadow-lg shadow-pink-900/20"
              >
                Register as Instructor <ArrowRight size={16} />
              </a>
            </div>

            {/* Absolute Positioned Corner Image */}
            <img 
              src="/feature-14.svg" 
              alt="Student Illustration" 
              className="absolute bottom-0 right-10 h-[220px] object-contain hidden md:block transition-transform duration-300 group-hover:scale-103 z-10"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BecomeInstructorCards;
