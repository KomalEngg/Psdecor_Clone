"use client";

import { Award } from "lucide-react";

export default function AwardsPage() {
  const awards = [
    "Best Wedding Decor Award 2023",
    "Certified Event Planner – IEDP",
    "ISO 9001:2015 Certified",
    "Member – National Event Association",
  ];

  return (
    <div className="bg-[#fff1e0] py-14 sm:py-16 md:py-20 px-4">

      {/* Heading */}
      <h1 className="text-center font-serif text-3xl sm:text-4xl md:text-5xl tracking-[4px] sm:tracking-[6px]">
        Awards & Certifications
      </h1>

      {/* Subtitle */}
      <p className="text-center text-gray-700 text-sm sm:text-base mt-4 mb-10 max-w-2xl mx-auto leading-relaxed">
        Celebrating our journey of excellence through prestigious awards and trusted industry certifications.
      </p>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {awards.map((item, i) => (
          <div
            key={i}
            className="bg-[#f3dcc8] rounded-xl p-8 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
          >
            
            {/* Black Icon */}
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-sm">
                <Award className="w-6 h-6 text-black" />
              </div>
            </div>

            {/* Text */}
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              {item}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}