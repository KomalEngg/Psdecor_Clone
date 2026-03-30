"use client";

import React from "react";

export default function PortfolioSection() {
  // Ordered specifically for the Zig-Zag pattern (Small-Big, then Big-Small)
  const items = [
    { img: "/port_1.jpg", span: "small" }, // Row 1: Small (1/3)
    { img: "/port_2.jpg", span: "big" },   // Row 1: Big (2/3)
    { img: "/port_3.jpg", span: "big" },   // Row 2: Big (2/3)
    { img: "/port_4.jpg", span: "small" }, // Row 2: Small (1/3)
    { img: "/port_5.jpg", span: "small" }, // Row 3: Small
    { img: "/port_6.jpg", span: "big" },   // Row 3: Big
    { img: "/port_7.webp", span: "big" },  // Row 4: Big
    { img: "/port_8.jpg", span: "small" }, // Row 4: Small
    { img: "/port_9.jpg", span: "small" }, 
    { img: "/port_10.jpg", span: "big" },
    { img: "/port_11.webp", span: "big" },
    { img: "/port_12.webp", span: "small" },
  ];

  return (
    <section className="bg-[#fff1e0] py-16 px-4 md:px-12">
      {/* HEADER */}
      <h2 className="text-4xl md:text-6xl font-serif tracking-[0.3em] mb-10 text-gray-800 text-center md:text-left">
        PORTFOLIO
      </h2>

      {/* PORTFOLIO GRID */}
      {/* Mobile: grid-cols-3 (Total width is 3 units)
          Desktop: md:grid-cols-6 (Total width is 6 units)
      */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-24">
        {items.map((item, i) => (
          <div
            key={i}
            className={`
              relative overflow-hidden rounded-xl group cursor-pointer
              /* Small = 1 unit, Big = 2 units */
              ${item.span === "big" ? "col-span-2" : "col-span-1"}
            `}
          >
            <img
              src={item.img}
              alt={`PS Decor Portfolio ${i + 1}`}
              className="w-full h-[180px] md:h-[280px] object-cover transition duration-700 group-hover:scale-110"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
               <span className="text-white text-xs tracking-widest uppercase font-light border border-white px-4 py-2">
                 View Detail
               </span>
            </div>
          </div>
        ))}
      </div>

      {/* --- AURA MAGAZINE SECTION --- */}
      <div className="max-w-5xl mx-auto text-center border-t border-pink-200 pt-16 pb-10">
        <h3 className="text-3xl md:text-4xl font-serif text-gray-800 mb-6">
          Aura – The Signature Magazine of PS Decor
        </h3>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-10 max-w-4xl mx-auto italic">
          Aura is the storytelling heart of PS Decor, a refined showcase of artistry, luxury, and unforgettable celebrations. 
          Each edition captures the spirit behind our most spectacular weddings and events, revealing the creative vision, 
          intricate craftsmanship, and design philosophy that transform venues into extraordinary experiences.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {/* View in Browser */}
          <a 
            href="/psdecor-magazine.pdf" 
            target="_blank" 
            className="bg-[#e91e63] text-white px-10 py-4 rounded-md font-bold uppercase text-xs tracking-widest hover:bg-black transition shadow-lg text-center"
          >
            View Magazine
          </a>
          
          {/* Direct Download */}
          <a 
            href="/psdecor-magazine.pdf" 
            download="PS-Decor-Aura-Magazine.pdf"
            className="bg-white border border-[#e91e63] text-[#e91e63] px-10 py-4 rounded-md font-bold uppercase text-xs tracking-widest hover:bg-pink-50 transition shadow-md text-center"
          >
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}