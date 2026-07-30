// src/app/(nondashboard)/courses/[id]/page.jsx
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { 
  Play, 
  Share2, 
  Heart, 
  Check, 
  Star, 
  Home, 
  ChevronDown, 
  ChevronUp, 
  X
} from "lucide-react";
import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Home/Footer";
import { mockCourses } from "@/lib/coursesData";

export default function CourseDetailPage({ params }) {
  // Unwrap parameters (Next.js 15 pattern)
  const resolvedParams = React.use(params);
  const courseId = parseInt(resolvedParams.id, 10);
  
  // Find the specific course
  const course = mockCourses.find((c) => c.id === courseId);

  // States
  const [openChapters, setOpenChapters] = useState([101, 201, 301, 401, 501, 601, 701, 801, 901, 1001, 1101, 1201]); 
  const [videoOpen, setVideoOpen] = useState(false);
  const [commentName, setCommentName] = useState("");
  const [commentEmail, setCommentEmail] = useState("");
  const [commentSubject, setCommentSubject] = useState("");
  const [commentContent, setCommentContent] = useState("");
  const [commentSuccess, setCommentSuccess] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen bg-[#FAF9FF] flex flex-col justify-between pt-20">
        <NonDashboardNavbar />
        <main className="flex-grow flex flex-col items-center justify-center py-20 px-6">
          <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-xl max-w-md w-full text-center space-y-5">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <X className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-gray-900">Course Not Found</h2>
            <p className="text-gray-500 text-sm">
              The course you are looking for does not exist or has been removed.
            </p>
            <Link 
              href="/courses" 
              className="inline-block bg-[#ff4667] text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-[#e03554] shadow-md shadow-[#ff4667]/20 transition-all w-full"
            >
              Back to Courses
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Toggle chapter accordion
  const toggleChapter = (id) => {
    setOpenChapters((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Submit comment
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentName || !commentEmail || !commentContent) return;
    setCommentSuccess(true);
    setTimeout(() => {
      setCommentSuccess(false);
      setCommentName("");
      setCommentEmail("");
      setCommentSubject("");
      setCommentContent("");
    }, 3000);
  };

  // Calculate discount percentage
  const discountPercentage = course.originalPrice 
    ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
    : 0;

  // Star Ratings helper
  const getRatingStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-[#FAF9FF] flex flex-col justify-between pt-20">
      <NonDashboardNavbar />

      <main className="flex-grow">
        
        {/* Banner Section (Styled exactly like DreamsLMS inner-banner with background image) */}
        <section className="relative py-16 bg-[#342777] bg-[url('/course/course-details-bg.jpg')] bg-cover bg-center bg-no-repeat text-white-100 z-0">
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-300 mb-6">
              <Link href="/" className="hover:text-white-100 flex items-center gap-1 transition-colors">
                <Home className="w-3.5 h-3.5" /> Home
              </Link>
              <span>/</span>
              <Link href="/courses" className="hover:text-white-100 transition-colors">
                Courses
              </Link>
              <span>/</span>
              <span className="text-white-100 truncate max-w-[200px] lg:max-w-none">{course.title}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-5">
                
                {/* Title */}
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug text-white-100">
                  {course.title}
                </h1>
                
                {/* Subtitle Description */}
                <p className="text-white-50/90 text-sm md:text-base leading-relaxed max-w-3xl">
                  {course.subtitle}
                </p>

                {/* Course Metadata Row (with actual SVG local icons from DreamsLMS) */}
                <div className="flex flex-wrap items-center gap-4 lg:gap-6 text-xs md:text-sm font-semibold text-white-100 pt-2">
                  <span className="flex items-center gap-2">
                    <img src="/icons/book.svg" alt="book" className="w-5 h-5 object-contain" />
                    {course.lessonsCount}+ Lesson
                  </span>
                  <span className="flex items-center gap-2">
                    <img src="/icons/timer-start.svg" alt="timer" className="w-5 h-5 object-contain" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-2">
                    <img src="/icons/people.svg" alt="students" className="w-5 h-5 object-contain" />
                    {course.enrolledCount} students enrolled
                  </span>
                  <span className="bg-[#ff4667] text-white-100 text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-sm">
                    {course.category}
                  </span>
                </div>

                {/* Instructor & Rating Profile block (centered layout matching screenshot) */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-5 mt-4 border-t border-white-100/10 w-full">
                  <div className="flex items-center gap-3">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white-100 shadow-md"
                    />
                    <div>
                      <h6 className="font-extrabold text-white-100 text-base">
                        <Link href="/instructor-profile" className="hover:underline">{course.instructor.name}</Link>
                      </h6>
                      <p className="text-xs text-gray-300">Instructor</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-yellow-400">
                      {getRatingStars(course.rating)}
                    </div>
                    <span className="text-sm font-black text-yellow-400">{course.rating.toFixed(1)}</span>
                    <span className="text-xs text-gray-300">({course.reviewsCount})</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 bg-[#FAF9FF]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column (8/12 grid) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Course Overview Card */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-5">
                  <h5 className="text-base font-black text-gray-900 border-b border-gray-50 pb-3">Overview</h5>
                  
                  <div className="space-y-3">
                    <h6 className="font-bold text-gray-800 text-sm">Course Description</h6>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  {/* What you'll learn */}
                  {course.whatYouWillLearn && course.whatYouWillLearn.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-gray-50">
                      <h6 className="font-bold text-gray-800 text-sm">What you'll learn</h6>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {course.whatYouWillLearn.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-600 font-semibold">
                            <span className="text-[#ff4667] bg-pink-50 p-0.5 rounded-full flex-shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                            <span className="leading-relaxed">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Requirements */}
                  {course.requirements && course.requirements.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-gray-50">
                      <h6 className="font-bold text-gray-800 text-sm">Requirements</h6>
                      <ul className="list-disc pl-5 space-y-2 text-xs text-gray-600 font-semibold">
                        {course.requirements.map((req, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Course Content Accordion (Exact DreamsLMS styling) */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-5">
                  <div className="flex justify-between items-center border-b border-gray-50 pb-3 flex-wrap gap-2">
                    <h5 className="text-base font-black text-gray-900">Course Content</h5>
                    <span className="text-xs font-bold text-gray-400">
                      {course.chapters.length} Sections &bull; {course.lessonsCount} Lectures
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {course.chapters.map((chapter) => {
                      const isExpanded = openChapters.includes(chapter.id);
                      return (
                        <div 
                          key={chapter.id} 
                          className="border border-gray-100 rounded-xl overflow-hidden shadow-sm bg-white"
                        >
                          {/* Accordion Header */}
                          <button
                            onClick={() => toggleChapter(chapter.id)}
                            className="w-full flex justify-between items-center p-5 bg-[#FAF9FF] hover:bg-[#FAF9FF]/80 transition-colors text-left"
                          >
                            <span className="font-black text-gray-800 text-sm">
                              {chapter.title}
                            </span>
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-bold text-gray-400">
                                {chapter.lectures.length} lectures
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="w-4 h-4 text-gray-500" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-gray-500" />
                              )}
                            </div>
                          </button>

                          {/* Accordion Content */}
                          {isExpanded && (
                            <div className="border-t border-gray-50 divide-y divide-gray-50 bg-white">
                              {chapter.lectures.map((lecture, lIdx) => (
                                <div 
                                  key={lIdx} 
                                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 px-5 text-xs hover:bg-gray-50 transition-colors gap-2"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className="w-7 h-7 bg-pink-50 text-[#ff4667] rounded-full flex items-center justify-center flex-shrink-0">
                                      <img src="/icons/play.svg" alt="play" className="w-3 h-3 object-contain" />
                                    </div>
                                    <span className="font-bold text-gray-700">{lecture.title}</span>
                                  </div>
                                  <div className="flex items-center gap-4 text-[10px] font-black text-gray-400 ml-10 sm:ml-0">
                                    <button 
                                      onClick={() => setVideoOpen(true)}
                                      className="text-[#ff4667] hover:underline"
                                    >
                                      Preview
                                    </button>
                                    <span>{lecture.duration}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* About the Instructor Card */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                  <h5 className="text-base font-black text-gray-900 border-b border-gray-50 pb-3">About the Instructor</h5>

                  <div className="flex flex-col sm:flex-row items-start gap-5">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="w-16 h-16 rounded-xl object-cover border border-gray-100 shadow-md flex-shrink-0"
                    />
                    <div className="space-y-1.5">
                      <h5 className="font-black text-gray-900 text-base hover:text-[#ff4667] transition-colors">
                        <Link href="/instructor-profile">{course.instructor.name}</Link>
                      </h5>
                      <p className="text-xs font-semibold text-gray-400">
                        {course.instructor.title}
                      </p>
                      
                      {/* Rating stars */}
                      <div className="flex items-center text-xs font-bold text-yellow-400">
                        <Star className="w-3.5 h-3.5 fill-current mr-1 text-yellow-400" />
                        <span className="text-gray-800">{course.instructor.rating.toFixed(1)} Rating</span>
                      </div>
                    </div>
                  </div>

                  {/* Instructor Meta Stats (with SVG local icons) */}
                  <div className="bg-[#FAF9FF] p-4 rounded-xl border border-gray-50 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold text-gray-600">
                    <div className="flex items-center gap-2">
                      <img src="/icons/play2.svg" alt="courses" className="w-4 h-4 object-contain" />
                      <span>5 Courses</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src="/icons/book2.svg" alt="lessons" className="w-4 h-4 object-contain" />
                      <span>12+ Lesson</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src="/icons/timer-start2.svg" alt="duration" className="w-4 h-4 object-contain" />
                      <span>9hr 30min</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src="/icons/people.svg" alt="students" className="w-4 h-4 object-contain" />
                      <span>270,866 Enrolled</span>
                    </div>
                  </div>

                  <p className="text-gray-500 text-xs leading-relaxed">
                    {course.instructor.bio}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-gray-50">
                    <h6 className="font-bold text-gray-800 text-xs">Skills & Expertise:</h6>
                    <div className="flex flex-wrap gap-2">
                      {["Web Design", "UI Design", "UX/UI Design", "Sketch", "Photoshop", "Responsive Web Design"].map((skill, idx) => (
                        <span key={idx} className="bg-[#FAF9FF] text-gray-600 text-[10px] font-extrabold px-3 py-1.5 rounded-full border border-gray-100">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Post a Comment Form */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-5">
                  <h5 className="text-base font-black text-gray-900 border-b border-gray-50 pb-3">Post A Comment</h5>

                  {commentSuccess && (
                    <div className="bg-green-50 text-green-600 text-xs p-4 rounded-xl border border-green-100 font-bold">
                      Your comment has been submitted successfully!
                    </div>
                  )}

                  <form onSubmit={handleCommentSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Name</label>
                        <input
                          type="text"
                          required
                          value={commentName}
                          onChange={(e) => setCommentName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full h-11 px-4 rounded-xl bg-[#FAF9FF] border border-gray-100 text-xs focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Email</label>
                        <input
                          type="email"
                          required
                          value={commentEmail}
                          onChange={(e) => setCommentEmail(e.target.value)}
                          placeholder="Your email address"
                          className="w-full h-11 px-4 rounded-xl bg-[#FAF9FF] border border-gray-100 text-xs focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Subject</label>
                      <input
                        type="text"
                        value={commentSubject}
                        onChange={(e) => setCommentSubject(e.target.value)}
                        placeholder="Subject of comment"
                        className="w-full h-11 px-4 rounded-xl bg-[#FAF9FF] border border-gray-100 text-xs focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Comments</label>
                      <textarea
                        required
                        value={commentContent}
                        onChange={(e) => setCommentContent(e.target.value)}
                        placeholder="Write your comments here..."
                        rows={4}
                        className="w-full p-4 rounded-xl bg-[#FAF9FF] border border-gray-100 text-xs focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-[#ff4667] text-white px-8 py-3.5 rounded-full font-bold text-xs hover:bg-[#e03554] shadow-md shadow-[#ff4667]/20 transition-all active:scale-[0.99]"
                    >
                      Submit Comment
                    </button>
                  </form>
                </div>

              </div>

              {/* Right Column (4/12 grid) - Sticky Purchase Box */}
              <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
                
                {/* Media Preview & Purchase info */}
                <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-5">
                  
                  {/* Video Thumbnail */}
                  <div 
                    onClick={() => setVideoOpen(true)}
                    className="relative rounded-2xl overflow-hidden aspect-video bg-gray-150 cursor-pointer shadow-md group border border-white"
                  >
                    <img
                      src="/course/video-bg.jpg"
                      alt="Course Preview"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                      <div className="w-12 h-12 bg-white/95 rounded-full flex items-center justify-center shadow-lg transition-all group-hover:scale-110">
                        <Play className="w-4.5 h-4.5 text-[#ff4667] fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Pricing Box */}
                  <div className="flex justify-between items-baseline border-b border-gray-50 pb-3 flex-wrap gap-2">
                    <div className="flex items-baseline gap-2">
                      <h2 className="text-2xl font-black text-[#ff4667]">
                        {course.price === 0 ? "FREE" : `$${course.price}`}
                      </h2>
                      {course.originalPrice > course.price && (
                        <span className="text-xs font-bold text-gray-400 line-through">
                          ${course.originalPrice}
                        </span>
                      )}
                    </div>
                    {discountPercentage > 0 && (
                      <span className="text-[10px] font-black text-[#ff4667] bg-pink-50 p-1 px-2.5 rounded-full border border-pink-100">
                        {discountPercentage}% Off
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setWishlisted(!wishlisted)}
                        className={`h-11 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1.5 ${
                          wishlisted
                            ? "bg-pink-50 border-pink-100 text-[#ff4667]"
                            : "border-gray-200 hover:bg-[#FAF9FF] text-gray-700"
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} /> 
                        {wishlisted ? "Wishlist" : "Wishlist"}
                      </button>

                      <button className="h-11 border border-gray-200 hover:bg-[#FAF9FF] text-gray-700 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5">
                        <Share2 className="w-4 h-4" /> Share
                      </button>
                    </div>

                    <button className="w-full h-11 bg-[#ff4667] text-white-100 hover:bg-[#e03554] rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-[#ff4667]/20 uppercase tracking-wider mt-4">
                      Enroll Now
                    </button>
                  </div>
                </div>

                {/* Includes Card (with SVG local icons from DreamsLMS) */}
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                  <h6 className="font-black text-gray-900 text-sm border-b border-gray-50 pb-2">
                    Includes
                  </h6>
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-3 text-xs font-semibold text-gray-600">
                      <img src="/icons/play.svg" alt="play" className="w-4 h-4 object-contain" />
                      <span>{course.duration} on-demand video</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-semibold text-gray-600">
                      <img src="/icons/import.svg" alt="resources" className="w-4 h-4 object-contain" />
                      <span>69 downloadable resources</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-semibold text-gray-600">
                      <img src="/icons/key.svg" alt="key" className="w-4 h-4 object-contain" />
                      <span>Full lifetime access</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-semibold text-gray-600">
                      <img src="/icons/monitor-mobbile.svg" alt="mobile" className="w-4 h-4 object-contain" />
                      <span>Access on mobile and TV</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-semibold text-gray-600">
                      <img src="/icons/cloud-lightning.svg" alt="assignments" className="w-4 h-4 object-contain" />
                      <span>Assignments</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-semibold text-gray-600">
                      <img src="/icons/teacher.svg" alt="certificate" className="w-4 h-4 object-contain" />
                      <span>Certificate of Completion</span>
                    </div>
                  </div>
                </div>

                {/* Course Features Card (with SVG local icons from DreamsLMS) */}
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                  <h6 className="font-black text-gray-900 text-sm border-b border-gray-50 pb-2">
                    Course Features
                  </h6>
                  <div className="space-y-3.5 text-xs font-semibold text-gray-600">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <img src="/icons/people2.svg" alt="enrolled" className="w-4 h-4 object-contain" />
                        <span>Enrolled</span>
                      </div>
                      <span className="text-gray-900 font-extrabold">{course.enrolledCount} students</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <img src="/icons/timer-start3.svg" alt="duration" className="w-4 h-4 object-contain" />
                        <span>Duration</span>
                      </div>
                      <span className="text-gray-900 font-extrabold">{course.duration}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <img src="/icons/note.svg" alt="chapters" className="w-4 h-4 object-contain" />
                        <span>Chapters</span>
                      </div>
                      <span className="text-gray-900 font-extrabold">{course.chapters.length}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <img src="/icons/play3.svg" alt="video" className="w-4 h-4 object-contain" />
                        <span>Video</span>
                      </div>
                      <span className="text-gray-900 font-extrabold">12 hours</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <img src="/icons/chart.svg" alt="level" className="w-4 h-4 object-contain" />
                        <span>Level</span>
                      </div>
                      <span className="text-gray-900 font-extrabold bg-[#FAF9FF] p-1 px-2.5 rounded border border-gray-100 text-[#ff4667]">
                        {course.level}
                      </span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>
      </main>

      {/* Video Modal Overlay */}
      {videoOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6 transition-opacity animate-fade-in">
          <div className="relative bg-black rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl border border-white-100/10 aspect-video">
            <button 
              onClick={() => setVideoOpen(false)}
              className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-white/40 text-white-100 hover:scale-105 p-2 rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe 
              src="https://www.youtube.com/embed/1trvO6dqQUI?autoplay=1" 
              title="Course Intro Video"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
