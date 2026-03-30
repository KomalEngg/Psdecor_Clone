"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

export default function LoveNotes() {
  const data = [
    {
      name: "Garima & Abhishek",
      date: "December 2024",
      text: "The design of our wedding was nothing short of magical. Every detail reflected our personality and love story. We couldn’t have asked for a more perfect day!",
      img: "/port_1.jpg",
    },
    {
      name: "Rahul & Sneha",
      date: "January 2025",
      text: "Everything was beautifully designed and perfectly managed. Highly recommended!",
      img: "/port_2.jpg",
    },
    {
      name: "Aman & Priya",
      date: "February 2025",
      text: "Absolutely stunning decor and flawless execution.",
      img: "/port_3.jpg",
    },
    {
      name: "Karan & Neha",
      date: "March 2025",
      text: "They turned our dream wedding into reality!",
      img: "/port_4.jpg",
    },
    {
      name: "Vikas & Riya",
      date: "April 2025",
      text: "Elegant, classy, and unforgettable experience.",
      img: "/port_5.jpg",
    },
    {
      name: "Arjun & Meera",
      date: "May 2025",
      text: "Best decision ever choosing this team!",
      img: "/port_6.jpg",
    },
  ];

  return (
    <section className="bg-[#e7cfc0] py-14 sm:py-16 md:py-20 px-4">
      
      {/* Heading */}
      <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-serif tracking-[4px] sm:tracking-[6px] md:tracking-[8px]">
        LOVE NOTES
      </h2>

      {/* Divider */}
      <div className="flex justify-center items-center gap-2 sm:gap-3 mt-2 sm:mt-3 mb-8 sm:mb-10 md:mb-12">
        <div className="w-10 sm:w-14 md:w-16 h-[2px] bg-pink-400"></div>
        <span className="text-pink-500 text-lg sm:text-xl">♡</span>
        <div className="w-10 sm:w-14 md:w-16 h-[2px] bg-pink-400"></div>
      </div>

      {/* Swiper */}
      <div className="max-w-6xl mx-auto">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          loop={true}
        >
          {data.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow-lg">

                {/* LEFT IMAGE (FIXED HEIGHT) */}
                <div className="relative w-full h-[250px] sm:h-[300px] md:h-[400px]">
                  <Image
                    src={item.img}
                    alt="testimonial"
                    fill
                    className="object-cover"
                  />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex justify-center items-center">
                    <div className="bg-white w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer">
                      <span className="text-pink-500 text-lg sm:text-xl">▶</span>
                    </div>
                  </div>
                </div>

                {/* RIGHT CONTENT */}
                <div className="p-5 sm:p-6 md:p-10 flex flex-col justify-between">
                  
                  <div>
                    <p className="text-pink-500 text-xs sm:text-sm font-semibold tracking-wider">
                      TESTIMONIAL
                    </p>

                    {/* Stars */}
                    <div className="text-yellow-400 text-base sm:text-lg my-2">
                      ⭐⭐⭐⭐⭐
                    </div>

                    {/* Text */}
                    <p className="text-gray-600 italic leading-relaxed text-sm sm:text-base">
                      “{item.text}”
                    </p>
                  </div>

                  {/* Bottom User */}
                  <div className="mt-6 sm:mt-8 flex items-center gap-3 border-t pt-3 sm:pt-4">
                    <Image
                      src={item.img}
                      alt="user"
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <h4 className="text-pink-500 text-xs sm:text-sm font-semibold">
                        {item.name}
                      </h4>
                      <p className="text-gray-400 text-[10px] sm:text-xs">
                        {item.date}
                      </p>
                    </div>
                  </div>

                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}