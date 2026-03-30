"use client";
import React from 'react';
import Excellence from "@/components/Excellence";
import AwardsPage from '@/components/AwardsPage';

export default function ExcellencePage() {
  return (
    <main className="min-h-screen pt-24 bg-[#fff1e0]"> 
      {/* pt-24 ensures content starts below the Navbar */}
      
      <div className="py-10">
        <Excellence />
        <AwardsPage/>
      </div>
      
     
    </main>
  );
}