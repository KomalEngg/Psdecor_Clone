"use client";
import React from 'react';
import Link from 'next/link';
import { FaChevronRight } from "react-icons/fa";

export default function InvitationsStationeryPage() {
  const otherServices = [
    { name: "Wedding & Event Decorations", link: "/services/decorations" },
    { name: "Luxury Wedding Décor & Styling", link: "/services/luxury-wedding" },
    { name: "Destination Weddings", link: "/services/destination-weddings" },
    { name: "Wedding Venue Booking", link: "/services/wedding-venue" },
    { name: "Wedding Planning & Management", link: "/services/wedding-planning" },
    { name: "Hospitality & Guest Services", link: "/services/hospitality" },
    { name: "Entertainment & Artist Management", link: "/services/entertainment" },
    { name: "Catering & Food Experiences", link: "/services/catering" },
    { name: "Photography & Cinematic Films", link: "/services/photography" },
    { name: "Special Effects & Unique Experiences", link: "/services/special-effects" },
  ];

  return (
    <main className="min-h-screen bg-#FFF1E0 ">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        {/* Replace with your invitation hero image (image_95ab3f.jpg) */}
        <img 
          src="/invitation.avif" 
          alt="Invitations & Wedding Stationery" 
          className="absolute w-full h-full object-cover brightness-90"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-serif mb-4 drop-shadow-lg">Invitations & Wedding Stationery</h1>
          <p className="text-lg italic font-light tracking-widest uppercase drop-shadow-md">Announce Your Big Day with Elegance</p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <div className="bg-[#FFF1E0] py-3 px-6 md:px-10">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[11px] text-gray-500 uppercase tracking-widest">
          <Link href="/" className="hover:text-pink-600 transition">Home</Link>
          <FaChevronRight size={8} />
          <Link href="/services" className="hover:text-pink-600 transition">Services</Link>
          <FaChevronRight size={8} />
          <span className="text-gray-800">Invitations & Wedding Stationery</span>
        </div>
      </div>

      {/* 2. MAIN CONTENT SECTIONS */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        
        {/* INTRODUCTION */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-800">
            Invitations & Wedding Stationery – PS Decor
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            Your wedding invitation is the first impression of your special day, and at <strong>PS Decor</strong>, we ensure it reflects your style, story, and celebration. Our <strong>Invitations & Wedding Stationery</strong> services are designed to create lasting impressions with designs that combine creativity, tradition, and modern aesthetics. From <strong>luxury wedding cards, laser-cut invitations, scroll invites, themed card sets, and eco-friendly wedding stationery</strong> to <strong>digital e-invites and animated wedding videos</strong>, we craft announcements that set the perfect tone for your event.
          </p>
        </div>

        {/* WIDE RANGE OF DESIGNS (Peach Box) */}
        <div className="bg-[#FFE4D5]/30 p-8 md:p-12 rounded-2xl space-y-4">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Wide Range of Wedding Invitation Designs</h2>
          <p className="text-gray-700 leading-relaxed">
            Every couple deserves an invitation that matches their personality and theme. That's why we offer a diverse collection of wedding stationery—from <strong>classic royal invitations with gold foiling, floral patterns, and embossed textures</strong> to <strong>contemporary minimalist designs with modern typography and pastel shades</strong>. For couples hosting destination weddings, we design <strong>travel-themed invitations</strong>, while for cultural weddings, we incorporate <strong>regional motifs, traditional scripts, and heritage-inspired art</strong>.
          </p>
        </div>

        {/* PERSONALIZED PACKAGES */}
        <div className="space-y-6">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Personalized Wedding Stationery Packages</h2>
          <p className="text-gray-700 leading-relaxed">
            At PS Decor, we go beyond invitations and create complete wedding stationery sets that include <strong>save-the-date cards, RSVP cards, itinerary booklets, thank-you notes, table menus, place cards, envelope seals, and gift tags</strong>. Each piece is designed to align with your wedding theme, making your celebration look cohesive and stylish. We also provide <strong>digital stationery solutions with WhatsApp invites, animated stories, and custom-designed PDFs</strong> for easy sharing with your guests.
          </p>
        </div>

        {/* LUXURY PRINTING (Peach Box) */}
        <div className="bg-[#FFE4D5]/30 p-8 md:p-12 rounded-2xl space-y-4">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Luxury Printing & Premium Finishes</h2>
          <p className="text-gray-700 leading-relaxed">
            Quality matters, and we ensure that every invitation and stationery piece is crafted with premium materials and printing techniques. Our luxury finishes include <strong>foil stamping, UV printing, embossing, letterpress, velvet textures, acrylic cards, and crystal embellishments</strong>. We also offer <strong>eco-conscious printing options</strong> for couples who prefer sustainable weddings.
          </p>
        </div>

        {/* WHY CHOOSE US */}
        <div className="space-y-6">
          <h2 className="text-2xl font-serif text-slate-800 uppercase tracking-widest">Why Choose PS Decor for Wedding Invitations & Stationery</h2>
          <p className="text-gray-700 leading-relaxed">
            At PS Decor, we don't just design invitations—we tell your story through art and design. With a team of <strong>creative designers, calligraphy experts, and digital artists</strong>, we bring innovation and attention to detail to every piece. We offer <strong>customized concepts, quick turnaround times, nationwide delivery, and digital-ready formats</strong>, making it easier for couples to share their joy with loved ones.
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