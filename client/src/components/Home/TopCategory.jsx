// src/components/TopCategory.jsx
import Link from "next/link";

const categories = [
  {
    name: "Angular",
    courses: 3,
    icon: "/category/icon-1.svg",
    bgColor: "bg-red-50",
    ringColor: "ring-red-200",
  },
  {
    name: "Python",
    courses: 3,
    icon: "/category/icon-4.svg",
    bgColor: "bg-blue-50",
    ringColor: "ring-blue-200",
  },
  {
    name: "Node",
    courses: 3,
    icon: "/category/icon-3.svg",
    bgColor: "bg-green-50",
    ringColor: "ring-green-200",
  },
  {
    name: "Docker",
    courses: 2,
    icon: "/category/icon-2.svg",
    bgColor: "bg-purple-50",
    ringColor: "ring-purple-200",
  },
];

export default function TopCategory() {
  return (
    <div className="container mx-auto px-28  ">

      {/* Header */}
      <div className="text-center mb-8 ">
        <p className="text-pink-500 font-bold text-sm lg:text-lg mb-2">
          Favourite Course
        </p>
        <h2 className="text-3xl lg:text-4xl xl:text-4xl font-bold text-gray-900 mb-4">
          Top Category
        </h2>
        <p className="text-gray-500 max-w-3xl mx-auto text-sm lg:text-base leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget aenean accumsan bibendum
          gravida maecenas augue elementum et neque. Suspendisse imperdiet.
        </p>
      </div>

      {/* All Categories Button */}
      <div className="flex justify-center mb-10 ">
        <Link
          href="/categories"
          className="bg-[#342777] text-white-100 px-6  py-3 rounded-full hover:bg-[#2a1f5e] transition text-sm lfont-medium "          >
          All Categories
        </Link>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={`/category/${cat.name.toLowerCase()}`}
            className="group"
          >
            <div className={`p-6 lg:p-8 rounded-2xl   shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}>
              <div className="flex flex-col items-center text-center space-y-4">
                {/* Icon */}
                <div className="w-20 h-20 lg:w-24 lg:h-24   transition">
                  <img
                    src={cat.icon}
                    alt={cat.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                {/* Name */}
                <h3 className="text-lg lg:text-xl font-bold text-gray-900  transition">
                  {cat.name}
                </h3>
                {/* Courses Count */}
                <p className="text-sm lg:text-base text-gray-600">
                  {cat.courses} {cat.courses === 1 ? "Course" : "Courses"}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}