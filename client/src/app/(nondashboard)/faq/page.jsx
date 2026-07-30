// src/app/(nondashboard)/faq/page.jsx
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Home, ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Home/Footer";

export default function FAQPage() {
  const [openFaqs, setOpenFaqs] = useState([1]); // Default open the first one

  const faqs = [
    {
      id: 1,
      q: "Is there a 14-days trial?",
      a: "No, we currently do not offer a 14-day trial. However, you can explore our platform through free demo courses or contact our team for a personalized walkthrough of the features."
    },
    {
      id: 2,
      q: "How much time I will need to learn this app?",
      a: "Our courses are self-paced, allowing you to learn at your own speed. Depending on the complexity of the subject (e.g. basic WordPress vs advanced Python), courses range from 3 to 20 hours of instruction."
    },
    {
      id: 3,
      q: "Is there a month-to-month payment option?",
      a: "Currently, we offer one-time purchases for lifetime access to individual courses. We are exploring subscription memberships, which will be launched later this year."
    },
    {
      id: 4,
      q: "What’s the benefits of the Premium Membership?",
      a: "Premium Membership will grant you unlimited access to all 500+ courses, direct communication lines with instructors, priority project reviews, and exclusive live webinars."
    },
    {
      id: 5,
      q: "Are there any free tutorials available?",
      a: "Yes! Several of our intro lessons are marked as 'Preview' in the Course Details chapters, which you can watch for free without registering or buying the course."
    },
    {
      id: 6,
      q: "How can I cancel my subscription plan?",
      a: "Since our current model is based on lifetime individual course purchases, there is no active subscription to cancel. Once bought, a course remains in your dashboard forever."
    }
  ];

  const toggleFaq = (id) => {
    setOpenFaqs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const leftColumnFaqs = faqs.filter((_, idx) => idx % 2 === 0);
  const rightColumnFaqs = faqs.filter((_, idx) => idx % 2 !== 0);

  return (
    <div className="min-h-screen bg-[#FAF9FF] flex flex-col justify-between pt-20">
      <NonDashboardNavbar />

      <main className="flex-grow">
        
        {/* Breadcrumb Header Banner */}
        <section className="bg-white border-b border-gray-100 py-10 text-center relative overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">
              FAQ
            </h1>
            <nav className="flex justify-center items-center gap-2 text-xs font-bold text-gray-400">
              <Link href="/" className="hover:text-[#ff4667] transition-colors flex items-center gap-1">
                <Home className="w-3.5 h-3.5" /> Home
              </Link>
              <span>/</span>
              <span className="text-[#ff4667] uppercase tracking-wider">FAQ</span>
            </nav>
          </div>
        </section>

        {/* FAQs section */}
        <section className="py-16 bg-[#FAF9FF]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-xl mx-auto space-y-2.5 mb-12">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight">
                Most frequently asked questions
              </h2>
              <p className="text-gray-400 text-xs">
                Here are the most frequently asked questions you may check before getting started
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              
              {/* Left Column */}
              <div className="space-y-4">
                {leftColumnFaqs.map((faq) => {
                  const isOpen = openFaqs.includes(faq.id);
                  return (
                    <div 
                      key={faq.id} 
                      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full p-5 flex justify-between items-center text-left font-extrabold text-gray-800 text-xs hover:bg-[#FAF9FF]/40 bg-[#FAF9FF]/20 transition-colors"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-gray-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-500" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="p-5 px-6 text-xs text-gray-500 leading-relaxed border-t border-gray-50 bg-white">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {rightColumnFaqs.map((faq) => {
                  const isOpen = openFaqs.includes(faq.id);
                  return (
                    <div 
                      key={faq.id} 
                      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full p-5 flex justify-between items-center text-left font-extrabold text-gray-800 text-xs hover:bg-[#FAF9FF]/40 bg-[#FAF9FF]/20 transition-colors"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-gray-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-500" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="p-5 px-6 text-xs text-gray-500 leading-relaxed border-t border-gray-50 bg-white">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Still have a question banner */}
            <div className="mt-12 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto text-center space-y-4">
              <div className="w-12 h-12 bg-pink-50 text-[#ff4667] rounded-full flex items-center justify-center mx-auto shadow-sm">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-gray-900 text-base">Still have a question?</h4>
                <p className="text-gray-400 text-xs leading-relaxed px-6">
                  We'd be happy to help you with any questions you have! Please let us know what you're looking for, and we'll do our best to assist you.
                </p>
              </div>
              <Link
                href="/contact-us"
                className="inline-block bg-[#342777] text-white-100 px-8 py-3 rounded-full font-bold text-xs hover:bg-[#ff4667] shadow-md shadow-[#342777]/20 transition-all uppercase tracking-wider"
              >
                Contact Us
              </Link>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
