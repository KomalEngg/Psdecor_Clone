"use client";
import React from 'react';
import Link from 'next/link';
import { FaChevronRight } from "react-icons/fa";

export default function DestinationWeddings() {
  const otherServices = [
    { name: "Wedding & Event Decorations", link: "/services/decorations" },
    { name: "Luxury Wedding Décor & Styling", link: "/services/luxury-wedding" },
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
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-[#9a9187]">
        {/* Replace with your destination hero image */}
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-serif mb-4">Destination Weddings</h1>
          <p className="text-lg italic font-light tracking-widest uppercase">Celebrate Love in Exotic Destinations</p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <div className="bg-[#FFF1E0] py-3 px-10">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[11px] text-gray-500 uppercase tracking-widest">
          <Link href="/" className="hover:text-pink-600 transition">Home</Link>
          <FaChevronRight size={8} />
          <Link href="/services" className="hover:text-pink-600 transition">Services</Link>
          <FaChevronRight size={8} />
          <span className="text-gray-800">Destination Weddings</span>
        </div>
      </div>

      {/* 2. MAIN CONTENT SECTIONS */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        
        {/* INTRODUCTION */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-800">
            Destination Weddings – PS Decor
          </h2>
          <h3 className="text-xl italic text-gray-600">Celebrate Love in Exotic Destinations</h3>
          <p className="text-gray-700 leading-relaxed text-lg">
            At <strong>PS Decor</strong>, we believe that weddings should be as unique as the couples themselves. Our <strong>Destination Wedding Decoration & Styling services</strong> are designed to transform your dream location into a magical celebration space. Whether you are planning a wedding on a <strong>beachside resort, royal palace, luxury hotel, heritage fort, or a serene hillside venue</strong>, we specialize in curating décor that blends seamlessly with the surroundings.
          </p>
        </div>

        {/* CUSTOMIZED THEMES */}
        <div className="bg-[#FFE4D5]/30 p-10 rounded-2xl space-y-4">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Customized Themes for Every Destination</h2>
          <p className="text-gray-700 leading-relaxed">
            No two destinations are alike, and neither should their décor be. At PS Decor, we design <strong>personalized themes inspired by the local culture, landscape, and couple's preferences</strong>. For a beach wedding, we craft décor with flowing fabrics, pastel color palettes, seashell accents, and tropical flowers. For a royal palace wedding, we focus on chandeliers, golden drapes, vintage props, and regal mandaps.
          </p>
        </div>

        {/* SOLUTIONS */}
        <div className="space-y-6">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">End-to-End Destination Wedding Décor Solutions</h2>
          <p className="text-gray-700 leading-relaxed">
            Planning a destination wedding can be overwhelming, but with PS Decor, you get <strong>comprehensive décor solutions from start to finish</strong>. Our services include venue styling, stage and mandap decoration, seating arrangements, table centerpieces, floral installations, lighting effects, lounge setups, and entryway décor. We also provide <strong>pre-wedding décor for mehendi, haldi, sangeet, and cocktail parties</strong>.
          </p>
        </div>

        {/* EXPERTISE */}
        <div className="bg-[#FFE4D5]/30 p-10 rounded-2xl space-y-4">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Expertise in Luxury Destination Weddings</h2>
          <p className="text-gray-700 leading-relaxed">
            Destination weddings require an eye for detail and the ability to adapt to different cultural and geographical contexts. At PS Decor, we bring our <strong>expertise in luxury wedding styling</strong> to destinations across India and abroad. Be it a <strong>Goa beach wedding, Udaipur palace wedding, Jaipur heritage celebration, Kerala backwater wedding, or an international destination like Bali, Dubai, or Thailand</strong>, our décor concepts are tailored to reflect both the local charm and your personal vision.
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