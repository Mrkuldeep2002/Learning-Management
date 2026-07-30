'use client'
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const HomeDetailSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const cards = [
    {
      icon: "/icons/icon1.svg",
      alt: "Online Courses",
      count: "5K+",
      label: "Online Courses",
    },
    {
      icon: "/icons/icon2.svg",
      alt: "Expert Tutors",
      count: "186+",
      label: "Expert Tutors",
    },
    {
      icon: "/icons/icon3.svg",
      alt: "Certified Courses",
      count: "5K+",
      label: "Certified Courses",
    },
    {
      icon: "/icons/icon4.svg",
      alt: "Online Students",
      count: "55K+",
      label: "Online Students",
    },
  ];

  const NumberCounter = ({ end, duration = 2 }) => {
    const [count, setCount] = useState(0);
    const suffix = end.match(/[K+]+$/g)?.[0] || "+"; // Extract K+ or +
    const numericPart = parseFloat(end); // Get numeric part (e.g., 2, 186, 5, 55)

    useEffect(() => {
      if (!isInView) return;

      let start = 0;
      const increment = numericPart / (duration * 60); // 60 FPS
      const timer = setInterval(() => {
        start += increment;
        if (start >= numericPart) {
          start = numericPart;
          clearInterval(timer);
        }
        setCount(start);
      }, 1000 / 60);

      return () => clearInterval(timer);
    }, [isInView, numericPart, duration]);

    return (
      <span>
        {Math.floor(count).toLocaleString() + suffix}
      </span>
    );
  };

  return (
    <div ref={ref} className="container mx-auto px-28  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-8 -mt-24">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          className="bg-white-100 border rounded-3xl p-6 flex justify-around items-center  shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
        >
          <img src={card.icon} alt={card.alt} />
          <div>
            <h1 className="text-accent font-bold text-2xl">
              <NumberCounter end={card.count} />
            </h1>
            <p className="text-neutral text-lg">{card.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default HomeDetailSection;