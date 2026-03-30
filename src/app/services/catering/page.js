"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  FaChevronRight, 
  FaUtensils, 
  FaLeaf, 
  FaShieldAlt, 
  FaAward, 
  FaGlassMartiniAlt, 
  FaConciergeBell 
} from "react-icons/fa";

export default function CateringService() {
  const otherServices = [
    { name: "Wedding & Event Decorations", href: "/wedding-decor" },
    { name: "Luxury Wedding Décor & Styling", href: "/services/luxury-wedding" },
    { name: "Destination Weddings", href: "/services/destination-weddings" },
    { name: "Wedding Venue Booking", href: "/services/wedding-venue" },
    { name: "Wedding Planning & Management", href: "/services/wedding-planning" },
    { name: "Invitations & Wedding Stationery", href: "/services/invitations" },
    { name: "Hospitality & Guest Services", href: "/services/hospitality" },
    { name: "Entertainment & Artist Management", href: "/services/entertainment" },
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F0]">
      {/* 1. HERO SECTION WITH BACKGROUND IMAGE */}
      <section className="relative h-[65vh] flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/catering-hero.jpg" // Place your high-res catering image in /public
            alt="PS Decor Luxury Catering"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4 drop-shadow-lg">
            Catering & Food Experiences
          </h1>
          <div className="w-20 h-1 bg-pink-600 mx-auto mb-4"></div>
          <p className="text-white italic text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">
            "A world-class culinary journey designed to delight every palate."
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
          <span className="text-gray-800">Catering & Food Experiences</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        
        {/* 2. INTRODUCTION SECTION WITH SIDE IMAGE */}
        <section className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-800 leading-tight">
              Exceptional Taste, <br />Exquisite Presentation
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              At <strong>PS Decor</strong>, we believe a perfect wedding is incomplete without a world-class catering experience. 
              We curate diverse options—from <strong>traditional Indian feasts to international gourmet menus</strong>—ensuring every dish is a masterpiece of flavor and hygiene.
            </p>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                  <FaConciergeBell className="text-pink-600" /> Premium Service
               </div>
               <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                  <FaUtensils className="text-pink-600" /> Global Cuisines
               </div>
            </div>
          </div>
          <div className="relative h-[450px] rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
            <Image 
              src="/food-presentation.jpg" // Place your food display image in /public
              alt="Gourmet Food Presentation"
              fill
              className="object-cover"
            />
          </div>
        </section>

        {/* 3. MULTI-CUISINE & INNOVATION GRID */}
        <section className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-[#e6d3c6] hover:shadow-md transition">
            <FaUtensils className="text-pink-600 mb-6" size={32} />
            <h3 className="text-2xl font-serif mb-4 text-gray-800">Multi-Cuisine Expertise</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We offer menus that combine flavors from around the world. 
              Options include <strong>North Indian, South Indian, Mughlai, Rajasthani, and Bengali delicacies</strong>. 
              For international tastes, we provide <strong>Italian, Continental, Thai, Chinese, and Mediterranean</strong>.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-sm border border-[#e6d3c6] hover:shadow-md transition">
            <FaGlassMartiniAlt className="text-pink-600 mb-6" size={32} />
            <h3 className="text-2xl font-serif mb-4 text-gray-800">Innovative Experiences</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Experience <strong>live cooking counters, interactive food stations, and signature cocktails</strong>. 
              We also design theme-based setups such as rustic village-style dining or royal banquet layouts.
            </p>
          </div>
        </section>

        {/* 4. EXPERIENCE GALLERY (3-COL IMAGES) */}
        <section className="mb-24">
          <h3 className="text-center font-serif text-2xl mb-10 text-gray-800">The Visual Feast</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-72 rounded-xl overflow-hidden group">
              <Image src="/live-counter.jpg" alt="Live Counter" fill className="object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition"></div>
            </div>
            <div className="relative h-72 rounded-xl overflow-hidden group">
              <Image src="/dessert-bar.jpg" alt="Dessert Bar" fill className="object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition"></div>
            </div>
            <div className="relative h-72 rounded-xl overflow-hidden group">
              <Image src="/cocktail-station.jpg" alt="Cocktail Station" fill className="object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition"></div>
            </div>
          </div>
        </section>

        {/* 5. QUALITY & HYGIENE SECTION */}
        <section className="bg-white rounded-[40px] p-8 md:p-16 shadow-xl border-t-8 border-pink-600 mb-16">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2 space-y-6">
              <h3 className="text-3xl font-serif flex items-center gap-3 text-gray-800">
                <FaShieldAlt className="text-pink-600" /> Pure & Safe Standards
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Quality is our priority. Our catering team follows strict hygiene protocols and uses fresh, high-grade ingredients to ensure every dish meets our royal standards.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {['Vegan', 'Jain Friendly', 'Gluten-Free', 'Low Sugar'].map((tag) => (
                  <div key={tag} className="bg-[#FFF1E0] text-[10px] font-bold px-4 py-2 rounded-full uppercase text-center text-gray-700 border border-pink-100">
                    {tag}
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 relative h-[300px] w-full rounded-2xl overflow-hidden">
               <Image src="/hygiene-kitchen.jpg" alt="Hygiene Standards" fill className="object-cover" />
            </div>
          </div>
        </section>
      </div>

      {/* 6. OTHER SERVICES FOOTER */}
      <section className="bg-[#edd6c8] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h4 className="text-center font-serif text-3xl mb-12 text-gray-800 italic">Complete Your Wedding Experience</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {otherServices.map((service) => (
              <Link key={service.name} href={service.href} 
                className="bg-white p-6 text-center rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-pink-600 hover:text-white transition-all shadow-md border border-black/5 flex items-center justify-center min-h-[80px]">
                {service.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}