"use client";
import React from 'react';

export default function TeamPage() {
  // Team ka data yahan define karein
  const team = [
    {
      id: 1,
      name: "Pradeep Shukla",
      img: "/excellence_1.jpg", // Apni sahi image ka path yahan dalein
      desc: "Founder & Visionary behind PS Decor, bringing over 15 years of experience in luxury weddings."
    },
    {
      id: 2,
      name: "Sonam Shukla",
      img: "/excellence_2.jpg",
      desc: "Lead Designer specializing in floral arrangements and themed wedding styling."
    },
    {
      id: 3,
      name: "Team Member 3",
      img: "/excellence_3.jpg",
      desc: "Operations Head ensuring every event is executed with perfection and on time."
    }
  ];

  return (
    <main className="min-h-screen pt-24 bg-[#fff1e0]"> 
      {/* pt-24 ensure karega ki content Navbar ke niche se start ho */}
      
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-12 text-slate-900">
            Our Team
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {team.map((member) => (
              <div
                key={member.id}
                className="group bg-[#fafafa] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-8">
                  <h3 className="font-bold text-xl mb-3 text-slate-800">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed italic">
                    {member.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </main>
  );
}