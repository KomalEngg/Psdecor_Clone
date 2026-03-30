"use client";
import React from 'react';
import VenueSection from "@/components/VenueSection";

export default function VenuesPage() {
  return (
    <main className="min-h-screen bg-[#fff1e0] pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        {/* <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4 tracking-tight">
            Premium Wedding Venues
          </h1>
          <p className="text-gray-600 text-lg max-w-3xl leading-relaxed">
            Discover the perfect backdrop for your special day. From luxurious resorts to elegant banquet halls, we bring you the finest venues.
          </p>
        </div> */}

        {/* Main Content (Filters + Grid + Pagination) */}
        <VenueSection />
        
      </div>
    </main>
  );
}