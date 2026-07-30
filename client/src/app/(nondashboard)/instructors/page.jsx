// src/app/(nondashboard)/instructors/page.jsx
"use client";
import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { 
  Search, 
  Star, 
  Heart, 
  BookOpen, 
  Clock, 
  Home, 
  SlidersHorizontal,
  ChevronDown, 
  ChevronUp 
} from "lucide-react";
import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Home/Footer";
import { mockCourses } from "@/lib/coursesData";

// Extract unique instructors dynamically
const uniqueInstructorsMap = {};
mockCourses.forEach((course) => {
  const inst = course.instructor;
  if (!uniqueInstructorsMap[inst.name]) {
    uniqueInstructorsMap[inst.name] = {
      id: course.id, // Use course ID as reference for details linking
      name: inst.name,
      avatar: inst.avatar,
      title: inst.title,
      bio: inst.bio,
      rating: inst.rating,
      coursesCount: inst.coursesCount || 6,
      lessonsCount: inst.lessonsCount || 40,
      duration: inst.duration || "15 hours",
      studentsCount: inst.studentsCount || 12000,
      designation: inst.title.split(" & ")[0] || "Instructor",
      category: course.category,
      level: course.level
    };
  }
});
const instructorsData = Object.values(uniqueInstructorsMap);

