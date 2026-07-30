// src/app/(nondashboard)/courses/page.jsx
"use client";
import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Search, 
  Star, 
  Heart, 
  BookOpen, 
  Users, 
  Clock, 
  Calendar, 
  Home, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  Grid, 
  List, 
  SlidersHorizontal 
} from "lucide-react";
import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Home/Footer";
import { mockCourses } from "@/lib/coursesData";

function CourseGridContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Parse initial params
  const paramCategory = searchParams.get("category");
  const paramQuery = searchParams.get("query") || "";

  // View Mode: 'grid' or 'list'
  const [viewMode, setViewMode] = useState("grid");

  // Accordion Sidebar sections state (open/close)
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    instructors: true,
    priceType: true,
    range: true,
    level: true,
    reviews: true
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState(paramQuery);
  const [selectedCategories, setSelectedCategories] = useState(
    paramCategory ? [paramCategory] : []
  );
  const [selectedInstructors, setSelectedInstructors] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [priceFilter, setPriceFilter] = useState("all"); // "all", "free", "paid"
  const [maxPrice, setMaxPrice] = useState(250);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("newest");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 6;

  // Toggle Accordion section
  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Sync category param changes
  useEffect(() => {
    if (paramCategory) {
      setSelectedCategories([paramCategory]);
    } else {
      setSelectedCategories([]);
    }
  }, [paramCategory]);

  // Sync search query changes
  useEffect(() => {
    if (paramQuery) {
      setSearchQuery(paramQuery);
    }
  }, [paramQuery]);

  const categoriesList = Array.from(new Set(mockCourses.map((c) => c.category)));
  const instructorsList = Array.from(new Set(mockCourses.map((c) => c.instructor.name)));
  const levelsList = ["Beginner", "Intermediate", "Advanced", "Expert"];

  // Toggle filters
  const handleCategoryChange = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
    setCurrentPage(1);
  };

  const handleInstructorChange = (inst) => {
    setSelectedInstructors((prev) =>
      prev.includes(inst) ? prev.filter((item) => item !== inst) : [...prev, inst]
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
    setSelectedInstructors([]);
    setSelectedLevels([]);
    setPriceFilter("all");
    setMaxPrice(250);
    setMinRating(0);
    setSearchQuery("");
    setCurrentPage(1);
    router.push("/courses");
  };

  // Filter Logic
  const filteredCourses = mockCourses.filter((course) => {
    const matchesKeyword =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.subtitle.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(course.category);

    const matchesInstructor =
      selectedInstructors.length === 0 || selectedInstructors.includes(course.instructor.name);

    const matchesLevel =
      selectedLevels.length === 0 || selectedLevels.includes(course.level);

    const isFree = course.price === 0 || course.price === null || course.price === undefined;
    const matchesPriceType =
      priceFilter === "all" ||
      (priceFilter === "free" && isFree) ||
      (priceFilter === "paid" && !isFree);

    const matchesPriceRange = isFree ? true : course.price <= maxPrice;
    const matchesRating = course.rating >= minRating;

    return (
      matchesKeyword &&
      matchesCategory &&
      matchesInstructor &&
      matchesLevel &&
      matchesPriceType &&
      matchesPriceRange &&
      matchesRating
    );
  });

  // Sorting Logic
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortBy === "newest") return b.id - a.id;
    if (sortBy === "trending") return b.enrolledCount - a.enrolledCount;
    if (sortBy === "top-rated") return b.rating - a.rating;
    if (sortBy === "price-low") return (a.price || 0) - (b.price || 0);
    if (sortBy === "price-high") return (b.price || 0) - (a.price || 0);
    return 0;
  });

  // Pagination Logic
  const totalCourses = sortedCourses.length;
  const totalPages = Math.ceil(totalCourses / coursesPerPage);
  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = sortedCourses.slice(indexOfFirstCourse, indexOfLastCourse);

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
        
        {/* Breadcrumb Header Banner (DreamsLMS centered layout style) */}
        <section className="bg-white border-b border-gray-100 py-10 text-center relative overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">
              Course {viewMode === "grid" ? "Grid" : "List"}
            </h1>
            <nav className="flex justify-center items-center gap-2 text-xs font-bold text-gray-400">
              <Link href="/" className="hover:text-[#ff4667] transition-colors flex items-center gap-1">
                <Home className="w-3.5 h-3.5" /> Home
              </Link>
              <span>/</span>
              <span className="text-[#ff4667] uppercase tracking-wider">Course {viewMode === "grid" ? "Grid" : "List"}</span>
            </nav>
          </div>
        </section>

        {/* Course Filter & Grid Layout */}
        <section className="py-16 bg-[#FAF9FF]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Collapsible Accordion Sidebar */}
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

                {/* 2. Instructors Accordion */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleSection("instructors")}
                    className="w-full p-5 flex justify-between items-center text-left font-extrabold text-gray-800 text-sm border-b border-gray-50 bg-[#FAF9FF]/40 hover:bg-[#FAF9FF]"
                  >
                    <span>Instructors</span>
                    {expandedSections.instructors ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                  </button>
                  {expandedSections.instructors && (
                    <div className="p-5 space-y-2.5 bg-white max-h-48 overflow-y-auto pr-1">
                      {instructorsList.map((inst, idx) => (
                        <label key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-gray-600 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={selectedInstructors.includes(inst)}
                            onChange={() => handleInstructorChange(inst)}
                            className="accent-[#ff4667] h-4.5 w-4.5 rounded border-gray-300 text-[#ff4667] focus:ring-[#ff4667]"
                          />
                          <span>{inst}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Price Type Accordion */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleSection("priceType")}
                    className="w-full p-5 flex justify-between items-center text-left font-extrabold text-gray-800 text-sm border-b border-gray-50 bg-[#FAF9FF]/40 hover:bg-[#FAF9FF]"
                  >
                    <span>Price Type</span>
                    {expandedSections.priceType ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                  </button>
                  {expandedSections.priceType && (
                    <div className="p-5 space-y-2.5 bg-white">
                      {[
                        { val: "all", label: "All Prices" },
                        { val: "free", label: "Free" },
                        { val: "paid", label: "Paid Only" }
                      ].map((item, idx) => (
                        <label key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-gray-600 cursor-pointer select-none">
                          <input
                            type="radio"
                            name="priceType"
                            value={item.val}
                            checked={priceFilter === item.val}
                            onChange={(e) => {
                              setPriceFilter(e.target.value);
                              setCurrentPage(1);
                            }}
                            className="accent-[#ff4667] h-4.5 w-4.5 text-[#ff4667] border-gray-300 focus:ring-[#ff4667]"
                          />
                          <span>{item.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* 4. Price Range Accordion */}
                {priceFilter !== "free" && (
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <button
                      onClick={() => toggleSection("range")}
                      className="w-full p-5 flex justify-between items-center text-left font-extrabold text-gray-800 text-sm border-b border-gray-50 bg-[#FAF9FF]/40 hover:bg-[#FAF9FF]"
                    >
                      <span>Price Range</span>
                      {expandedSections.range ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                    </button>
                    {expandedSections.range && (
                      <div className="p-5 space-y-3 bg-white">
                        <div className="flex justify-between items-center text-xs font-extrabold text-gray-800">
                          <span>Max Budget</span>
                          <span className="text-[#ff4667] bg-pink-50 p-1 px-2.5 rounded-full border border-pink-100">${maxPrice}</span>
                        </div>
                        <input
                          type="range"
                          min={30}
                          max={250}
                          value={maxPrice}
                          onChange={(e) => {
                            setMaxPrice(Number(e.target.value));
                            setCurrentPage(1);
                          }}
                          className="w-full accent-[#ff4667] cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 font-bold">
                          <span>$30</span>
                          <span>$250</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 5. Level Accordion */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleSection("level")}
                    className="w-full p-5 flex justify-between items-center text-left font-extrabold text-gray-800 text-sm border-b border-gray-50 bg-[#FAF9FF]/40 hover:bg-[#FAF9FF]"
                  >
                    <span>Difficulty Level</span>
                    {expandedSections.level ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                  </button>
                  {expandedSections.level && (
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

                {/* 6. Ratings Accordion */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleSection("reviews")}
                    className="w-full p-5 flex justify-between items-center text-left font-extrabold text-gray-800 text-sm border-b border-gray-50 bg-[#FAF9FF]/40 hover:bg-[#FAF9FF]"
                  >
                    <span>Ratings</span>
                    {expandedSections.reviews ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                  </button>
                  {expandedSections.reviews && (
                    <div className="p-5 space-y-2 bg-white">
                      {[4.5, 4.0, 3.5, 0].map((rating, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setMinRating(rating);
                            setCurrentPage(1);
                          }}
                          className={`flex items-center gap-2 w-full text-left p-1.5 px-2 rounded-lg text-xs font-bold transition-colors ${
                            minRating === rating
                              ? "bg-[#FAF9FF] text-[#ff4667]"
                              : "text-gray-500 hover:bg-gray-50"
                          }`}
                        >
                          <div className="flex items-center text-yellow-400">
                            {rating === 0 ? (
                              <span className="text-gray-600">All Ratings</span>
                            ) : (
                              <>
                                <Star className="w-3.5 h-3.5 fill-current mr-1 text-yellow-400" />
                                <span className="text-gray-800">{rating} Stars & Up</span>
                              </>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Listing & Views */}
              <div className="lg:col-span-9 space-y-8">
                
                {/* Result header & search/sorting (DreamsLMS matching design) */}
                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="text-center md:text-left">
                    <p className="text-sm font-semibold text-gray-500">
                      Showing <span className="text-gray-800 font-extrabold">{indexOfFirstCourse + 1} - {Math.min(indexOfLastCourse, totalCourses)}</span> of <span className="text-gray-800 font-extrabold">{totalCourses}</span> results
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                    {/* Grid/List Toggle Switch */}
                    <div className="flex items-center gap-1 bg-[#FAF9FF] p-1.5 rounded-xl border border-gray-50 flex-shrink-0">
                      <button 
                        onClick={() => setViewMode("grid")}
                        className={`p-2 rounded-lg flex items-center justify-center transition-all ${viewMode === "grid" ? "bg-white text-[#ff4667] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
                        title="Grid View"
                      >
                        <Grid className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setViewMode("list")}
                        className={`p-2 rounded-lg flex items-center justify-center transition-all ${viewMode === "list" ? "bg-white text-[#ff4667] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
                        title="List View"
                      >
                        <List className="w-4 h-4" />
                      </button>
                    </div>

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
                        placeholder="Search courses..."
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
                        <option value="newest">Newly Published</option>
                        <option value="trending">Trending</option>
                        <option value="top-rated">Top Rated</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Course List / Cards view */}
                {currentCourses.length === 0 ? (
                  <div className="bg-white p-5 rounded-3xl p-16 text-center border border-gray-100 shadow-sm space-y-4">
                    <p className="text-gray-500 font-bold text-lg">No courses found matching your criteria</p>
                    <button
                      onClick={clearFilters}
                      className="bg-[#ff4667] text-white-100 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-[#e03554] shadow-md shadow-[#ff4667]/20 transition-all"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-6"}>
                    {currentCourses.map((course) => {
                      const discountPercentage = course.originalPrice 
                        ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
                        : 0;

                      if (viewMode === "grid") {
                        // Grid card layout
                        return (
                          <div
                            key={course.id}
                            className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 flex flex-col justify-between group h-full shadow-sm"
                          >
                            {/* Course image with discount badge & wishlist heart */}
                            <div className="relative h-48 overflow-hidden bg-gray-50 flex-shrink-0">
                              <img
                                src={course.imageUrl}
                                alt={course.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 p-4 flex flex-col justify-between items-start pointer-events-none z-10">
                                {discountPercentage > 0 && (
                                  <span className="bg-[#ff4667] text-white-100 text-[10px] font-black uppercase px-2.5 py-1 rounded-md shadow-sm">
                                    {discountPercentage}% Off
                                  </span>
                                )}
                                <button className="bg-white/90 hover:bg-white text-gray-600 hover:text-[#ff4667] p-2 rounded-full shadow-md ml-auto pointer-events-auto transition-colors flex items-center justify-center">
                                  <Heart className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            {/* Details content */}
                            <div className="p-6 flex-grow flex flex-col justify-between">
                              <div>
                                {/* Instructor & Category Header */}
                                <div className="flex items-center justify-between gap-2 mb-3.5">
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={course.instructor.avatar}
                                      alt={course.instructor.name}
                                      className="w-6 h-6 rounded-full object-cover border border-white shadow-sm"
                                    />
                                    <span className="text-[12px] font-semibold text-gray-500 hover:text-[#ff4667] transition-colors truncate max-w-[100px]">
                                      {course.instructor.name}
                                    </span>
                                  </div>
                                  <span className="bg-[#FAF9FF] text-[#ff4667] text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                                    {course.category}
                                  </span>
                                </div>

                                {/* Title */}
                                <h3 className="font-bold text-gray-900 text-sm md:text-[15px] leading-snug mb-2 hover:text-[#ff4667] transition-colors line-clamp-2">
                                  <Link href={`/courses/${course.id}`}>{course.title}</Link>
                                </h3>

                                {/* Star Ratings */}
                                <div className="flex items-center gap-1.5 mb-4">
                                  <div className="flex items-center">
                                    {getRatingStars(course.rating)}
                                  </div>
                                  <span className="text-[11px] font-bold text-gray-800">
                                    {course.rating.toFixed(1)}
                                  </span>
                                  <span className="text-[10px] text-gray-400 font-semibold">
                                    ({course.reviewsCount} Reviews)
                                  </span>
                                </div>
                              </div>

                              {/* Price and Action Footer */}
                              <div className="border-t border-gray-50 pt-4 flex items-center justify-between gap-2 flex-shrink-0">
                                <div className="flex items-baseline gap-1.5">
                                  <span className="text-lg font-black text-[#ff4667]">
                                    {course.price === 0 ? "FREE" : `$${course.price}`}
                                  </span>
                                  {course.originalPrice > course.price && (
                                    <span className="text-xs text-gray-400 line-through">
                                      ${course.originalPrice}
                                    </span>
                                  )}
                                </div>

                                <Link
                                  href={`/courses/${course.id}`}
                                  className="bg-[#342777] text-white-100 hover:bg-[#ff4667] text-[11px] font-bold p-2.5 px-4 rounded-lg transition-colors flex items-center gap-1 shadow-sm uppercase tracking-wider"
                                >
                                  View Course <ArrowRight className="w-3 h-3" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        );
                      } else {
                        // List card layout (spans horizontally)
                        return (
                          <div
                            key={course.id}
                            className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 flex flex-col md:flex-row group shadow-sm h-auto md:h-52"
                          >
                            {/* Left Image column (40% width) */}
                            <div className="relative w-full md:w-2/5 h-48 md:h-full overflow-hidden bg-gray-50 flex-shrink-0">
                              <img
                                src={course.imageUrl}
                                alt={course.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 p-4 flex flex-col justify-between items-start pointer-events-none z-10">
                                {discountPercentage > 0 && (
                                  <span className="bg-[#ff4667] text-white-100 text-[10px] font-black uppercase px-2.5 py-1 rounded-md shadow-sm">
                                    {discountPercentage}% Off
                                  </span>
                                )}
                                <button className="bg-white/90 hover:bg-white text-gray-600 hover:text-[#ff4667] p-2 rounded-full shadow-md ml-auto pointer-events-auto transition-colors flex items-center justify-center">
                                  <Heart className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            {/* Right Content column (60% width) */}
                            <div className="p-6 w-full md:w-3/5 flex flex-col justify-between">
                              <div>
                                {/* Instructor & Category Header */}
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={course.instructor.avatar}
                                      alt={course.instructor.name}
                                      className="w-6 h-6 rounded-full object-cover border border-white shadow-sm"
                                    />
                                    <span className="text-[12px] font-semibold text-gray-500 hover:text-[#ff4667] transition-colors truncate max-w-[130px]">
                                      {course.instructor.name}
                                    </span>
                                  </div>
                                  <span className="bg-[#FAF9FF] text-[#ff4667] text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                                    {course.category}
                                  </span>
                                </div>

                                {/* Title */}
                                <h3 className="font-bold text-gray-900 text-sm md:text-base leading-snug mb-1.5 hover:text-[#ff4667] transition-colors line-clamp-1">
                                  <Link href={`/courses/${course.id}`}>{course.title}</Link>
                                </h3>

                                {/* Subtitle/Description excerpt */}
                                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-3">
                                  {course.subtitle}
                                </p>

                                {/* Metadata metrics */}
                                <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 mb-1">
                                  <span className="flex items-center gap-1">
                                    <BookOpen className="w-3.5 h-3.5 text-[#ff4667]" /> {course.lessonsCount} Lessons
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5 text-[#ff4667]" /> {course.duration}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Users className="w-3.5 h-3.5 text-[#ff4667]" /> {course.enrolledCount} Students
                                  </span>
                                </div>
                              </div>

                              {/* Price and Action Footer */}
                              <div className="border-t border-gray-50 pt-3 flex items-center justify-between gap-2 flex-shrink-0">
                                <div className="flex items-baseline gap-1.5">
                                  <span className="text-lg font-black text-[#ff4667]">
                                    {course.price === 0 ? "FREE" : `$${course.price}`}
                                  </span>
                                  {course.originalPrice > course.price && (
                                    <span className="text-xs text-gray-400 line-through">
                                      ${course.originalPrice}
                                    </span>
                                  )}
                                </div>

                                <div className="flex items-center gap-3">
                                  {/* Star Ratings */}
                                  <div className="hidden sm:flex items-center gap-1.5 mr-2">
                                    <div className="flex items-center">
                                      {getRatingStars(course.rating)}
                                    </div>
                                    <span className="text-xs font-bold text-gray-800">
                                      {course.rating.toFixed(1)}
                                    </span>
                                  </div>

                                  <Link
                                    href={`/courses/${course.id}`}
                                    className="bg-[#342777] text-white-100 hover:bg-[#ff4667] text-[11px] font-bold p-2 px-4 rounded-lg transition-colors flex items-center gap-1 shadow-sm uppercase tracking-wider"
                                  >
                                    View Course <ArrowRight className="w-3 h-3" />
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }
                    })}
                  </div>
                )}

                {/* Pagination Controls */}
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

export default function CourseGridPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAF9FF] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#ff4667]"></div>
      </div>
    }>
      <CourseGridContent />
    </Suspense>
  );
}
