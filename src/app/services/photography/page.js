"use client";
import React from 'react';
import Link from 'next/link';
import { FaChevronRight, FaCamera, FaVideo, FaImage, FaHeart } from "react-icons/fa";

export default function PhotographyService() {
  const otherServices = [
    { name: "Wedding & Event Decorations", href: "/wedding-decor" },
    { name: "Luxury Wedding Décor & Styling", href: "/services/luxury-wedding" },
    { name: "Destination Weddings", href: "/services/destination-weddings" },
    { name: "Wedding Venue Booking", href: "/services/wedding-venue" },
    { name: "Wedding Planning & Management", href: "/services/wedding-planning" },
    { name: "Invitations & Wedding Stationery", href: "/services/invitations" },
    { name: "Hospitality & Guest Services", href: "/services/hospitality" },
    { name: "Catering & Food Experiences", href: "/services/catering" },
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F0]">
      {/* HERO SECTION - Ref: image_944e85.png */}
      <section className="relative h-[60vh] flex items-center justify-center text-center bg-[#8d867e]">
        <div className="z-10 px-4">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">
            Photography & Cinematic Films
          </h1>
          <p className="text-white italic text-lg md:text-xl">
            Capture Every Moment, Forever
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
          <span className="text-gray-800">Photography & Cinematic Films</span>
        </div>
      </div>

      {/* CONTENT SECTIONS - Ref: image_944e5f.png */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-24">
        
        {/* Section 1: Introduction */}
        <section className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif mb-6 text-gray-800">Preserving Your Most Cherished Moments</h2>
          <p className="text-gray-600 leading-relaxed">
            A wedding is a once-in-a-lifetime celebration, and at <strong>PS Decor</strong>, we specialize in 
            preserving those memories with perfection. Our team of professional photographers and 
            cinematographers ensures that every emotional glance, joyful dance, and grand ritual is captured 
            with a blend of artistic storytelling and modern technology.
          </p>
        </section>

        {/* Section 2: Photography & Film Options */}
        <section className="grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-[#e6d3c6]">
            <FaCamera className="text-pink-600 mb-6" size={30} />
            <h3 className="text-2xl font-serif mb-4">Tailored Photography</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              We offer a wide range of styles including <strong>candid wedding photography, traditional photography, 
              documentary-style shoots, and luxury portrait sessions</strong>. Whether it&apos;s 
              full-day coverage or intimate pre-wedding shoots, our packages are customized to suit your style.
            </p>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-sm border border-[#e6d3c6]">
            <FaVideo className="text-pink-600 mb-6" size={30} />
            <h3 className="text-2xl font-serif mb-4">Cinematic Wedding Films</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We turn your celebration into a movie-like experience using <strong>4K cameras, drones, gimbals, 
              and advanced editing tools</strong>. Each film is styled with music, transitions, 
              and storytelling techniques that reflect the unique emotions of your big day.
            </p>
          </div>
        </section>

        {/* Section 3: Pre-Wedding & Creative Concepts */}
        <section className="bg-white rounded-3xl p-10 md:p-16 shadow-lg border-t-4 border-pink-600">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="md:w-2/3">
              <h3 className="text-3xl font-serif mb-6 flex items-center gap-3">
                <FaImage className="text-pink-600" /> Pre-Wedding & Creative Concepts
              </h3>
              <p className="text-gray-600 mb-6">
                Tell your love story before the wedding with concept-based shoots in stunning locations. 
                From <strong>romantic sunset beach shoots to royal fort backdrops</strong>, we provide 
                save-the-date videos, love story films, and candid couple portraits.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="bg-[#FFF1E0] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Vintage</span>
                <span className="bg-[#FFF1E0] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Contemporary</span>
                <span className="bg-[#FFF1E0] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Traditional</span>
              </div>
            </div>
            <div className="md:w-1/3 text-center border-l border-[#e6d3c6] pl-10 hidden md:block">
               <FaHeart className="mx-auto text-pink-200 mb-4" size={80} />
               <h4 className="font-serif text-xl italic text-gray-800">Why PS Decor?</h4>
               <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest leading-tight">Expertise, Artistic Vision, & High-End Equipment</p>
            </div>
          </div>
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