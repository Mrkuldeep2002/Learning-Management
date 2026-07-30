import React from "react";

const Footer = () => {
  return (
    <footer className="relative bg-white pt-16 overflow-hidden z-10">
      {/* Decorative background shapes */}
      <img
        src="/bg/footer-bg-01.png"
        className="absolute left-0 top-0 h-[300px] z-[-1] pointer-events-none opacity-80"
        alt="footer bg left"
      />
      <img
        src="/bg/footer-bg-02.png"
        className="absolute right-0 top-0 z-[-1] pointer-events-none opacity-80"
        alt="footer bg right"
      />

      <div className="container mx-auto px-6 lg:px-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Logo & About Section (4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="footer-logo">
              <img src="/logo.svg" className="h-10 w-auto" alt="DreamsLMS Logo" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              Platform designed to help organizations, educators, and learners manage, deliver, and track learning and training activities.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="transition-transform hover:-translate-y-1" aria-label="Download on App Store">
                <img src="/icons/appstore.svg" alt="App Store" className="h-10 w-auto" />
              </a>
              <a href="#" className="transition-transform hover:-translate-y-1" aria-label="Download on Google Play">
                <img src="/icons/googleplay.svg" alt="Google Play" className="h-10 w-auto" />
              </a>
            </div>
          </div>

          {/* Links & Newsletter Sections (8 Columns) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8">
              {/* For Instructor (3 Columns) */}
              <div className="sm:col-span-3 space-y-4">
                <h3 className="text-lg font-bold text-gray-900">For Instructor</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/instructors" className="text-gray-500 text-sm hover:text-[#342777] transition-colors">
                      Search Mentors
                    </a>
                  </li>
                  <li>
                    <a href="/login" className="text-gray-500 text-sm hover:text-[#342777] transition-colors">
                      Login
                    </a>
                  </li>
                  <li>
                    <a href="/register" className="text-gray-500 text-sm hover:text-[#342777] transition-colors">
                      Register
                    </a>
                  </li>
                  <li>
                    <a href="/coming-soon" className="text-gray-500 text-sm hover:text-[#342777] transition-colors">
                      Coming Soon
                    </a>
                  </li>
                  <li>
                    <a href="/under-construction" className="text-gray-500 text-sm hover:text-[#342777] transition-colors">
                      Under Construction
                    </a>
                  </li>
                </ul>
              </div>

              {/* For Student (3 Columns) */}
              <div className="sm:col-span-3 space-y-4">
                <h3 className="text-lg font-bold text-gray-900">For Student</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/about-us" className="text-gray-500 text-sm hover:text-[#342777] transition-colors">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="/faq" className="text-gray-500 text-sm hover:text-[#342777] transition-colors">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="/error-404" className="text-gray-500 text-sm hover:text-[#342777] transition-colors">
                      Error 404
                    </a>
                  </li>
                  <li>
                    <a href="/error-500" className="text-gray-500 text-sm hover:text-[#342777] transition-colors">
                      Error 500
                    </a>
                  </li>
                  <li>
                    <a href="/terms-and-conditions" className="text-gray-500 text-sm hover:text-[#342777] transition-colors">
                      Terms & Conditions
                    </a>
                  </li>
                </ul>
              </div>

              {/* Newsletter & Contact (6 Columns) */}
              <div className="sm:col-span-6 space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900">Newsletter</h3>
                  <div className="relative max-w-md w-full">
                    <input
                      type="email"
                      placeholder="Enter your Email Address"
                      className="w-full h-11 px-4 pr-28 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-[#342777]"
                    />
                    <button
                      type="submit"
                      className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#342777] text-white px-5 py-2 rounded-full text-xs font-semibold hover:bg-[#271d5b] transition-all flex items-center gap-1"
                    >
                      Subscribe
                    </button>
                  </div>
                </div>

                {/* Contact details */}
                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3">
                    <img src="/icon/icon-20.svg" alt="location" className="w-5 h-5 mt-0.5" />
                    <p className="text-gray-500 text-sm leading-relaxed">
                      3556 Beech Street, San Francisco,<br />California, CA 94108
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <img src="/icon/icon-19.svg" alt="email" className="w-5 h-5" />
                    <p className="text-gray-500 text-sm">dreamslms@example.com</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <img src="/icon/icon-21.svg" alt="phone" className="w-5 h-5" />
                    <p className="text-gray-500 text-sm">+19 123-456-7890</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom (Dark purple bar) */}
      <div className="bg-[#342777] py-6">
        <div className="container mx-auto px-6 lg:px-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-white/80 text-sm">
                Copyright &copy; 2026 DreamsLMS. All rights reserved.
              </p>
            </div>
            <div>
              <ul className="flex items-center justify-center md:justify-end gap-6 text-sm text-white/80">
                <li>
                  <a href="/terms-and-conditions" className="hover:text-[#FF3E6C] transition-colors">
                    Terms & Conditions
                  </a>
                </li>
                <li className="relative before:content-[''] before:absolute before:-left-3 before:top-1/2 before:-translate-y-1/2 before:w-[1px] before:h-3 before:bg-white/40">
                  <a href="/privacy-policy" className="hover:text-[#FF3E6C] transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
