"use client";
import React from 'react';
import Link from 'next/link';
import { FaChevronRight } from "react-icons/fa";

export default function HospitalityServicesPage() {
  const otherServices = [
    { name: "Wedding & Event Decorations", link: "/services/decorations" },
    { name: "Luxury Wedding Décor & Styling", link: "/services/luxury-wedding" },
    { name: "Destination Weddings", link: "/services/destination-weddings" },
    { name: "Wedding Venue Booking", link: "/services/wedding-venue" },
    { name: "Wedding Planning & Management", link: "/services/wedding-planning" },
    { name: "Invitations & Wedding Stationery", link: "/services/invitations" },
    { name: "Entertainment & Artist Management", link: "/services/entertainment" },
    { name: "Catering & Food Experiences", link: "/services/catering" },
    { name: "Photography & Cinematic Films", link: "/services/photography" },
    { name: "Special Effects & Unique Experiences", link: "/services/special-effects" },
  ];

  return (
    <main className="min-h-screen bg-white">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        {/* Replace with your hospitality hero image (image_953ebf.jpg) */}
        <img 
          src="/hospitality_hero.jpg" 
          alt="Hospitality & Guest Services" 
          className="absolute w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-serif mb-4 drop-shadow-lg">Hospitality & Guest Services</h1>
          <p className="text-lg italic font-light tracking-widest uppercase drop-shadow-md">Making Guests Feel Truly Special</p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <div className="bg-[#FFF1E0] py-3 px-6 md:px-10">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[11px] text-gray-500 uppercase tracking-widest">
          <Link href="/" className="hover:text-pink-600 transition">Home</Link>
          <FaChevronRight size={8} />
          <Link href="/services" className="hover:text-pink-600 transition">Services</Link>
          <FaChevronRight size={8} />
          <span className="text-gray-800">Hospitality & Guest Services</span>
        </div>
      </div>

      {/* 2. MAIN CONTENT SECTIONS */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        
        {/* INTRODUCTION */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-800">
            Hospitality & Guest Services – PS Decor
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            A wedding is not just about the couple—it is also about the guests who come to bless and celebrate the occasion. At <strong>PS Decor</strong>, we understand the importance of <strong>Hospitality & Guest Services</strong> in creating unforgettable wedding experiences. From the moment your guests arrive until they leave, we ensure they are welcomed, cared for, and made to feel part of your joyous journey. With services like <strong>airport pickups, welcome kits, hotel check-ins, itinerary management, and personalized assistance</strong>, we create a smooth, stress-free experience.
          </p>
        </div>

        {/* SEAMLESS GUEST MANAGEMENT (Peach Box) */}
        <div className="bg-[#FFE4D5]/30 p-8 md:p-12 rounded-2xl space-y-4">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Seamless Guest Management Services</h2>
          <p className="text-gray-700 leading-relaxed">
            Managing hundreds of guests across multiple functions can be overwhelming, but PS Decor makes it effortless with <strong>end-to-end guest management solutions</strong>. Our dedicated hospitality team coordinates <strong>transport arrangements, hotel accommodations, luggage assistance, seating plans, and event flow management</strong>. For destination weddings, we provide <strong>travel coordination, shuttle services, and round-the-clock support</strong>.
          </p>
        </div>

        {/* PERSONALIZED TOUCHES */}
        <div className="space-y-6">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Personalized Hospitality Touches</h2>
          <p className="text-gray-700 leading-relaxed">
            We believe that hospitality is in the details. That's why PS Decor goes beyond basics to create <strong>personalized guest experiences</strong>. From <strong>customized welcome hampers, themed room décor, and personalized itinerary booklets</strong> to <strong>on-ground assistance counters, cultural welcome rituals, and multilingual staff support</strong>, we ensure every guest feels valued.
          </p>
        </div>

        {/* LUXURY GUEST SERVICES (Peach Box) */}
        <div className="bg-[#FFE4D5]/30 p-8 md:p-12 rounded-2xl space-y-4">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Luxury Guest Services for Unmatched Comfort</h2>
          <p className="text-gray-700 leading-relaxed">
            Weddings are celebrations of love and luxury, and our <strong>guest services</strong> are tailored to reflect that grandeur. We offer <strong>VIP guest assistance, luxury fleet transportation, red carpet welcomes, lounge areas, valet parking, and premium concierge services</strong> for high-profile events. From <strong>bridal party assistance to senior citizen care and child-friendly services</strong>, we ensure every guest enjoys the wedding without any inconvenience.
          </p>
        </div>

        {/* WHY CHOOSE US */}
        <div className="space-y-6">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Why Choose PS Decor for Wedding Hospitality & Guest Management</h2>
          <p className="text-gray-700 leading-relaxed">
            At PS Decor, we know that happy guests equal a successful wedding. With years of expertise in <strong>luxury weddings and destination celebrations</strong>, we deliver hospitality solutions that go beyond expectations. Our team is professional, courteous, and trained to handle everything with a personal touch. With PS Decor by your side, you don’t just host a wedding—you host an experience where every guest feels like family.
          </p>
        </div>

      </div>

      {/* 3. OTHER SERVICES GRID */}
      <section className="bg-gray-50 py-20 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif text-center mb-12 text-slate-800 uppercase tracking-[0.2em]">Other Services</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {otherServices.map((service, index) => (
              <Link 
                key={index} 
                href={service.link}
                className="bg-white p-6 h-32 flex items-center justify-center text-center rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-pink-200 transition-all group"
              >
                <div className="flex flex-col items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-pink-400 rounded-full group-hover:scale-150 transition-transform"></div>
                   <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">{service.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}