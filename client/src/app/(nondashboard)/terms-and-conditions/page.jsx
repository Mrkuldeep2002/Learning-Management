// src/app/(nondashboard)/terms-and-conditions/page.jsx
"use client";
import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";
import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Home/Footer";

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#FAF9FF] flex flex-col justify-between pt-20">
      <NonDashboardNavbar />

      <main className="flex-grow">
        
        {/* Breadcrumb Header Banner */}
        <section className="bg-white border-b border-gray-100 py-10 text-center relative overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">
              Terms and Conditions
            </h1>
            <nav className="flex justify-center items-center gap-2 text-xs font-bold text-gray-400">
              <Link href="/" className="hover:text-[#ff4667] transition-colors flex items-center gap-1">
                <Home className="w-3.5 h-3.5" /> Home
              </Link>
              <span>/</span>
              <span className="text-[#ff4667] uppercase tracking-wider">Terms & Conditions</span>
            </nav>
          </div>
        </section>

        {/* Legal content section */}
        <section className="py-16 bg-[#FAF9FF]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm space-y-8">
              
              <div className="space-y-3">
                <h5 className="font-black text-gray-900 text-sm md:text-base border-b border-gray-50 pb-2">1. Introduction</h5>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                  Welcome to DreamsLMS. By accessing or using our platform, you agree to comply with and be bound by the following terms and conditions (“Terms”). Please read them carefully before using our services.
                </p>
              </div>

              <div className="space-y-3">
                <h5 className="font-black text-gray-900 text-sm md:text-base border-b border-gray-50 pb-2">2. Acceptance of Terms</h5>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                  By accessing or using our LMS, you confirm that you have read, understood, and agreed to these Terms. If you do not agree to these Terms, you may not use the Website or its services.
                </p>
              </div>

              <div className="space-y-3">
                <h5 className="font-black text-gray-900 text-sm md:text-base border-b border-gray-50 pb-2">3. Eligibility</h5>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                  Users must be at least 18 years old or have parental/guardian consent to use the platform. Organizations utilizing this platform must ensure that their registered members fully comply with these Terms.
                </p>
              </div>

              <div className="space-y-3">
                <h5 className="font-black text-gray-900 text-sm md:text-base border-b border-gray-50 pb-2">4. Account Registration</h5>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                  Users are required to register an account to access courses and other features. You agree to provide accurate, current, and complete information during registration. You are responsible for maintaining the confidentiality of your login credentials.
                </p>
              </div>

              <div className="space-y-3">
                <h5 className="font-black text-gray-900 text-sm md:text-base border-b border-gray-50 pb-2">5. Payments and Subscriptions</h5>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                  Certain courses or features may require payment or a subscription. You are responsible for any taxes applicable to your purchase, and all transactions are secured and processed using verified third-party payment gateways.
                </p>
              </div>

              <div className="space-y-3">
                <h5 className="font-black text-gray-900 text-sm md:text-base border-b border-gray-50 pb-2">6. Changes to Terms & Conditions</h5>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                  DreamsLMS may update these Terms & Conditions periodically. Any changes will be communicated through the website announcements, popups, or directly via email notifications.
                </p>
              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
