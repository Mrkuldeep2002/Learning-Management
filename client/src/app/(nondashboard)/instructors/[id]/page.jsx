// src/app/(nondashboard)/instructors/[id]/page.jsx
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { 
  Star, 
  Home, 
  BookOpen, 
  Users, 
  Mail, 
  MapPin, 
  Phone,
  Briefcase,
  ArrowRight,
  Heart,
  X
} from "lucide-react";
import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Home/Footer";
import { mockCourses } from "@/lib/coursesData";

export default function InstructorDetailPage({ params }) {
  // Unwrap parameters (Next.js 15 pattern)
  const resolvedParams = React.use(params);
  const instructorId = parseInt(resolvedParams.id, 10);
  
  // Find the instructor by resolving the course ID
  const courseReference = mockCourses.find((c) => c.id === instructorId);
  const instructor = courseReference ? courseReference.instructor : null;

  // Filter courses taught by this instructor
  const instructorCourses = instructor 
    ? mockCourses.filter((c) => c.instructor.name === instructor.name)
    : [];

  const [wishlisted, setWishlisted] = useState(false);

  if (!instructor) {
    return (
      <div className="min-h-screen bg-[#FAF9FF] flex flex-col justify-between pt-20">
        <NonDashboardNavbar />
        <main className="flex-grow flex flex-col items-center justify-center py-20 px-6">
          <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-xl max-w-md w-full text-center space-y-5">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <X className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-gray-900">Instructor Not Found</h2>
            <p className="text-gray-500 text-sm">
              The instructor profile you are looking for does not exist or has been removed.
            </p>
            <Link 
              href="/instructors" 
              className="inline-block bg-[#ff4667] text-white-100 px-8 py-3 rounded-full font-bold text-sm hover:bg-[#e03554] shadow-md shadow-[#ff4667]/20 transition-all w-full"
            >
              Back to Instructors
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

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
        
        {/* Breadcrumb Header Banner (Exactly like DreamsLMS instructor-details breadcrumb) */}
        <section className="bg-white border-b border-gray-100 py-10 text-center relative overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">
              Instructor Details
            </h1>
            <nav className="flex justify-center items-center gap-2 text-xs font-bold text-gray-400">
              <Link href="/" className="hover:text-[#ff4667] transition-colors flex items-center gap-1">
                <Home className="w-3.5 h-3.5" /> Home
              </Link>
              <span>/</span>
              <span className="text-[#ff4667] uppercase tracking-wider">Instructor Details</span>
            </nav>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 bg-[#FAF9FF]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column (8/12 grid) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Card 1: Instructor Details Card (bg-light) */}
                <div className="bg-gray-50 border border-gray-100 p-8 rounded-3xl shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-white shadow-md flex-shrink-0">
                    <img
                      src={instructor.avatar}
                      alt={instructor.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => setWishlisted(!wishlisted)}
                      className={`absolute bottom-2 right-2 p-1.5 rounded-full shadow-md z-15 transition-all ${
                        wishlisted ? "bg-pink-50 text-[#ff4667]" : "bg-white/80 hover:bg-white text-gray-600"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${wishlisted ? "fill-current" : ""}`} />
                    </button>
                  </div>

                  <div className="flex-fill w-full space-y-3.5">
                    <div className="pb-3 border-b border-gray-200">
                      <div className="flex align-items-center justify-between gap-2 mb-1">
                        <h6 className="font-extrabold text-gray-900 text-lg">{instructor.name}</h6>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-xs font-semibold text-gray-500">{instructor.designation}</span>
                        <span className="text-gray-300">|</span>
                        <div className="flex items-center text-yellow-400">
                          {getRatingStars(instructor.rating)}
                        </div>
                        <span className="text-xs font-bold text-gray-800">{instructor.rating.toFixed(1)} ({instructor.lessonsCount * 3} Reviews)</span>
                      </div>

                      <p className="text-gray-500 text-xs leading-relaxed">
                        I am a professional {instructor.designation.toLowerCase()} with a vast array of knowledge in responsive designs, frameworks, database configurations, and best coding practices.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      {/* Stats */}
                      <div className="flex items-center gap-4 text-xs font-bold text-gray-600">
                        <span className="flex items-center gap-1.5">
                          <img src="/icons/book.svg" alt="lessons" className="w-4 h-4 object-contain" />
                          {instructor.lessonsCount}+ Lessons
                        </span>
                        <span className="flex items-center gap-1.5">
                          <img src="/icons/people.svg" alt="students" className="w-4 h-4 object-contain" />
                          {instructor.studentsCount}+ Students
                        </span>
                      </div>

                      {/* Social handles */}
                      <div className="flex items-center gap-2">
                        {["facebook", "instagram", "twitter", "linkedin"].map((social, idx) => (
                          <a
                            key={idx}
                            href="javascript:void(0);"
                            className="h-8.5 w-8.5 bg-white-100 rounded-full border border-gray-200 shadow-sm flex items-center justify-center text-xs text-gray-500 hover:text-[#ff4667] hover:border-[#ff4667]/20 transition-all font-black uppercase"
                          >
                            {social[0]}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 2: About Me Card */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-3.5">
                  <h5 className="text-base font-black text-gray-900 border-b border-gray-50 pb-3">About Me</h5>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {instructor.bio}
                  </p>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    Very well thought out and articulate communication. Clear milestones, deadlines, and fast work. Patience. Infinite patience. No shortcuts. I teach using clean, simple explanations and focus heavily on hands-on building.
                  </p>
                </div>

                {/* Card 3: Education Card */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-5">
                  <h5 className="text-base font-black text-gray-900 border-b border-gray-50 pb-3">Education</h5>
                  <div className="relative pl-6 border-l-2 border-[#FAF9FF] space-y-6">
                    <div className="relative">
                      <div className="absolute -left-[30px] top-1.5 w-3.5 h-3.5 bg-[#ff4667] rounded-full border-2 border-white-100 shadow-sm"></div>
                      <h6 className="font-extrabold text-gray-800 text-xs">BCA - Bachelor of Computer Applications</h6>
                      <p className="text-[10px] font-bold text-gray-400">International University - (2004 - 2010)</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[30px] top-1.5 w-3.5 h-3.5 bg-[#ff4667] rounded-full border-2 border-white-100 shadow-sm"></div>
                      <h6 className="font-extrabold text-gray-800 text-xs">MCA - Master of Computer Application</h6>
                      <p className="text-[10px] font-bold text-gray-400">International University - (2010 - 2012)</p>
                    </div>
                  </div>
                </div>

                {/* Card 4: Experience Card */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-5">
                  <h5 className="text-base font-black text-gray-900 border-b border-gray-50 pb-3">Experience</h5>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-pink-50 text-[#ff4667] rounded-xl flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <h6 className="font-extrabold text-gray-800 text-xs">Web Design & Development Team Leader</h6>
                        <p className="text-[10px] font-bold text-gray-400">Creative Agency - (2013 - 2016)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-pink-50 text-[#ff4667] rounded-xl flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <h6 className="font-extrabold text-gray-800 text-xs">Project Manager / Advisor</h6>
                        <p className="text-[10px] font-bold text-gray-400">Creative Solutions - (2016 - Present)</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 5: Courses List */}
                <div className="space-y-4">
                  <h5 className="text-base font-black text-gray-900">Courses By {instructor.name}</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {instructorCourses.map((course) => {
                      const discountPercentage = course.originalPrice 
                        ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
                        : 0;

                      return (
                        <div
                          key={course.id}
                          className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 flex flex-col justify-between group h-full shadow-sm"
                        >
                          {/* Course image */}
                          <div className="relative h-44 overflow-hidden bg-gray-50 flex-shrink-0">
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
                            </div>
                          </div>

                          {/* Content Details */}
                          <div className="p-5 flex-grow flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-center gap-2 mb-2">
                                <span className="bg-[#FAF9FF] text-[#ff4667] text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                                  {course.category}
                                </span>
                                <div className="flex items-center text-xs text-yellow-400 font-bold">
                                  <Star className="w-3.5 h-3.5 fill-current text-yellow-400 mr-0.5" />
                                  <span className="text-gray-800">{course.rating}</span>
                                </div>
                              </div>

                              <h6 className="font-extrabold text-gray-900 text-sm hover:text-[#ff4667] transition-colors leading-snug line-clamp-2 mb-4">
                                <Link href={`/courses/${course.id}`}>{course.title}</Link>
                              </h6>
                            </div>

                            {/* Footer */}
                            <div className="border-t border-gray-50 pt-4 flex items-center justify-between gap-2 flex-shrink-0">
                              <span className="text-base font-black text-[#ff4667]">
                                ${course.price}
                              </span>

                              <Link
                                href={`/courses/${course.id}`}
                                className="bg-[#342777] text-white-100 hover:bg-[#ff4667] text-[10px] font-bold p-2 px-3.5 rounded-lg transition-colors flex items-center gap-1 shadow-sm uppercase tracking-wider"
                              >
                                View Course <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Right Column (4/12 grid) */}
              <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
                
                {/* Certifications Card */}
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                  <h6 className="font-black text-gray-900 text-sm border-b border-gray-50 pb-2">
                    Certifications
                  </h6>
                  <div className="flex flex-wrap gap-2.5">
                    {["cert-1", "cert-2", "cert-3", "cert-4"].map((cert, idx) => (
                      <span
                        key={idx}
                        className="h-12 w-12 rounded-full border border-gray-150 bg-[#FAF9FF] flex items-center justify-center font-black text-[#ff4667] text-[10px]"
                        title="Certified Trainer Badge"
                      >
                        🏅
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Details Card */}
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                  <h6 className="font-black text-gray-900 text-sm border-b border-gray-50 pb-2">
                    Contact Details
                  </h6>
                  <div className="space-y-4 text-xs font-semibold text-gray-600">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-pink-50 text-[#ff4667] rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block font-bold">Email</span>
                        <span className="text-gray-700">{instructor.name.toLowerCase().replace(" ", "")}@example.com</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-pink-50 text-[#ff4667] rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block font-bold">Address</span>
                        <span className="text-gray-700">877 Ferry Street, Huntsville, Alabama</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-pink-50 text-[#ff4667] rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block font-bold">Phone</span>
                        <span className="text-gray-700">+1 (452) 125-6789</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
