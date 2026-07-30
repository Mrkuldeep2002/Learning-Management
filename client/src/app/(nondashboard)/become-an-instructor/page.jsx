"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Phone, ArrowRight, Eye, EyeOff } from "lucide-react";
import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Home/Footer";
import Loader from "@/components/Loader";

const AnimatedCounter = ({ target, duration = 1200 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Disconnect to only trigger animation once
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = parseInt(target, 10);
    if (isNaN(end)) return;
    if (start === end) return;

    let totalMiliseconds = duration;
    let incrementTime = Math.abs(Math.floor(totalMiliseconds / end));
    if (incrementTime < 10) incrementTime = 10;

    const timer = setInterval(() => {
      start += Math.ceil(end / (duration / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target, duration, isVisible]);

  return <span ref={ref}>{count}</span>;
};

const BecomeInstructorPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        router.push("/login"); // Redirect to login
      }, 1500);
    }, 1500);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-white">
      <NonDashboardNavbar />

      {/* Breadcrumb Header */}
      <div className="bg-[#FAF9FF] pt-32 pb-12 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-3">
            Become an Instructor
          </h1>
          <nav className="flex justify-center items-center gap-2 text-sm font-semibold text-gray-600">
            <Link href="/" className="hover:text-[#ff4667] transition-colors">
              Home
            </Link>
            <span className="text-gray-400">&gt;</span>
            <span className="text-gray-900">Become an Instructor</span>
          </nav>
        </div>
      </div>

      {/* Share Knowledge Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-[#ff4667] font-semibold text-sm tracking-wide uppercase block">
                  Share Knowledge
                </span>
                <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
                  Share Your Knowledge. Inspire the Future.
                </h2>
                <p className="text-gray-500 text-sm lg:text-base leading-relaxed">
                  Share your knowledge, inspire learners worldwide, and earn while doing what you love. Join a community of experts transforming education through engaging and accessible content.
                </p>
              </div>

              {/* Grid of 4 benefit cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: "/icons/instructor-icon1.svg", title: "Flexible Work", desc: "Teach at your own pace." },
                  { icon: "/icons/instructor-icon2.svg", title: "Earning Potential", desc: "Monetize your expertise." },
                  { icon: "/icons/instructor-icon3.svg", title: "Impactful Teaching", desc: "Reach and educate globally." },
                  { icon: "/icons/instructor-icon4.svg", title: "Dedicated Support", desc: "Access to support guides." }
                ].map((card, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-[#FAF9FF] p-4 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                      <img src={card.icon} alt={card.title} className="w-6 h-6 object-contain" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{card.title}</h4>
                      <p className="text-xs text-gray-500">{card.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#instructor-register-form"
                className="inline-flex items-center gap-1 bg-[#ff4667] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#e03554] shadow-lg shadow-[#ff4667]/20 transition-all active:scale-[0.99]"
              >
                Register Now <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Right Images Column */}
            <div className="lg:col-span-5 relative hidden lg:block h-[510px] w-full share-your-knowledge-img">
              <img src="/shapes/shape-5.png" alt="" className="absolute top-[218px] left-[20px] z-10 w-16 h-auto pointer-events-none" />
              <img src="/shapes/shape-4.png" alt="" className="absolute top-[245px] left-[105px] z-10 w-24 h-auto pointer-events-none" />
              <img src="/shapes/shape-3.png" alt="" className="absolute right-[20px] top-[60px] z-10 w-12 h-auto pointer-events-none" />
              <img src="/shapes/shape-7.svg" alt="" className="absolute top-[105px] right-[53px] z-10 w-16 h-auto pointer-events-none" />
              
              <img
                src="/feature/feature-5.jpg"
                alt="Instructor 1"
                className="absolute top-0 left-0 w-[300px] h-[380px] object-cover rounded-2xl border-[6px] border-white shadow-xl z-20"
              />
              <img
                src="/feature/feature-6.jpg"
                alt="Instructor 2"
                className="absolute top-[220px] right-0 w-[220px] h-[280px] object-cover rounded-2xl border-[6px] border-white shadow-xl z-25"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-24 text-center">
          <div className="max-w-xl mx-auto space-y-3 mb-16">
            <span className="text-[#ff4667] font-semibold text-sm tracking-wide uppercase block">
              Our Workflow
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900">How It Works</h2>
            <p className="text-gray-500 text-sm">
              Turn Your Expertise into Impact in Just 3 Simple Steps!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "/icons/how-it-works-1.svg", step: "01", title: "Apply & Get Approved", desc: "Submit your application and get approved to access the instructor dashboard." },
              { icon: "/icons/how-it-works-2.svg", step: "02", title: "Create & Upload Content", desc: "Develop and upload your courses, including lessons, videos, quizzes, and resources." },
              { icon: "/icons/how-it-works-3.svg", step: "03", title: "Teach & Earn", desc: "Reach learners worldwide, deliver interactive lessons, and start earning from sales." }
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative">
                <span className="absolute top-4 right-6 text-3xl font-extrabold text-gray-100">{step.step}</span>
                <div className="flex justify-center mb-6">
                  <img src={step.icon} alt={step.title} className="w-16 h-16 object-contain" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-10 bg-gray-50 border-y border-gray-150">
        <div className="container mx-auto px-6 lg:px-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "/icons/counter-icon1.svg", val: "10", suffix: "K", label: "Online Courses", color: "text-blue-500" },
              { icon: "/icons/counter-icon2.svg", val: "200", suffix: "+", label: "Expert Tutors", color: "text-orange-500" },
              { icon: "/icons/counter-icon3.svg", val: "6", suffix: "K+", label: "Certified Courses", color: "text-sky-500" },
              { icon: "/icons/counter-icon4.svg", val: "60", suffix: "K+", label: "Online Students", color: "text-emerald-500" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl border border-gray-100 flex items-center gap-4 h-[113px] shadow-sm">
                <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <img src={stat.icon} alt={stat.label} className="w-7 h-7 object-contain" />
                </div>
                <div>
                  <h4 className={`text-2xl font-black ${stat.color} leading-none mb-1`}>
                    <AnimatedCounter target={stat.val} />{stat.suffix}
                  </h4>
                  <p className="text-gray-500 text-xs font-semibold">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section id="instructor-register-form" className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Form Image Left (Hidden on Mobile) */}
            <div className="hidden lg:block lg:col-span-6">
              <img
                src="/feature/feature-4.jpg"
                alt="Teacher explaining"
                className="w-full h-auto rounded-3xl object-cover shadow-2xl border-8 border-white"
              />
            </div>

            {/* Form Block Right */}
            <div className="lg:col-span-6 bg-[#FAF9FF] p-8 sm:p-12 rounded-3xl border border-gray-100">
              <div className="space-y-2 mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Register as Instructor</h3>
                <p className="text-gray-500 text-sm">
                  Required fields are marked <span className="text-[#ff4667] font-semibold">*</span>
                </p>
              </div>

              {error && (
                <div className="bg-red-50 text-red-500 text-sm p-3 rounded-lg border border-red-100 mb-6">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-50 text-green-600 text-sm p-3 rounded-lg border border-green-100 mb-6">
                  Instructor registered successfully! Redirecting to login...
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                    Full Name <span className="text-[#ff4667]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your Full Name"
                      className="w-full h-11 pl-10 pr-4 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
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
                      className="w-full h-11 pl-10 pr-4 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
                    />
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                    Phone Number <span className="text-[#ff4667]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your Phone Number"
                      className="w-full h-11 pl-10 pr-4 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
                    />
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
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
                      className="w-full h-11 pl-10 pr-10 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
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
                      className="w-full h-11 pl-10 pr-10 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#ff4667] focus:ring-1 focus:ring-[#ff4667]/20"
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

                <button
                  type="submit"
                  className="w-full h-11 bg-[#ff4667] text-white rounded-lg font-semibold text-sm hover:bg-[#e03554] active:scale-[0.99] transition-all flex items-center justify-center gap-1 shadow-lg shadow-[#ff4667]/20 mt-4"
                >
                  Submit Form
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Become an Instructor Primary Accent Banner */}
      <section className="container mx-auto px-6 lg:px-24 pb-20">
        <div className="bg-[#ff4667] rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl shadow-[#ff4667]/20">
          <img src="/shapes/instructor-bg-1.png" alt="" className="absolute left-0 bottom-0 max-h-[150px] opacity-30 pointer-events-none" />
          <img src="/shapes/instructor-bg-2.png" alt="" className="absolute right-0 top-0 max-h-[150px] opacity-30 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-2 text-center lg:text-left">
              <h3 className="text-2xl lg:text-3xl font-extrabold text-white">
                Become an Instructor
              </h3>
              <p className="text-white/80 text-sm leading-relaxed max-w-xl">
                Turn your expertise into impactful courses and inspire learners worldwide. Join our community of instructors and start your journey today!
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <a
                href="#instructor-register-form"
                className="bg-white text-[#ff4667] px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-50 transition-all active:scale-[0.99] shadow-md"
              >
                Start Teaching Today
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BecomeInstructorPage;
