// src/components/NonDashboardNavbar.jsx
"use client";
import Link from "next/link";
import { ChevronDown, ShoppingCart, Search } from "lucide-react";

export default function NonDashboardNavbar() {
  const categories = [
    "Web Development",
    "Data Science",
    "Graphic Design",
    "Digital Marketing",
    "Business & Finance"
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Left: Logo & Search */}
          <div className="flex items-center flex-grow max-w-2xl mr-8">
            {/* Logo */}
            <div className="w-36 lg:w-44 flex-shrink-0 mr-6">
              <Link href="/">
                <img
                  src="/logo.svg"
                  alt="Dreams LMS"
                  className="w-full h-auto object-contain"
                />
              </Link>
            </div>

            {/* Search Bar */}
            <div className="relative hidden md:block w-full max-w-md">
              <input
                type="text"
                placeholder="Search for courses, tech skills, authors..."
                className="w-full bg-[#f8f9fa] border border-[#e0e0e0] rounded-full px-5 py-2.5 text-sm pl-10 focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20 text-gray-700 transition-all"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
          </div>

          {/* Right: Menu Navigation Links & Actions */}
          <div className="flex items-center space-x-5 lg:space-x-7 flex-shrink-0">
            {/* Explore Dropdown */}
            <div className="hidden xl:block relative group">
              <button className="text-[#202020] hover:text-[#ff4667] transition-colors text-[15px] font-semibold flex items-center gap-1">
                Explore <ChevronDown className="w-4 h-4" />
              </button>
              
              {/* Category Dropdown List */}
              <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                {categories.map((cat, idx) => (
                  <Link
                    key={idx}
                    href={`/courses?category=${encodeURIComponent(cat)}`}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#FAF9FF] hover:text-[#ff4667] transition-colors"
                  >
                    {cat}
                  </Link>
                ))}
                <div className="border-t border-gray-100 my-1"></div>
                <Link
                  href="/course-categories"
                  className="block px-4 py-2.5 text-sm font-bold text-[#ff4667] hover:bg-[#FAF9FF] transition-colors"
                >
                  All Categories
                </Link>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="hidden lg:flex items-center space-x-6 font-semibold text-[15px]">
              <Link
                href="/become-instructor"
                className="text-[#202020] hover:text-[#ff4667] transition-colors whitespace-nowrap"
              >
                Become an Instructor
              </Link>
              <Link
                href="/contact"
                className="text-[#202020] hover:text-[#ff4667] transition-colors whitespace-nowrap"
              >
                Contact Us
              </Link>
            </div>

            {/* Cart Icon */}
            <Link href="/cart" className="relative text-gray-700 hover:text-[#ff4667] transition-colors">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-[#ff4667] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-3">
              <Link
                href="/login"
                className="bg-[#f0f0f5] text-[#202020] px-5 py-2.5 rounded-full hover:bg-[#ff4667] hover:text-white transition-all font-semibold text-[15px]"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="bg-[#ff4667] text-white px-5 py-2.5 rounded-full hover:bg-[#e03554] transition-all font-semibold text-[15px] hidden sm:block shadow-[0_4px_10px_rgba(255,70,103,0.3)]"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}