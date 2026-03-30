"use client";
import React from 'react';
import Link from 'next/link';
import { FaChevronRight } from "react-icons/fa";

export default function wedding_venue() {
  const otherServices = [
    { name: "Wedding & Event Decorations", link: "/services/decorations" },
    { name: "Luxury Wedding Décor & Styling", link: "/services/luxury-wedding" },
    { name: "Destination Weddings", link: "/services/destination-weddings" },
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
      <section className="relative h-[350px] md:h-[450px] flex items-center justify-center overflow-hidden bg-[#908982]">
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-7xl font-serif mb-4">Wedding Venue Booking</h1>
          <p className="text-base md:text-xl italic font-light tracking-widest">Find the Perfect Venue for Your Dream Wedding</p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <div className="bg-[#FFF1E0] py-3 px-6 md:px-10">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[10px] md:text-[11px] text-gray-500 uppercase tracking-widest overflow-hidden whitespace-nowrap">
          <Link href="/" className="hover:text-pink-600 transition">Home</Link>
          <FaChevronRight size={8} className="flex-shrink-0" />
          <Link href="/services" className="hover:text-pink-600 transition">Services</Link>
          <FaChevronRight size={8} className="flex-shrink-0" />
          <span className="text-gray-800 truncate">Wedding Venue Booking</span>
        </div>
      </div>

      {/* 2. MAIN CONTENT SECTIONS */}
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 space-y-12 md:space-y-20">
        
        {/* INTRODUCTION */}
        <div className="space-y-6">
          <h2 className="text-2xl md:text-4xl font-serif text-slate-800">
            Wedding Venue Booking – PS Decor
          </h2>
          <h3 className="text-lg md:text-xl italic text-gray-600">Find the Perfect Venue for Your Dream Wedding</h3>
          <p className="text-gray-700 leading-relaxed text-base md:text-lg">
            A wedding begins with the right venue, and at <strong>PS Decor</strong>, we make the process effortless with our <strong>Wedding Venue Booking services</strong>. Whether you are looking for a <strong>luxury banquet hall, heritage palace, riverside resort, 5-star hotel, or outdoor garden venue</strong>, we help you find and book the perfect location for your big day. Our venue booking experts consider your <strong>budget, guest count, theme preferences, and cultural requirements</strong> to recommend the most suitable options.
          </p>
        </div>

        {/* WIDE RANGE OF VENUES (Peach Box) */}
        <div className="bg-[#FFE4D5]/40 p-8 md:p-12 rounded-2xl space-y-4 shadow-sm">
          <h2 className="text-xl md:text-2xl font-serif text-slate-800 uppercase tracking-widest">Wide Range of Wedding Venues Across Locations</h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            From grand city weddings to serene destination celebrations, PS Decor provides end-to-end assistance in booking venues tailored to your needs. For couples dreaming of a royal celebration, we offer bookings in <strong>palaces and heritage forts in Jaipur, Udaipur, and Jodhpur</strong>. For those seeking a modern touch, we recommend <strong>luxury hotels, banquet halls, and resorts in metropolitan hubs like Delhi, Mumbai, and Bangalore</strong>.
          </p>
        </div>

        {/* END-TO-END SOLUTIONS */}
        <div className="space-y-6">
          <h2 className="text-xl md:text-2xl font-serif text-slate-800 uppercase tracking-widest">End-to-End Venue Booking Solutions</h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            Booking a venue is not just about space—it's about creating the right atmosphere for your special day. At PS Decor, we handle <strong>site visits, vendor coordination, décor compatibility checks, catering tie-ups, and accommodation arrangements</strong> along with venue bookings. We also take care of <strong>legal permissions, sound and lighting approvals, and destination wedding logistics</strong>, ensuring that everything runs smoothly.
          </p>
        </div>

        {/* TAILORED VENUES (Peach Box) */}
        <div className="bg-[#FFE4D5]/40 p-8 md:p-12 rounded-2xl space-y-4 shadow-sm">
          <h2 className="text-xl md:text-2xl font-serif text-slate-800 uppercase tracking-widest">Tailored Venues for Every Celebration</h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            Every wedding is unique, and so are our venue options. For an intimate wedding, we suggest <strong>boutique resorts, luxury villas, and private lawns</strong>, while for a grand celebration, we offer <strong>ballrooms, heritage hotels, and convention centers</strong>. Our venue booking services extend to <strong>corporate events, anniversaries, and luxury parties</strong>, making PS Decor a one-stop solution for all celebrations.
          </p>
        </div>

        {/* WHY CHOOSE US */}
        <div className="space-y-6">
          <h2 className="text-xl md:text-2xl font-serif text-slate-800 uppercase tracking-widest">Why Choose PS Decor for Wedding Venue Booking</h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            With years of experience and a deep understanding of weddings, PS Decor is more than just a décor company—we are <strong>trusted wedding planners</strong> who help couples at every step of their journey. Our venue booking services are designed to <strong>save time, reduce stress, and ensure that you get the best location within your budget</strong>. With PS Decor by your side, your dream wedding venue is just a call away.
          </p>
        </div>

      </div>

      {/* 3. OTHER SERVICES GRID */}
      <section className="bg-gray-50 py-16 md:py-24 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif text-center mb-12 text-slate-800 uppercase tracking-[0.2em]">Other Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherServices.map((service, index) => (
              <Link 
                key={index} 
                href={service.link}
                className="bg-white p-4 h-28 md:h-32 flex items-center justify-center text-center rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-pink-200 hover:-translate-y-1 transition-all group"
              >
                <div className="flex flex-col items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-pink-400 rounded-full group-hover:scale-150 transition-transform"></div>
                   <span className="text-[10px] md:text-[12px] font-bold text-slate-700 uppercase tracking-wider">{service.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}