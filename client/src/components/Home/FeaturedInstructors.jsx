"use client";
import React, { useState, useEffect, useRef } from "react";
import { Star, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const instructors = [
  {
    name: "Joyce Pence",
    role: "Lead Designer",
    image: "/instructor/instructor-05.jpg",
    rating: "4.8",
    reviews: 157,
  },
  {
    name: "Edith Dorsey",
    role: "Accountant",
    image: "/instructor/instructor-06.jpg",
    rating: "4.9",
    reviews: 20,
  },
  {
    name: "Ruben Holmesr",
    role: "Architect",
    image: "/instructor/instructor-07.jpg",
    rating: "4.8",
    reviews: 157,
  },
  {
    name: "Carol Magner",
    role: "Lead Designer",
    image: "/instructor/instructor-08.jpg",
    rating: "5.0",
    reviews: 218,
  },
  {
    name: "Joyce Pence",
    role: "Lead Designer",
    image: "/instructor/instructor-05.jpg",
    rating: "4.8",
    reviews: 157,
  },
  {
    name: "Edith Dorsey",
    role: "Accountant",
    image: "/instructor/instructor-06.jpg",
    rating: "4.9",
    reviews: 20,
  },
];

const FeaturedInstructors = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);

  const isDragging = useRef(false);
  const startX = useRef(0);

  // Responsive items count listener
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(4);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.max(1, instructors.length - itemsPerPage + 1);

  // Clamp current page if itemsPerPage changes dynamically
  useEffect(() => {
    if (currentPage >= totalPages) {
      setCurrentPage(totalPages - 1);
    }
  }, [itemsPerPage, totalPages, currentPage]);

  // Touch and Mouse swipe handlers
  const handleStart = (clientX) => {
    isDragging.current = true;
    startX.current = clientX;
  };

  const handleMove = (clientX) => {
    if (!isDragging.current) return;
    const walk = clientX - startX.current;
    
    // Swipe left (next page)
    if (walk < -50) {
      if (currentPage < totalPages - 1) {
        setCurrentPage((prev) => prev + 1);
        isDragging.current = false;
      }
    }
    // Swipe right (prev page)
    if (walk > 50) {
      if (currentPage > 0) {
        setCurrentPage((prev) => prev - 1);
        isDragging.current = false;
      }
    }
  };

  const handleEnd = () => {
    isDragging.current = false;
  };

  // Card Content UI markup
  const renderCard = (inst) => (
    <div className="flex flex-col items-center text-center bg-white border border-[#E9ECEF] p-6 rounded-[10px] relative transition-shadow duration-300 hover:shadow-lg h-full select-none">
      {/* Top Heart Favourite overlay */}
      <div className="absolute top-4 right-4 z-10">
        <button className="text-gray-400 hover:text-pink-500 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Circle Image & Verify Badge */}
      <div className="instructor-img relative mb-6">
        <img
          src={inst.image}
          alt={inst.name}
          draggable="false"
          className="w-[180px] h-[180px] rounded-full object-cover border-[3px] border-white shadow-sm pointer-events-none select-none"
        />
        <span className="verify absolute bottom-1 right-5 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-md border border-gray-100">
          <img src="/icons/verify-icon.svg" alt="verify" className="w-4 h-4 object-contain" />
        </span>
      </div>

      {/* Card Content details */}
      <div className="w-full flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900 hover:text-pink-500 transition-colors mb-1">
            <a href="#" className="pointer-events-none select-none">{inst.name}</a>
          </h3>
          <span className="text-sm text-gray-500 font-medium block mb-3">
            {inst.role}
          </span>

          {/* Review rating details */}
          <div className="flex items-center justify-center gap-1 text-xs font-semibold text-gray-500 mb-5">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span>{inst.rating}</span>
            <span className="text-gray-400 font-normal">({inst.reviews} Reviews)</span>
          </div>
        </div>

        {/* Social Hover links */}
        <div className="flex items-center gap-2 justify-center pt-2">
          <a href="#" className="w-8 h-8 rounded-full bg-[#F8F9FA] flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-all duration-200">
            <Facebook size={12} />
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-[#F8F9FA] flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-all duration-200">
            <Instagram size={12} />
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-[#F8F9FA] flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-all duration-200">
            <Twitter size={12} />
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-[#F8F9FA] flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-all duration-200">
            <Youtube size={12} />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-24">
        
        {/* Centered Header */}
        <div className="text-center mb-12 space-y-3">
          <span className="bg-pink-50 text-pink-500 font-bold text-xs px-4 py-1.5 rounded-full inline-block uppercase tracking-wider">
            Trending Instructors
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
            Top Class & Professional Instructors
          </h2>
          <p className="text-gray-500 text-sm lg:text-base leading-relaxed max-w-xl mx-auto">
            Empowering Change: Stories from Those Who Took the Leap
          </p>
        </div>

        {/* Custom Touch/Drag Slider Wrapper */}
        <div 
          className="w-full relative py-4 mb-6 cursor-grab active:cursor-grabbing overflow-hidden"
          onTouchStart={(e) => handleStart(e.touches[0].clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
          onTouchEnd={handleEnd}
          onMouseDown={(e) => handleStart(e.clientX)}
          onMouseMove={(e) => handleMove(e.clientX)}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
        >
          {/* Slider Track */}
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ 
              transform: `translateX(-${currentPage * (100 / itemsPerPage)}%)`,
            }}
          >
            {instructors.map((inst, index) => (
              <div 
                key={index} 
                className="flex-shrink-0 px-3 pb-4"
                style={{ width: `${100 / itemsPerPage}%` }}
              >
                {renderCard(inst)}
              </div>
            ))}
          </div>
        </div>

        {/* Paginated Page dots */}
        <div className="flex justify-center items-center gap-2 mt-4">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i)}
              className={`h-2 transition-all duration-300 rounded-full ${
                currentPage === i ? "bg-[#FF4667] w-6" : "bg-slate-300 w-2 hover:bg-slate-400"
              }`}
              aria-label={`Go to slide page ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedInstructors;
