"use client";
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Instagram, Facebook, Youtube, Phone } from 'lucide-react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const collaborators = [
  { name: '@magic_in_frames', fileName: 'c1.jpg' },
  { name: '@weddingsbymilindmalik', fileName: 'c2.jpg' },
  { name: '@delhivelvet', fileName: 'c3.jpg' },
  { name: '@the_wedding_files', fileName: 'c4.jpg' },
  { name: '@collaborator_5', fileName: 'c5.jpg' },
  { name: '@collaborator_6', fileName: 'c6.jpg' },
  { name: '@collaborator_7', fileName: 'c7.jpg' },
];

export default function WeddingLandingPage() {
  return (
    <main className="bg-[#fdf0e6] min-h-screen py-20 px-4 font-serif">
      
      {/* --- CHERISHED MOMENTS SECTION --- */}
      <section className="max-w-5xl mx-auto text-center mb-32">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-[1px] w-12 md:w-16 bg-pink-300"></div>
          <span className="text-pink-400 uppercase tracking-[0.2em] text-[10px] md:text-xs font-sans">
            Follow Our Journey
          </span>
          <div className="h-[1px] w-12 md:w-16 bg-pink-300"></div>
        </div>
        
        <h2 className="text-3xl md:text-6xl text-slate-900 mb-10 tracking-[0.1em] font-light">
          CHERISHED MOMENTS
        </h2>
        
        {/* Social Card */}
        <div className="bg-white rounded-sm shadow-sm p-8 md:p-14 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            <SocialBox icon={<Instagram size={22}/>} label="@pradeepshukladecor" />
            <SocialBox icon={<Facebook size={22}/>} label="Pradeep Shukla Decor" />
            <SocialBox icon={<Youtube size={22}/>} label="@pradeepshukladecor9784" />
            <SocialBox icon={<Phone size={22}/>} label="+91 7599208222" />
          </div>
          
          <div className="space-y-1">
            <p className="text-gray-500 text-xs italic font-sans">Tag us in your photos and use our special hashtag</p>
            <p className="text-rose-500 font-bold tracking-wide font-sans text-sm md:text-base">
              #weddingbypsdecor
            </p>
          </div>
        </div>
      </section>

      {/* --- COLLABORATORS SECTION --- */}
      <section className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-6xl text-slate-900 mb-2 tracking-[0.1em] font-light">
          COLLABORATORS
        </h2>
        
        {/* Heart Divider */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-[1px] w-16 md:w-24 bg-pink-300"></div>
          <span className="text-pink-400 text-2xl">♡</span>
          <div className="h-[1px] w-16 md:w-24 bg-pink-300"></div>
        </div>
        
        <p className="text-rose-500 text-xs md:text-sm mb-16 font-sans tracking-wide">
          We're proud to work with these talented Artist and Studios.
        </p>

        {/* Swiper Slider */}
        <div className="px-4 md:px-10">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            loop={true}
            slidesPerView={1} 
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 }, 
            }}
            className="collaborator-swiper pb-24"
          >
            {collaborators.map((item, idx) => (
              <SwiperSlide key={idx}>
                <div className="flex flex-col items-center group cursor-pointer">
                  <div className="w-44 h-44 md:w-52 md:h-52 bg-white p-4 border-[10px] border-white/60 shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2 flex items-center justify-center">
                    <img 
                      src={`/${item.fileName}`} 
                      alt={item.name} 
                      className="max-w-full max-h-full object-contain"
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/200?text=Logo'; }}
                    />
                  </div>
                  <span className="mt-6 text-[12px] text-slate-600 tracking-tight font-sans uppercase">
                    {item.name}
                  </span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Custom CSS for Pagination Dots */}
      <style jsx global>{`
        .collaborator-swiper .swiper-pagination-bullet { 
          background: #d1d5db; 
          opacity: 1; 
          width: 8px; 
          height: 8px; 
          margin: 0 6px !important;
          transition: all 0.3s ease;
        }
        .collaborator-swiper .swiper-pagination-bullet-active { 
          background: #f472b6 !important; 
          width: 28px; 
          border-radius: 10px;
        }
        .collaborator-swiper .swiper-pagination {
          bottom: 20px !important;
        }
      `}</style>
    </main>
  );
}

function SocialBox({ icon, label }) {
  return (
    <div className="flex flex-col items-center gap-3 group cursor-pointer">
      <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-400 flex items-center justify-center transition-colors group-hover:bg-rose-500 group-hover:text-white">
        {icon}
      </div>
      <span className="text-[10px] md:text-[11px] text-gray-500 leading-tight font-sans max-w-[120px]">
        {label}
      </span>
    </div>
  );
}