"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, Home } from "lucide-react";
import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Home/Footer";

export default function CourseCategoriesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: 1, name: "Management", count: 156, icon: "/category/category-icon1.svg", color: "bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white" },
    { id: 2, name: "IT & Software", count: 214, icon: "/category/category-icon2.svg", color: "bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white" },
    { id: 3, name: "Marketing", count: 174, icon: "/category/category-icon3.svg", color: "bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white" },
    { id: 4, name: "Finance", count: 62, icon: "/category/category-icon4.svg", color: "bg-red-50 text-red-600 hover:bg-red-600 hover:text-white" },
    { id: 5, name: "Productivity", count: 126, icon: "/category/category-icon5.svg", color: "bg-sky-50 text-sky-600 hover:bg-sky-600 hover:text-white" },
    { id: 6, name: "Lifestyles", count: 214, icon: "/category/category-icon6.svg", color: "bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white" },
    { id: 7, name: "Design", count: 60, icon: "/category/category-icon7.svg", color: "bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white" },
    { id: 8, name: "Business", count: 21, icon: "/category/category-icon8.svg", color: "bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white" },
    { id: 9, name: "Cyber Security", count: 15, icon: "/category/category-icon9.svg", color: "bg-violet-50 text-violet-600 hover:bg-violet-600 hover:text-white" },
    { id: 10, name: "Development", count: 21, icon: "/category/category-icon10.svg", color: "bg-teal-50 text-teal-600 hover:bg-teal-600 hover:text-white" },
    { id: 11, name: "Accounting", count: 33, icon: "/category/category-icon11.svg", color: "bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white" },
    { id: 12, name: "Engineering", count: 42, icon: "/category/category-icon12.svg", color: "bg-cyan-50 text-cyan-600 hover:bg-cyan-600 hover:text-white" }
  ];

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAF9FF] flex flex-col justify-between pt-20">
      <NonDashboardNavbar />

      <main className="flex-grow">
        {/* Banner Section */}
        <section className="bg-[#342777] text-white py-16 relative overflow-hidden">
          {/* Background shapes */}
          <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
            <img src="/bg/footer-bg-01.png" alt="" className="absolute left-0 bottom-0 max-h-[150px] w-auto" />
            <img src="/bg/footer-bg-02.png" alt="" className="absolute right-0 top-0 max-h-[150px] w-auto" />
          </div>

          <div className="container mx-auto px-6 lg:px-24 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-300 mb-6">
              <Link href="/" className="hover:text-white flex items-center gap-1 transition-colors">
                <Home className="w-3.5 h-3.5" /> Home
              </Link>
              <span>/</span>
              <span className="text-white">Course Categories</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                  Browse by Categories
                </h1>
                <p className="text-gray-300 text-sm md:text-base max-w-xl leading-relaxed">
                  Take the first step towards achieving your goals with our comprehensive online courses.
                </p>

                {/* Search Bar inside Banner */}
                <div className="bg-white rounded-full p-1.5 shadow-lg flex items-center max-w-[500px] w-full mt-6 border border-white/10">
                  <div className="pl-4 text-[#ff4667] flex items-center justify-center">
                    <Search size={20} strokeWidth={2.5} />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full outline-none text-gray-800 text-sm px-3 bg-transparent placeholder-gray-400"
                    placeholder="Search category name..."
                  />
                  <button className="bg-[#ff4667] text-white h-10 w-10 rounded-full hover:bg-[#e03554] transition-all flex items-center justify-center shadow-md shadow-[#ff4667]/20 flex-shrink-0">
                    <ArrowRight size={18} strokeWidth={2.5} className="text-white stroke-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Grid List Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 lg:px-24">
            {filteredCategories.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <p className="text-gray-500 font-semibold text-lg">No categories found matching "{searchQuery}"</p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-[#ff4667] font-semibold text-sm hover:underline"
                >
                  Clear search query
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/courses?category=${encodeURIComponent(cat.name)}`}
                    className="group border border-gray-100 rounded-2xl p-6 text-center hover:border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col items-center relative overflow-hidden bg-white"
                  >
                    {/* Circle Icon wrapper */}
                    <div className="w-20 h-20 rounded-full bg-[#FAF9FF] flex items-center justify-center mb-5 border border-white group-hover:scale-110 transition-transform duration-300 shadow-sm relative z-10">
                      <img src={cat.icon} alt={cat.name} className="w-10 h-10 object-contain" />
                    </div>

                    <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-[#ff4667] transition-colors relative z-10">
                      {cat.name}
                    </h3>
                    <p className="text-xs font-semibold text-gray-400 relative z-10">
                      {cat.count} Courses
                    </p>

                    {/* Bottom active color border line */}
                    <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#FAF9FF] group-hover:bg-[#ff4667] transition-colors duration-300" />
                  </Link>
                ))}
              </div>
            )}

            {/* Bottom load more button */}
            {filteredCategories.length > 0 && (
              <div className="flex justify-center mt-16">
                <button className="bg-[#ff4667] text-white px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#e03554] shadow-lg shadow-[#ff4667]/20 transition-all hover:-translate-y-0.5 active:translate-y-0">
                  Load More Categories
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
