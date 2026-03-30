"use client";
import React from 'react';
import Link from 'next/link';
import { FaChevronRight, FaMusic, FaUsers, FaMagic, FaStar } from "react-icons/fa";

export default function EntertainmentService() {
  const otherServices = [
    { name: "Wedding & Event Decorations", href: "/wedding-decor" },
    { name: "Luxury Wedding Décor & Styling", href: "/services/luxury-wedding" },
    { name: "Destination Weddings", href: "/services/destination-weddings" },
    { name: "Wedding Venue Booking", href: "/services/wedding-venue" },
    { name: "Wedding Planning & Management", href: "/services/wedding-planning" },
    { name: "Invitations & Wedding Stationery", href: "/services/invitations" },
    { name: "Hospitality & Guest Services", href: "/services/hospitality" },
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F0]">
      {/* HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center text-center bg-[#908982]">
        <div className="z-10 px-4">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">
            Entertainment & Artist Management
          </h1>
          <p className="text-white italic text-lg md:text-xl">
            Make Your Wedding an Unforgettable Celebration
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
          <span className="text-gray-800">Entertainment & Artist Management</span>
        </div>
      </div>

      {/* CONTENT SECTIONS */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-24">
        
        {/* Section 1: Intro */}
        <section className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif mb-6 text-gray-800">Transforming Moments into Memories</h2>
          <p className="text-gray-600 leading-relaxed">
            A wedding is not just about rituals—it&apos;s also about joy, music, dance, and unforgettable performances. 
            At <strong>PS Decor</strong>, our <strong>Entertainment & Artist Management services</strong> ensure that 
            your wedding is filled with excitement and energy. From <strong>celebrity performers and live bands to DJs</strong>, 
            we provide a wide range of options to make your big day spectacular.
          </p>
        </section>

        {/* Section 2: Grid Options */}
        <section className="grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-[#e6d3c6]">
            <FaMusic className="text-pink-600 mb-6" size={30} />
            <h3 className="text-2xl font-serif mb-4">Wide Range of Entertainment Options</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Every couple has a different vision. We arrange <strong>Bollywood celebrity appearances, famous singers, and popular DJs</strong>. 
              For cultural weddings, we provide <strong>traditional folk artists, Sufi singers, and Ghazal nights</strong>. 
              We also offer unique acts like <strong>fire shows, aerial acts, and LED dance troupes</strong>.
            </p>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-sm border border-[#e6d3c6]">
            <FaUsers className="text-pink-600 mb-6" size={30} />
            <h3 className="text-2xl font-serif mb-4">Professional Artist Management</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Our team handles everything from <strong>negotiations and contracts to technical setup and rehearsals</strong>. 
              We work directly with artists to handle sound, lighting, and scheduling so you don&apos;t have to stress 
              about the details.
            </p>
          </div>
        </section>

        {/* Section 3: Why Choose */}
        <section className="bg-white rounded-3xl p-10 md:p-16 shadow-lg border-t-4 border-pink-600">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="md:w-2/3">
              <h3 className="text-3xl font-serif mb-6">Why Choose PS Decor for Entertainment?</h3>
              <p className="text-gray-600 mb-6">
                With years of expertise and strong relationships with <strong>leading artists and celebrities</strong>, 
                PS Decor delivers entertainment that elevates your wedding to a world-class celebration. 
                Our coordinators ensure smooth backstage management and timely performances.
              </p>
              <button className="bg-pink-600 text-white px-8 py-3 rounded-full font-bold hover:bg-pink-700 transition">
                Book an Artist
              </button>
            </div>
            <div className="md:w-1/3 grid grid-cols-2 gap-4">
               <div className="bg-[#FFF1E0] p-4 text-center rounded-lg"><FaStar className="mx-auto text-pink-600 mb-2"/><p className="text-xs font-bold uppercase">Celebrities</p></div>
               <div className="bg-[#FFF1E0] p-4 text-center rounded-lg"><FaMusic className="mx-auto text-pink-600 mb-2"/><p className="text-xs font-bold uppercase">Live Bands</p></div>
               <div className="bg-[#FFF1E0] p-4 text-center rounded-lg"><FaMagic className="mx-auto text-pink-600 mb-2"/><p className="text-xs font-bold uppercase">Special Acts</p></div>
               <div className="bg-[#FFF1E0] p-4 text-center rounded-lg"><FaUsers className="mx-auto text-pink-600 mb-2"/><p className="text-xs font-bold uppercase">Artist Mgmt</p></div>
            </div>
          </div>
        </section>
      </div>

      {/* OTHER SERVICES FOOTER */}
      <section className="bg-[#edd6c8] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h4 className="text-center font-serif text-2xl mb-10">Explore Our Other Services</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {otherServices.map((service) => (
              <Link key={service.name} href={service.href} 
                className="bg-white p-4 text-center rounded-lg text-xs font-bold uppercase tracking-tighter hover:bg-pink-600 hover:text-white transition shadow-sm border border-black/5">
                {service.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}