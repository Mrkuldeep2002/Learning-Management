// src/app/(nondashboard)/about-us/page.jsx
"use client";
import React from "react";
import Link from "next/link";
import { 
  Home, 
  BookOpen, 
  Bookmark, 
  TrendingUp, 
  HelpCircle, 
  Star 
} from "lucide-react";
import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Home/Footer";

export default function AboutUsPage() {
  const getRatingStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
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
              About Us
            </h1>
            <nav className="flex justify-center items-center gap-2 text-xs font-bold text-gray-400">
              <Link href="/" className="hover:text-[#ff4667] transition-colors flex items-center gap-1">
                <Home className="w-3.5 h-3.5" /> Home
              </Link>
              <span>/</span>
              <span className="text-[#ff4667] uppercase tracking-wider">About Us</span>
            </nav>
          </div>
        </section>

        {/* Section 1: About Overview */}
        <section className="py-16 bg-[#FAF9FF]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Column: Image with backdrop shapes */}
              <div className="relative p-6 max-w-md mx-auto lg:max-w-none">
                <div className="absolute inset-0 bg-[#342777]/5 rounded-3xl -rotate-2 -z-10"></div>
                <img 
                  src="/about/about-2.svg" 
                  alt="About Us Illustration" 
                  className="w-full h-auto object-contain rounded-2xl" 
                />
              </div>

              {/* Right Column: Text Content */}
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-black text-[#ff4667] uppercase tracking-wider border-b-2 border-[#ff4667]/20 pb-1.5 mb-3 inline-block">
                    About DreamsLMS
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight">
                    Empowering Learning, Inspiring Growth
                  </h2>
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                    At DreamsLMS, we make education accessible to all with interactive courses and expert-led content. Learn anytime, anywhere, and achieve your goals seamlessly.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center text-[#ff4667] flex-shrink-0 shadow-sm">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-extrabold text-gray-800 text-sm">Learn from anywhere</h5>
                      <p className="text-gray-500 text-xs leading-relaxed mt-1">
                        Learning from anywhere has become a transformational aspect of modern education, allowing individuals to progress at their own pace.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#342777]/5 rounded-xl flex items-center justify-center text-[#342777] flex-shrink-0 shadow-sm">
                      <Bookmark className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-extrabold text-gray-800 text-sm">Expert Mentors</h5>
                      <p className="text-gray-500 text-xs leading-relaxed mt-1">
                        Expert mentors are invaluable assets, providing seasoned guidance, industry knowledge, and direct support to achieve breakthroughs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Core Benefits */}
        <section className="py-16 bg-white border-t border-b border-gray-100">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
              <span className="text-xs font-black text-[#ff4667] uppercase tracking-wider">
                Our Benefits
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                Master the Skills to Drive Your Career
              </h2>
              <p className="text-gray-400 text-xs leading-relaxed">
                The right course, guided by an expert mentor, can provide invaluable insights, practical skills, and long-term career growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-[#FAF9FF] p-6 rounded-2xl border border-gray-50 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="absolute top-0 right-0 w-24 h-24 bg-pink-100/30 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                <div className="w-12 h-12 bg-pink-50 text-[#ff4667] rounded-full flex items-center justify-center mb-4 shadow-sm">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-gray-800 text-sm mb-2">Flexible Learning</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  We believe that high-quality education should be accessible to everyone. Our pricing plans are designed to be completely flexible.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-[#FAF9FF] p-6 rounded-2xl border border-gray-50 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#342777]/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                <div className="w-12 h-12 bg-[#342777]/5 text-[#342777] rounded-full flex items-center justify-center mb-4 shadow-sm">
                  <Bookmark className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-gray-800 text-sm mb-2">Lifetime Access</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  When you enroll in our courses, you’re not just signing up for a temporary class, you’re making a permanent investment in your growth.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-[#FAF9FF] p-6 rounded-2xl border border-gray-50 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="absolute top-0 right-0 w-24 h-24 bg-teal-50/50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-gray-800 text-sm mb-2">Expert Instruction</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Our instructors are seasoned industry experts with years of experience leading cross-functional teams in leading companies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Stat Counters */}
        <section className="py-16 bg-[#342777] text-white-100 relative overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
              <div className="flex items-center gap-4 justify-center sm:justify-start">
                <div className="w-12 h-12 rounded-xl bg-white-100/10 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <img src="/icons/counter-icon1.svg" alt="courses" className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white-100">10K</h3>
                  <p className="text-gray-300 text-[10px] font-bold uppercase tracking-wider">Online Courses</p>
                </div>
              </div>

              <div className="flex items-center gap-4 justify-center sm:justify-start">
                <div className="w-12 h-12 rounded-xl bg-white-100/10 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <img src="/icons/counter-icon2.svg" alt="tutors" className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white-100">200+</h3>
                  <p className="text-gray-300 text-[10px] font-bold uppercase tracking-wider">Expert Tutors</p>
                </div>
              </div>

              <div className="flex items-center gap-4 justify-center sm:justify-start">
                <div className="w-12 h-12 rounded-xl bg-white-100/10 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <img src="/icons/counter-icon3.svg" alt="certificates" className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white-100">6K+</h3>
                  <p className="text-gray-300 text-[10px] font-bold uppercase tracking-wider">Certified Courses</p>
                </div>
              </div>

              <div className="flex items-center gap-4 justify-center sm:justify-start">
                <div className="w-12 h-12 rounded-xl bg-white-100/10 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <img src="/icons/counter-icon4.svg" alt="students" className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white-100">60K+</h3>
                  <p className="text-gray-300 text-[10px] font-bold uppercase tracking-wider">Online Students</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 4: Featured Instructors testimonials */}
        <section className="py-16 bg-[#FAF9FF] border-b border-gray-100">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
              <span className="text-xs font-black text-[#ff4667] uppercase tracking-wider">
                Featured Instructors
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                Top Class & Professional Instructors
              </h2>
              <p className="text-gray-400 text-xs leading-relaxed">
                Words from those who lead our cohorts and guide student transformations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Brenda Slaton", role: "UI/UX Designer", img: "/user/user-29.jpg", quote: "This mentor helped me understand concepts that I had been struggling with for weeks." },
                { name: "Ana Reyes", role: "Wordpress Expert", img: "/user/user-30.jpg", quote: "I’ve learned so much from my mentor’s personal experience and practical tutorials." },
                { name: "Andrew Pirtle", role: "Product Designer", img: "/user/user-31.jpg", quote: "The feedback was direct and extremely useful for launching my design career." }
              ].map((inst, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-4 hover:shadow-md transition-shadow">
                  <div className="relative inline-block">
                    <img 
                      src={inst.img} 
                      alt={inst.name} 
                      className="w-16 h-16 rounded-full object-cover border-2 border-white-100 shadow-md mx-auto" 
                    />
                    <span className="absolute -bottom-1 -right-1 bg-[#ff4667] text-white-100 h-6 w-6 rounded-full flex items-center justify-center text-xs shadow-sm font-black">
                      ”
                    </span>
                  </div>
                  <div>
                    <h5 className="font-extrabold text-gray-900 text-sm">{inst.name}</h5>
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mt-0.5">{inst.role}</p>
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed italic px-4">
                    "{inst.quote}"
                  </p>
                  <div className="flex justify-center text-yellow-400">
                    {getRatingStars(5)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: FAQ Preview */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Image */}
              <div className="lg:col-span-5 relative">
                <img 
                  src="/about/about-1.jpg" 
                  alt="FAQ Graphic" 
                  className="w-full h-auto object-cover rounded-3xl shadow-lg border border-gray-100" 
                />
                <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 h-14 w-14 rounded-2xl flex items-center justify-center shadow-lg font-black text-xl">
                  ❓
                </div>
              </div>

              {/* Right Column: FAQs Accordion */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-black text-[#ff4667] uppercase tracking-wider">
                    Questions & Answers
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight mt-2">
                    Have Questions? Look Here
                  </h2>
                </div>

                <div className="space-y-3.5">
                  {[
                    { q: "How do I enroll in a course?", a: "To enroll, simply explore our courses list, select a course, and click the 'Enroll Now' button. If it is a paid course, complete the simulation checkout form to gain instant lifetime access." },
                    { q: "Can I access my courses on mobile devices?", a: "Yes! All courses on DreamsLMS are fully responsive and compatible with mobile phones, tablets, smart TVs, and desktop computers." },
                    { q: "Do I get a certificate of completion?", a: "Yes! Every single course on our platform includes a verified Certificate of Completion that you can download and link directly to your LinkedIn profile." }
                  ].map((faq, idx) => (
                    <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                      <div className="w-full p-4 bg-[#FAF9FF] text-left font-extrabold text-gray-800 text-xs flex justify-between items-center cursor-pointer">
                        <span>{faq.q}</span>
                      </div>
                      <div className="p-4 px-5 text-xs text-gray-500 leading-relaxed border-t border-gray-50">
                        {faq.a}
                      </div>
                    </div>
                  ))}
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
