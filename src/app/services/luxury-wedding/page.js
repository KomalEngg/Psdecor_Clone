"use client";
import React from 'react';
import Link from 'next/link';
import { FaChevronRight } from "react-icons/fa";

export default function LuxuryWeddingPage() {
  const otherServices = [
    { name: "Wedding & Event Decorations", link: "/services/decorations" },
    { name: "Destination Weddings", link: "/services/destination" },
    { name: "Wedding Venue Booking", link: "/services/venue" },
    { name: "Wedding Planning & Management", link: "/services/planning" },
    { name: "Invitations & Wedding Stationery", link: "/services/invitations" },
    { name: "Hospitality & Guest Services", link: "/services/hospitality" },
    { name: "Entertainment & Artist Management", link: "/services/entertainment" },
    { name: "Catering & Food Experiences", link: "/services/catering" },
    { name: "Photography & Cinematic Films", link: "/services/photography" },
    { name: "Special Effects & Unique Experiences", link: "/services/special-effects" },
  ];

  return (
    <main className="min-h-screen bg-white ">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative h-[450px] flex items-center justify-center overflow-hidden">
        {/* Replace with your actual luxury hero image */}
        <img 
          src="/luxury_hero.jpg" 
          alt="Luxury Wedding Decor" 
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-serif mb-4">Luxury Wedding Décor & Styling</h1>
          <p className="text-lg italic font-light tracking-widest">Creating Timeless Luxury for Your Wedding</p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <div className="bg-[#FFF1E0] py-3 px-10">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[11px] text-gray-500 uppercase tracking-widest">
          <Link href="/" className="hover:text-pink-600">Home</Link>
          <FaChevronRight size={8} />
          <Link href="/services" className="hover:text-pink-600">Services</Link>
          <FaChevronRight size={8} />
          <span className="text-gray-800">Luxury Wedding Décor & Styling</span>
        </div>
      </div>

      {/* 2. MAIN CONTENT SECTIONS */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
        
        {/* SECTION 1: INTRODUCTION */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-800 border-l-4 border-pink-400 pl-6">
            Luxury Wedding Décor & Styling – PS Decor
          </h2>
          <h3 className="text-xl italic text-gray-600">Creating Timeless Luxury for Your Wedding</h3>
          <p className="text-gray-700 leading-relaxed text-lg">
            At <strong>PS Decor</strong>, we believe that weddings are milestones of life that deserve nothing less than perfection. Our <strong>Luxury Wedding Décor & Styling</strong> services are crafted to transform ordinary venues into extraordinary experiences. With an eye for detail and a flair for sophistication, our decorators blend creativity, tradition, and modern trends to curate an atmosphere that reflects your personality.
          </p>
        </div>

        {/* SECTION 2: BESPOKE STYLING (Colored Background) */}
        <div className="bg-[#FFE4D5]/30 p-10 rounded-2xl">
          <h2 className="text-3xl font-serif text-slate-800 mb-6 text-center uppercase tracking-widest">Bespoke Styling That Reflects Your Story</h2>
          <p className="text-gray-700 leading-relaxed text-center max-w-4xl mx-auto">
            Every couple has a unique journey, and our décor tells that story through carefully chosen themes and concepts. Whether you envision a <strong>royal palace-inspired wedding</strong>, a chic modern décor with minimalism, a bohemian outdoor setup, or a fairytale-inspired theme, PS Decor brings your imagination to reality.
          </p>
        </div>

        {/* SECTION 3: SIGNATURE ELEMENTS */}
        <div className="space-y-6">
          <h2 className="text-3xl font-serif text-slate-800 border-l-4 border-pink-400 pl-6 uppercase tracking-widest">Signature Elements of Luxury Wedding Décor</h2>
          <p className="text-gray-700 leading-relaxed">
            Luxury is in the details, and our styling is distinguished by signature décor elements that add grandeur to every wedding. Imagine a venue filled with <strong>crystal chandeliers, designer table centerpieces, cascading floral ceilings, royal drapery, and custom lighting effects</strong> to set the perfect mood.
          </p>
        </div>

        {/* SECTION 4: WHY CHOOSE US */}
        <div className="bg-[#FFE4D5]/30 p-10 rounded-2xl">
          <h2 className="text-3xl font-serif text-slate-800 mb-6 text-center uppercase tracking-widest">Why Choose PS Decor for Luxury Wedding Styling</h2>
          <p className="text-gray-700 leading-relaxed text-center max-w-4xl mx-auto">
            At PS Decor, we go beyond decoration—we curate experiences that embody luxury, creativity, and elegance. Our <strong>years of expertise, innovative approach, and passion for design</strong> have made us a trusted name in the wedding industry.
          </p>
        </div>

      </div>

      {/* 3. OTHER SERVICES GRID */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-serif text-center mb-12 text-slate-800 uppercase tracking-[0.2em]">Other Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherServices.map((service, index) => (
              <Link 
                key={index} 
                href={service.link}
                className="bg-white p-6 h-32 flex items-center justify-center text-center rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-pink-200 transition-all group"
              >
                <div className="flex flex-col items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-pink-400 rounded-full group-hover:scale-150 transition-transform"></div>
                   <span className="text-[12px] font-bold text-slate-700 uppercase tracking-wider">{service.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}