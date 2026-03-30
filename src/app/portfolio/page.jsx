"use client";
import React from 'react';
import PortfolioSection from "@/components/PortfolioSection"; // Aapka existing portfolio code
import Footer from "@/components/Footer";           // Aapka footer component

export default function PortfolioPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#fff1e0]">
        
      <div className="flex-grow">
        <PortfolioSection />
      </div>

    </main>
  );
}