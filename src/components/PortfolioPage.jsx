"use client";
import React from 'react';
import PortfolioSection from "@/components/PortfolioSection"; // Aapka existing portfolio code
import Footer from "@/components/Footer";           // Aapka footer component

export default function PortfolioPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#fff1e0]">
      {/* 1. Portfolio Section (Click karne par sabse upar yahi dikhega) */}
      <div className="flex-grow">
        <PortfolioSection />
      </div>

      {/* 2. Footer Section (Portfolio khatam hote hi niche dikhega) */}
      <Footer />
    </main>
  );
}