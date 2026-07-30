import React from "react";
import { Star, Calendar, BookOpen, Users } from "lucide-react";
import Link from "next/link";

const FeaturedCourses = () => {
  const courses = [
    {
      id: 1,
      title: "Affiliate Marketing",
      subtitle: "How to Start Affiliate Marketing?",
      tag: "YOU DON'T WANT TO MISS THIS!",
      date: "17 Nov, 2022",
      curriculum: 1,
      students: 5,
      originalPrice: 60,
      discountedPrice: 55,
      rating: 0,
      imageUrl:
        "https://lizza.wpengine.com/lms/wp-content/uploads/sites/12/2022/11/New-Black-Yellow-and-White-Abstract-Photocentric-Modern-YouTube-Thumbnail-1.jpg",
      bgColor: "bg-yellow-50",
      showSubscribe: true,
    },
    {
      id: 2,
      title: "Artificial Intelligence",
      subtitle: "What's New with AI",
      date: "17 Nov, 2022",
      curriculum: 1,
      students: 3,
      originalPrice: 50,
      discountedPrice: 45,
      rating: 0,
      imageUrl:
        "https://lizza.wpengine.com/lms/wp-content/uploads/sites/12/2022/11/New-Blue-and-White-Bold-Tech-Youtube-Thumbnail-1.jpg",
      bgColor: "bg-gray-50",
      extraText: "WEDNESDAY NOVEMBER 27, 2025 AT APIA",
    },
    {
      id: 3,
      title: "Stock Market Investment",
      subtitle: "How to Invest in the Stock Market",
      instructor: "Lars Peeters & Investment",
      date: "17 Nov, 2022",
      curriculum: 3,
      students: 3,
      originalPrice: 70,
      discountedPrice: 35,
      rating: 4,
      imageUrl:
        "https://lizza.wpengine.com/lms/wp-content/uploads/sites/12/2017/11/New-Green-Modern-Study-with-Me-Youtube-Thumbnail-1.jpg",
      bgColor: "bg-green-50",
    },
  ];

  const getRatingStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section className="py-12 relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{
          backgroundImage: `url('/bg-3.png')`,
        }}
      />

      {/* Overlay Pattern Image */}
      {/* Perfect Centered Overlay - Screenshot Match */}
{/* Full Stretch Overlay - Best Quality */}
<div className="absolute inset-0 -z-10 overflow-hidden">
  <img
    src="/bg-4.png"
    alt="background overlay"
    className="w-full h-full object-cover opacity-90"
  />
</div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 space-y-10 sm:px-6 lg:px-8 relative z-0">
        {/* Header */}
        <div className="text-center  ">
          <p className="text-pink-500 font-bold text-sm lg:text-lg mb-2">
            What's New
          </p>
          <h2 className="text-3xl lg:text-4xl xl:text-4xl font-bold text-gray-900 mb-4">
            Featured Courses
          </h2>
          <p className="text-gray-500 max-w-3xl mx-auto text-sm lg:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget aenean
            accumsan bibendum gravida maecenas augue elementum et neque.
            Suspendisse imperdiet.
          </p>
        </div>

        
        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white-100 rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {/* Course Banner with Image */}
              <div
                className={`relative h-48 ${course.bgColor} overflow-hidden`}
              >
                <img
                  src={course.imageUrl}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Course Details */}
              <div className="p-5">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {course.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {course.curriculum} Curriculum
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {course.students} Students
                  </span>
                </div>

                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {course.title}
                </h4>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {course.subtitle ||
                    "Tempus aliquet eget sit amet tellus cras adipiscing enim. Feugiat in ante metus dictum at tempor..."}
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-pink-600">
                      ${course.discountedPrice}
                    </span>
                    <span className="text-sm text-gray-400 line-clamp-2 ml-2">
                      ${course.originalPrice}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {getRatingStars(course.rating)}
                    <span className="text-xs text-gray-500 ml-1">
                      ({course.rating})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center  ">
          <Link
            href="/courses"
            className="bg-[#342777] text-white-100 px-6  py-2 rounded-sm hover:bg-[#2a1f5e] transition text-sm font-semibold "
          >
            All Courses
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;
