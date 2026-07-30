"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Eye, EyeOff, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "@/components/Loader";

const slides = [
  {
    title: "Welcome to DreamsLMS Courses.",
    description: "Platform designed to help organizations, educators, and learners manage, deliver, and track learning and training activities."
  },
  {
    title: "Master New Skills Today.",
    description: "Access structured courses taught by industry professionals and gain hands-on programming experience."
  },
  {
    title: "Learn Anytime, Anywhere.",
    description: "Enjoy flexible scheduling and support from a global network of dedicated mentors and experts."
  }
];

const RegisterPage = () => {
  const router = useRouter();
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!agreeTerms) {
      setError("You must agree with the Terms of Service & Privacy Policy.");
      return;
    }
    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      // After registration, redirect to login page
      router.push("/login");
    }, 2000);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-white w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen w-full">
        {/* Left Side: Banner Carousel (Hidden on mobile) */}
        <div className="hidden lg:flex bg-[#FAF9FF] flex-col items-center justify-center p-12 relative overflow-hidden h-full">
          <div className="w-full max-w-lg text-center space-y-8 z-10">
            {/* Banner Image */}
            <div className="flex justify-center">
              <img
                src="/auth/auth-1.svg"
                className="max-h-[350px] w-auto object-contain"
                alt="Auth Banner illustration"
              />
            </div>

            {/* Slider Messages */}
            <div className="h-44 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={carouselIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-3"
                >
                  <h2 className="text-2xl font-bold text-gray-900 leading-snug">
                    {slides[carouselIndex].title}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
                    {slides[carouselIndex].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Dots */}
            <div className="flex justify-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCarouselIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    carouselIndex === index ? "w-6 bg-[#ff4667]" : "w-2 bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="flex flex-col justify-center items-center px-6 py-12 md:px-16 bg-white relative h-full">
          <div className="w-full max-w-md space-y-8">
            {/* Form Header */}
            <div className="flex items-center justify-between">
              <Link href="/">
                <img src="/logo.svg" className="h-9 w-auto object-contain" alt="DreamsLMS logo" />
              </Link>
              <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-[#ff4667] transition-colors">
                Back to Home
              </Link>
            </div>

            {/* Form Title */}
            <div className="space-y-2">
              <h1 className="text-2xl md:text-3px font-bold text-gray-900">Sign up</h1>
              <p className="text-gray-500 text-sm">Create your student account to start learning.</p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-500 text-sm p-3 rounded-lg border border-red-100">
                {error}
              </div>
            )}

            {/* Register Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                  Full Name <span className="text-[#ff4667]">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your Full Name"
                    className="w-full h-11 pl-10 pr-4 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
                  />
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                  Email <span className="text-[#ff4667]">*</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your Email Address"
                    className="w-full h-11 pl-10 pr-4 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
                  />
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                  Password <span className="text-[#ff4667]">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a Password"
                    className="w-full h-11 pl-10 pr-10 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
                  />
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                  Confirm Password <span className="text-[#ff4667]">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your Password"
                    className="w-full h-11 pl-10 pr-10 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
                  />
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Agree to terms check */}
              <div className="flex items-start text-sm pt-1">
                <label className="flex items-start gap-2.5 text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-gray-300 text-[#ff4667] focus:ring-[#ff4667]"
                  />
                  <span className="leading-snug">
                    I agree with the <a href="#" className="font-semibold text-gray-700 hover:text-[#ff4667] transition-colors">Terms of Service</a> and <a href="#" className="font-semibold text-gray-700 hover:text-[#ff4667] transition-colors">Privacy Policy</a>.
                  </span>
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full h-11 bg-[#ff4667] text-white rounded-lg font-semibold text-sm hover:bg-[#e03554] active:scale-[0.99] transition-all flex items-center justify-center gap-1 shadow-lg shadow-[#ff4667]/20 mt-2"
              >
                Sign Up <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Separator */}
            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink mx-4 text-gray-400 text-xs font-semibold uppercase">Or</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 h-11 border border-gray-200 rounded-lg hover:bg-gray-50 active:scale-[0.98] transition-all text-sm font-semibold text-gray-700">
                <img src="/icons/google.svg" alt="Google logo" className="h-5 w-auto" />
                Google
              </button>
              <button className="flex items-center justify-center gap-2 h-11 border border-gray-200 rounded-lg hover:bg-gray-50 active:scale-[0.98] transition-all text-sm font-semibold text-gray-700">
                <img src="/icons/facebook.svg" alt="Facebook logo" className="h-5 w-auto" />
                Facebook
              </button>
            </div>

            {/* Login Footer */}
            <div className="text-center text-sm text-gray-600">
              <span>Already have an account? </span>
              <Link href="/login" className="font-semibold text-[#ff4667] hover:underline">
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
