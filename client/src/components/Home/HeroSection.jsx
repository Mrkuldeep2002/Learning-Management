// src/components/HeroSection.jsx
import SearchIcon from "@mui/icons-material/Search";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import StarIcon from '@mui/icons-material/Star';

export default function HeroSection() {
  return (
    <div 
      className="bg-cover bg-center min-h-screen py-24"
      style={{ 
        backgroundImage: `url('/bg-3.png')` 
      }}
    >
      <div className="container mx-auto px-4 flex flex-col lg:flex-row justify-between items-center h-full gap-10">
        
        {/* Left Side - Text + Search */}
        <div className="lg:w-2/3 space-y-8">
          
          {/* Tagline */}
          <p className="text-gray-600 text-xl font-medium">
            The Leader in Online Learning
          </p>

          {/* Main Heading */}
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight max-w-2xl">
            Engaging & Accessible Online Courses For All
          </h1>

          {/* Search Bar */}
          <div className="max-w-2xl">
            <div className="flex items-center bg-white p-3 rounded-full shadow-lg h-16">
              <SearchIcon className="text-purple-600 ml-3" />
              <input
                type="text"
                placeholder="Search School, Online educational centers, etc"
                className="flex-1 outline-none text-gray-700 text-lg px-3"
              />
              <button className="bg-purple-600 text-white p-3 rounded-full hover:bg-purple-700 transition">
                <ArrowForwardIcon />
              </button>
            </div>
          </div>

          {/* Trust Stats */}
          <div className="space-y-3">
            <p className="text-xl text-gray-600 font-medium">
              Trusted by over <strong>15K Users</strong> worldwide since 2022
            </p>
            <div className="flex items-center gap-8 text-gray-900">
              <div className="text-5xl font-bold">81+</div>
              <div className="flex items-center gap-2">
                <span className="text-5xl font-bold">4.5</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="text-yellow-500 text-2xl" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="lg:w-1/3 flex justify-center">
          <img 
            src="/hero-2.png" 
            alt="Student learning"
            className="w-full max-w-md"
          />
        </div>
      </div>
    </div>
  );
}