function InstructorGridContent() {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category");

  // Accordion Sidebar sections state
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    levels: true
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState(
    paramCategory ? [paramCategory] : []
  );
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const instructorsPerPage = 8;

  const categoriesList = Array.from(new Set(instructorsData.map((inst) => inst.category)));
  const levelsList = ["Beginner", "Intermediate", "Advanced", "Expert"];

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
    setCurrentPage(1);
  };

  const handleLevelChange = (lvl) => {
    setSelectedLevels((prev) =>
      prev.includes(lvl) ? prev.filter((item) => item !== lvl) : [...prev, lvl]
    );
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedLevels([]);
    setSearchQuery("");
    setCurrentPage(1);
  };

  // Filter Logic
  const filteredInstructors = instructorsData.filter((inst) => {
    const matchesKeyword =
      inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inst.title.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(inst.category);

    const matchesLevel =
      selectedLevels.length === 0 || selectedLevels.includes(inst.level);

    return matchesKeyword && matchesCategory && matchesLevel;
  });

  // Sorting Logic
  const sortedInstructors = [...filteredInstructors].sort((a, b) => {
    if (sortBy === "newest") return b.id - a.id;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "students") return b.studentsCount - a.studentsCount;
    return 0;
  });

  // Pagination Logic
  const totalInstructors = sortedInstructors.length;
  const totalPages = Math.ceil(totalInstructors / instructorsPerPage);
  const indexOfLastInst = currentPage * instructorsPerPage;
  const indexOfFirstInst = indexOfLastInst - instructorsPerPage;
  const currentInstructors = sortedInstructors.slice(indexOfFirstInst, indexOfLastInst);

  const paginate = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 250, behavior: "smooth" });
    }
  };

  const getRatingStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${
          i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-[#FAF9FF] flex flex-col justify-between pt-20">
      <NonDashboardNavbar />

      <main className="flex-grow">
        
        {/* Breadcrumb Header Banner */}
        <section className="bg-white border-b border-gray-100 py-10 text-center relative overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">
              Instructor Grid
            </h1>
            <nav className="flex justify-center items-center gap-2 text-xs font-bold text-gray-400">
              <Link href="/" className="hover:text-[#ff4667] transition-colors flex items-center gap-1">
                <Home className="w-3.5 h-3.5" /> Home
              </Link>
              <span>/</span>
              <span className="text-[#ff4667] uppercase tracking-wider">Instructor Grid</span>
            </nav>
          </div>
        </section>

        {/* Instructor Filter & Grid Section */}
        <section className="py-16 bg-[#FAF9FF]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Sidebar Filters */}
              <div className="lg:col-span-3 space-y-4">
                
                {/* Filters Title Bar */}
                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                  <h3 className="font-extrabold text-gray-900 flex items-center gap-2 text-sm">
                    <SlidersHorizontal className="w-4 h-4 text-[#ff4667]" /> Filters
                  </h3>
                  <button
                    onClick={clearFilters}
                    className="text-[#ff4667] text-xs font-black hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                {/* 1. Categories Accordion */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleSection("categories")}
                    className="w-full p-5 flex justify-between items-center text-left font-extrabold text-gray-800 text-sm border-b border-gray-50 bg-[#FAF9FF]/40 hover:bg-[#FAF9FF]"
                  >
                    <span>Categories</span>
                    {expandedSections.categories ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                  </button>
                  {expandedSections.categories && (
                    <div className="p-5 space-y-2.5 bg-white">
                      {categoriesList.map((cat, idx) => (
                        <label key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-gray-600 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(cat)}
                            onChange={() => handleCategoryChange(cat)}
                            className="accent-[#ff4667] h-4.5 w-4.5 rounded border-gray-300 text-[#ff4667] focus:ring-[#ff4667]"
                          />
                          <span>{cat}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* 2. Difficulty Level Accordion */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleSection("levels")}
                    className="w-full p-5 flex justify-between items-center text-left font-extrabold text-gray-800 text-sm border-b border-gray-50 bg-[#FAF9FF]/40 hover:bg-[#FAF9FF]"
                  >
                    <span>Difficulty Level</span>
                    {expandedSections.levels ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                  </button>
                  {expandedSections.levels && (
                    <div className="p-5 space-y-2.5 bg-white">
                      {levelsList.map((lvl, idx) => (
                        <label key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-gray-600 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={selectedLevels.includes(lvl)}
                            onChange={() => handleLevelChange(lvl)}
                            className="accent-[#ff4667] h-4.5 w-4.5 rounded border-gray-300 text-[#ff4667] focus:ring-[#ff4667]"
                          />
                          <span>{lvl}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* Right Column: Instructors Grid */}
              <div className="lg:col-span-9 space-y-8">
                
                {/* Result header & search/sorting */}
                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="text-center md:text-left">
                    <p className="text-sm font-semibold text-gray-500">
                      Showing <span className="text-gray-800 font-extrabold">{indexOfFirstInst + 1} - {Math.min(indexOfLastInst, totalInstructors)}</span> of <span className="text-gray-800 font-extrabold">{totalInstructors}</span> results
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                    {/* Inline Search Bar */}
                    <div className="bg-[#FAF9FF] rounded-full p-1.5 border border-gray-100 flex items-center w-full sm:w-[240px]">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="w-full outline-none text-gray-800 text-xs px-3 bg-transparent placeholder-gray-400"
                        placeholder="Search instructors..."
                      />
                      <div className="bg-[#ff4667] text-white-100 h-7 w-7 rounded-full flex items-center justify-center flex-shrink-0">
                        <Search size={14} className="text-white-100" />
                      </div>
                    </div>

                    {/* Sorting dropdown */}
                    <div className="flex items-center gap-2 border border-gray-100 rounded-full px-4 py-2 w-full sm:w-auto bg-[#FAF9FF]">
                      <span className="text-xs font-semibold text-gray-500 whitespace-nowrap">Sort By:</span>
                      <select
                        value={sortBy}
                        onChange={(e) => {
                          setSortBy(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="bg-transparent text-xs font-bold text-gray-800 outline-none cursor-pointer w-full sm:w-auto"
                      >
                        <option value="newest">Newest</option>
                        <option value="rating">Top Rated</option>
                        <option value="students">Most Popular</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Grid List */}
                {currentInstructors.length === 0 ? (
                  <div className="bg-white p-5 rounded-3xl p-16 text-center border border-gray-100 shadow-sm space-y-4">
                    <p className="text-gray-500 font-bold text-lg">No instructors found matching your criteria</p>
                    <button
                      onClick={clearFilters}
                      className="bg-[#ff4667] text-white-100 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-[#e03554] shadow-md shadow-[#ff4667]/20 transition-all"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {currentInstructors.map((inst, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 flex flex-col justify-between group h-full shadow-sm"
                      >
                        {/* Instructor Image */}
                        <div className="relative h-64 overflow-hidden bg-gray-50 flex-shrink-0">
                          <img
                            src={inst.avatar}
                            alt={inst.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 p-4 flex flex-col justify-between items-start pointer-events-none z-10">
                            <span className="bg-white-100/90 p-1 px-2.5 rounded-md shadow-sm text-[10px] font-black text-green-600 flex items-center gap-1 pointer-events-auto">
                              <img src="/icons/verify-icon.svg" alt="verified" className="w-3.5 h-3.5" />
                              VERIFIED
                            </span>
                            <button className="bg-white/90 hover:bg-white text-gray-600 hover:text-[#ff4667] p-2 rounded-full shadow-md ml-auto pointer-events-auto transition-colors flex items-center justify-center">
                              <Heart className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-5 flex-grow flex flex-col justify-between">
                          <div>
                            {/* Rating */}
                            <div className="flex items-center gap-1.5 mb-2">
                              <div className="flex items-center text-yellow-400">
                                {getRatingStars(inst.rating)}
                              </div>
                              <span className="text-[11px] font-bold text-gray-800">
                                {inst.rating.toFixed(1)}
                              </span>
                            </div>

                            {/* Name */}
                            <h3 className="font-extrabold text-gray-900 text-base mb-1 hover:text-[#ff4667] transition-colors">
                              <Link href={`/instructors/${inst.id}`}>{inst.name}</Link>
                            </h3>

                            {/* Designation */}
                            <span className="text-xs font-semibold text-gray-400 block mb-4">
                              {inst.designation}
                            </span>
                          </div>

                          {/* Stats footer (actual SVG icons) */}
                          <div className="border-t border-gray-50 pt-4 flex items-center justify-between text-xs font-bold text-gray-500">
                            <span className="flex items-center gap-1.5">
                              <BookOpen className="w-4 h-4 text-gray-400" />
                              {inst.lessonsCount}+ Lessons
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-4 h-4 text-gray-400" />
                              {inst.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-5 rounded-2xl border border-gray-100 shadow-sm gap-4">
                    <p className="text-xs font-semibold text-gray-500">
                      Page <span className="text-gray-800 font-bold">{currentPage}</span> of <span className="text-gray-800 font-bold">{totalPages}</span>
                    </p>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="h-9 p-2.5 px-4 rounded-lg text-xs font-bold border border-gray-100 hover:bg-[#FAF9FF] hover:text-[#ff4667] disabled:opacity-50 disabled:pointer-events-none transition-colors"
                      >
                        Prev
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => paginate(page)}
                          className={`h-9 w-9 rounded-lg text-xs font-bold transition-all flex items-center justify-center ${
                            currentPage === page
                              ? "bg-[#ff4667] text-white-100 shadow-md shadow-[#ff4667]/20"
                              : "border border-gray-100 hover:bg-[#FAF9FF] hover:text-[#ff4667]"
                          }`}
                        >
                          {page}
                        </button>
                      ))}

                      <button
                        onClick={() => paginate(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="h-9 p-2.5 px-4 rounded-lg text-xs font-bold border border-gray-100 hover:bg-[#FAF9FF] hover:text-[#ff4667] disabled:opacity-50 disabled:pointer-events-none transition-colors"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function InstructorGridPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAF9FF] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#ff4667]"></div>
      </div>
    }>
      <InstructorGridContent />
    </Suspense>
  );
}
