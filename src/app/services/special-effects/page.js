"use client";
import React from 'react';
import Link from 'next/link';
import { FaChevronRight, FaMagic, FaCloud, FaFire, FaWind } from "react-icons/fa";

export default function SpecialEffectsService() {
  const otherServices = [
    { name: "Wedding & Event Decorations", href: "/wedding-decor" },
    { name: "Luxury Wedding Décor & Styling", href: "/services/luxury-wedding" },
    { name: "Destination Weddings", href: "/services/destination-weddings" },
    { name: "Wedding Venue Booking", href: "/services/wedding-venue" },
    { name: "Wedding Planning & Management", href: "/services/wedding-planning" },
    { name: "Invitations & Wedding Stationery", href: "/services/invitations" },
    { name: "Hospitality & Guest Services", href: "/services/hospitality" },
    { name: "Photography & Cinematic Films", href: "/services/photography" },
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F0]">
      {/* HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center text-center bg-[#4a443f]">
        <div className="z-10 px-4">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">
            Special Effects & Unique Experiences
          </h1>
          <p className="text-white italic text-lg md:text-xl">
            Adding the "Wow" Factor to Your Celebration
          </p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <div className="bg-[#FFF1E0] py-3 px-6 md:px-20 border-b border-black/5">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[11px] text-gray-500 uppercase tracking-widest">
          <Link href="/" className="hover:text-pink-600">Home</Link>
          <FaChevronRight size={8} />
          <Link href="/services" className="hover:text-pink-600">Services</Link>
          <FaChevronRight size={8} />
          <span className="text-gray-800">Special Effects</span>
        </div>
      </div>

      {/* CONTENT SECTIONS */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-24">
        
        {/* Section 1: Intro */}
        <section className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif mb-6 text-gray-800">Creating Magical Moments</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            At <strong>PS Decor</strong>, we believe that every wedding should have a "Wow" factor. 
            Our <strong>Special Effects & Unique Experiences</strong> are designed to elevate your entry, 
            varmala, and first dance into a cinematic spectacle. We use state-of-the-art technology 
            to create safe yet stunning visual effects that leave your guests in awe.
          </p>
        </section>

        {/* Section 2: FX Grid */}
        <section className="grid md:grid-cols-3 gap-8 items-start">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#e6d3c6] text-center">
            <FaCloud className="text-pink-600 mb-4 mx-auto" size={40} />
            <h3 className="text-xl font-serif mb-3">Dry Ice (Low Fog)</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Create a "walking on clouds" effect for your first dance or varmala entry with our premium low-lying fog machines.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#e6d3c6] text-center">
            <FaFire className="text-pink-600 mb-4 mx-auto" size={40} />
            <h3 className="text-xl font-serif mb-3">Cold Fire Pyros</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Safe, sparkular effects that produce zero smoke and zero heat, perfect for grand entries and stage celebrations.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#e6d3c6] text-center">
            <FaWind className="text-pink-600 mb-4 mx-auto" size={40} />
            <h3 className="text-xl font-serif mb-3">Floral Showers</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Automatic petal-dropping machines and CO2 canons for a grand, celebratory shower during your key moments.
            </p>
          </div>
        </section>

        {/* Section 3: Personalized Touches */}
        <div className="bg-[#FFE4D5]/30 p-10 md:p-16 rounded-3xl space-y-6">
          <h2 className="text-3xl font-serif text-slate-800 text-center">Personalized Experiences</h2>
          <p className="text-gray-700 leading-relaxed text-center max-w-4xl mx-auto">
            Beyond standard visual effects, we specialize in <strong>customized wedding themes</strong>. 
            From <strong>holographic projections and laser shows</strong> to <strong>personalized LED dance floors 
            and interactive photo booths</strong>, we ensure your wedding is modern, unique, and technologically advanced.
          </p>
          <div className="flex justify-center pt-6">
             <Link href="/contact" className="bg-pink-600 text-white px-10 py-3 rounded-full font-bold hover:bg-pink-700 transition shadow-lg">
                Book Unique FX
             </Link>
          </div>
        </div>

        {/* Section 4: Why Us */}
        <section className="space-y-6 text-center">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Why Choose PS Decor Special Effects?</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Safety and precision are our hallmarks. Our technical team manages every effect with professional equipment, 
            ensuring perfect timing with your music and lighting. We handle all <strong>permissions, setups, and safety checks</strong>, 
            so you can enjoy your magical moments worry-free.
          </p>
        </section>
      </div>

      {/* OTHER SERVICES FOOTER */}
      <section className="bg-[#edd6c8] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h4 className="text-center font-serif text-2xl mb-10 text-gray-800">Explore Our Other Services</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {otherServices.map((service) => (
              <Link key={service.name} href={service.href} 
                className="bg-white p-4 text-center rounded-lg text-[10px] font-bold uppercase tracking-tighter hover:bg-pink-600 hover:text-white transition shadow-sm border border-black/5 flex items-center justify-center min-h-[60px]">
                {service.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}