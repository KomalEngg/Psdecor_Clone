"use client";
import React from 'react';
import Link from 'next/link';
import { FaChevronRight } from "react-icons/fa";

export default function wedding_planning() {
  const otherServices = [
    { name: "Wedding & Event Decorations", link: "/services/decorations" },
    { name: "Luxury Wedding Décor & Styling", link: "/services/luxury-wedding" },
    { name: "Destination Weddings", link: "/services/destination-weddings" },
    { name: "Wedding Venue Booking", link: "/services/wedding-venue" },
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
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        {/* Replace with your planning hero image (image_95b288.jpg) */}
        <img 
          src="/s1.jpg" 
          alt="Wedding Planning & Management" 
          className="absolute w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-serif mb-4">Wedding Planning & Management</h1>
          <p className="text-lg italic font-light tracking-widest">Your Vision, Our Expertise</p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <div className="bg-[#FFF1E0] py-3 px-6 md:px-10">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[11px] text-gray-500 uppercase tracking-widest">
          <Link href="/" className="hover:text-pink-600 transition">Home</Link>
          <FaChevronRight size={8} />
          <Link href="/services" className="hover:text-pink-600 transition">Services</Link>
          <FaChevronRight size={8} />
          <span className="text-gray-800">Wedding Planning & Management</span>
        </div>
      </div>

      {/* 2. MAIN CONTENT SECTIONS */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        
        {/* INTRODUCTION */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-800">
            Wedding Planning & Management – PS Decor
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            At <strong>PS Decor</strong>, we understand that weddings are not just events—they are the beginning of a lifelong journey. Our <strong>Wedding Planning & Management</strong> services are designed to take the stress out of organizing while ensuring that every detail of your celebration is executed with perfection. From <strong>venue selection, décor, catering, entertainment, guest management, photography, and logistics</strong> to the tiniest finishing touches, we handle it all with precision and creativity.
          </p>
        </div>

        {/* END-TO-END SERVICES (Peach Box) */}
        <div className="bg-[#FFE4D5]/30 p-8 md:p-12 rounded-2xl space-y-4">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">End-to-End Wedding Planning Services</h2>
          <p className="text-gray-700 leading-relaxed">
            Every couple dreams of a flawless wedding, and our comprehensive wedding planning solutions make that dream a reality. We provide <strong>theme planning, vendor coordination, budget management, event scheduling, hospitality arrangements, and personalized décor styling</strong>, ensuring nothing is left to chance. Our expert team curates <strong>cultural weddings, luxury weddings, destination weddings, and modern contemporary setups</strong>.
          </p>
        </div>

        {/* PERSONALIZED MANAGEMENT */}
        <div className="space-y-6">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Personalized Wedding Management for Every Couple</h2>
          <p className="text-gray-700 leading-relaxed">
            No two weddings are alike, and at PS Decor, we believe in celebrating individuality. Our wedding management team works closely with couples to understand their story, cultural traditions, and style preferences. Based on this, we create <strong>custom wedding roadmaps that include itinerary design, entertainment planning, food & beverage selections, seating arrangements, and guest experiences</strong>.
          </p>
        </div>

        {/* STRESS-FREE EXECUTION (Peach Box) */}
        <div className="bg-[#FFE4D5]/30 p-8 md:p-12 rounded-2xl space-y-4">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Stress-Free Execution with Professional Management</h2>
          <p className="text-gray-700 leading-relaxed">
            Wedding planning often comes with challenges—multiple vendors, tight schedules, and budget constraints. With PS Decor as your partner, you don’t have to worry about these hurdles. Our professional wedding planners specialize in <strong>vendor negotiations, on-site coordination, time management, guest logistics, and troubleshooting last-minute issues</strong>.
          </p>
        </div>

        {/* WHY CHOOSE US */}
        <div className="space-y-6">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Why Choose PS Decor for Wedding Planning & Management</h2>
          <p className="text-gray-700 leading-relaxed">
            What makes PS Decor stand out is our ability to combine luxury décor expertise with end-to-end wedding management services. We are not just decorators—we are wedding planners who deliver complete solutions under one roof. With <strong>years of experience, a dedicated team, and strong vendor networks</strong>, we provide budget-friendly yet premium services for weddings of all scales.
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