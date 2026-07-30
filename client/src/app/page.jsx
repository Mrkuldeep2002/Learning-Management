import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Landing from "@/app/(nondashboard)/landing/page";
import HomeDetailSection from "@/components/Home/HomeDetailSection";
import TopCategory from "@/components/Home/TopCategory";
import FeaturedCourses from "@/components/Home/FeaturedCourses";
import MasterSkills from "@/components/Home/MasterSkills";
import FeaturedInstructors from "@/components/Home/FeaturedInstructors";
import TrustedBrands from "@/components/Home/TrustedBrands";
import Testimonials from "@/components/Home/Testimonials";
import BecomeInstructorCards from "@/components/Home/BecomeInstructorCards";
import Footer from "@/components/Home/Footer";

export default function Home() {
  return (
    <>
      <div>
        <div className="non-Dashboard bg-[url('/bg-3.png')] bg-cover bg-center min-h-screen">
          <NonDashboardNavbar />
          <main className="nondashboard-layout__main pt-20">
            <Landing />
          </main>
        </div>
        <HomeDetailSection />  
      </div>
      
      {/* Top Category */}
      <div className="py-16 p-24 bg-white">
        <TopCategory />
      </div>

      {/* Featured Courses */}
      <div>
        <FeaturedCourses />
      </div>

      {/* Master Skills (Certified checklist + Floating illustration) */}
      <MasterSkills />

      {/* Featured Instructors Grid */}
      <FeaturedInstructors />

      {/* Partners Brand Carousel */}
      <TrustedBrands />

      {/* Testimonials Slider */}
      <Testimonials />

      {/* Call to action grids */}
      <BecomeInstructorCards />

      {/* Footer Section */}
      <Footer />
    </>
  );
}
