"use client";
import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    title: "Transformed My Career",
    text: "As an employer, the platform exceeded my expectations. We swiftly found top-tier talent for our company and the courses provided were highly structured and professional.",
    rating: 5,
    user: {
      name: "Brenda Slaton",
      role: "Designer",
      avatar: "/user/user-06.jpg"
    }
  },
  {
    title: "Enhanced My Study",
    text: "The LMS made managing my coursework simple and engaging, with everything I need easily accessible and organized. The instructors are incredibly supportive and knowledgeable.",
    rating: 5,
    user: {
      name: "Adrian Dennis",
      role: "Designer",
      avatar: "/user/user-12.jpg"
    }
  },
  {
    title: "Simplified Learning",
    text: "All courses are incredibly helpful in helping people achieve their goals. The support team is fast, and the practical labs gave me real hands-on programming experience.",
    rating: 5,
    user: {
      name: "John Smith",
      role: "Developer",
      avatar: "/user/user-36.jpg"
    }
  },
  {
    title: "Exceptional Content",
    text: "This platform is absolutely state-of-the-art. It features rich visual assets and top-notch teachers. Our whole engineering team improved their skillset within a few months.",
    rating: 5,
    user: {
      name: "Stella Johnson",
      role: "Product Lead",
      avatar: "/user/user-09.jpg"
    }
  }
];

// Append first card to the end for seamless wrap-around slide logic
const displayTestimonials = [...testimonials, testimonials[0]];

const Testimonials = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % testimonials.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [isHovered, startIndex]);

  const translateX = isDesktop
    ? `calc(-${startIndex * 50}% - ${startIndex * 12}px)`
    : `calc(-${startIndex * 100}% - ${startIndex * 24}px)`;

  return (
    <section className="py-24 bg-[#FAF9FF] relative overflow-hidden">
      {/* Decorative background shapes */}
      <img src="/bg/about-bg-01.png" alt="pattern 1" className="absolute top-10 left-10 w-24 h-auto opacity-40 pointer-events-none" />
      <img src="/bg/about-bg-02.png" alt="pattern 2" className="absolute bottom-10 right-10 w-28 h-auto opacity-40 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading, Carousel & Dots controls (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <h2 className="text-3xl lg:text-[32px] font-extrabold text-gray-900 leading-[48px]">
                What People Say About Us ❤️
              </h2>
              <p className="text-gray-500 font-medium text-sm lg:text-base leading-relaxed">
                Read what our satisfied clients have to say about their experiences with our platform.
              </p>
            </div>

            {/* Slider cards wrapper */}
            <div 
              className="overflow-hidden w-full py-4 relative"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <motion.div
                className="flex gap-6 w-full"
                animate={{ x: translateX }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              >
                {displayTestimonials.map((item, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-full md:w-[calc(50%-12px)] bg-white p-5 rounded-[10px] border border-[#E9ECEF] shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Stars */}
                      <div className="flex text-[#FFC107] gap-1">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" stroke="none" />
                        ))}
                      </div>

                      {/* Testimonial Title */}
                      <h3 className="text-lg font-bold text-gray-900 leading-snug">
                        "{item.title}"
                      </h3>

                      {/* Testimonial Text */}
                      <p className="text-gray-600 text-xs leading-relaxed italic mb-[30px]">
                        "{item.text}"
                      </p>
                    </div>

                    {/* Profile info */}
                    <div className="flex items-center gap-3 pt-4 border-t border-[#F1F3F5] mt-auto">
                      <img
                        src={item.user.avatar}
                        alt={item.user.name}
                        className="w-[45px] h-[45px] rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900 text-xs mb-0.5">
                          {item.user.name}
                        </h4>
                        <p className="text-[10px] text-gray-400 font-semibold">
                          {item.user.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Slider Dots */}
            <div className="flex items-center gap-2 mt-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setStartIndex(index)}
                  className={`transition-all duration-300 ${
                    startIndex === index 
                      ? "w-6 h-2 bg-[#FF3E6C] rounded-full" 
                      : "w-2 h-2 bg-[#E9ECEF] hover:bg-gray-300 rounded-full"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Illustration section (5 cols) */}
          <div className="lg:col-span-5 relative hidden lg:flex justify-center lg:justify-end">
            <div className="relative pl-0 xl:pl-[70px] w-full max-w-[320px] xl:max-w-[390px]">
              {/* Main Image */}
              <img
                src="/feature-23.jpg"
                alt="Happy People"
                className="w-full h-auto object-cover rounded-[10px] border-4 border-white shadow-xl"
              />

              {/* Floating Reviews Badge */}
              <div className="absolute left-0 top-[10px] bg-[#1A1A1D] p-[20px] rounded-tl-[30px] rounded-tr-[30px] rounded-bl-[30px] rounded-br-none shadow-[0px_4px_4px_0px_rgba(212,212,212,0.25)] z-10 hidden xl:inline-flex">
                <div className="flex flex-col items-center gap-2">
                  <div className="flex -space-x-2 items-center">
                    <img className="w-8 h-8 rounded-full border border-white object-cover" src="/user/user-01.jpg" alt="u1" />
                    <img className="w-8 h-8 rounded-full border border-white object-cover" src="/user/user-35.jpg" alt="u2" />
                    <img className="w-8 h-8 rounded-full border border-white object-cover" src="/user/user-09.jpg" alt="u3" />
                    <img className="w-8 h-8 rounded-full border border-white object-cover" src="/user/user-06.jpg" alt="u4" />
                    <img className="w-8 h-8 rounded-full border border-white object-cover" src="/user/user-36.jpg" alt="u5" />
                  </div>
                  <p className="text-white text-xs font-semibold text-center mb-0">
                    <span className="text-[#FF3E6C] font-bold">200+</span> Reviews
                  </p>
                </div>
              </div>
            </div>

            {/* Stable Arrow */}
            <img 
              src="/bg/arrow.png" 
              alt="arrow pointer" 
              className="absolute top-[10%] left-[-100px] xl:left-[-30px] z-0 hidden xl:block pointer-events-none"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
