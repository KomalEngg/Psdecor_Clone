"use client";
import { useState } from "react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

export default function AboutSection() {
  const [open, setOpen] = useState(false);

  return (
<section className="bg-[#ead7c9] pt-8 pb-16 px-4 md:px-12">

      <div className="grid md:grid-cols-2 gap-12 items-start">

        {/* LEFT */}
        <div className="flex flex-col h-full max-w-xl">

          {/* ICON */}
          <img src="/about2.png" alt="" className="w-12 mb-4" />

          <h2 className="text-4xl md:text-6xl font-serif mb-6">
            ABOUT US
          </h2>

          {/* TEXT */}
          <div className="space-y-4 text-gray-600">
            <p>
              Our process begins from the very first day we meet our clients.
              We interact with them and their families to understand expectations.
            </p>

            <p>
              We focus on customizing designs that are trendy, unique and memorable.
            </p>

            <p>
              We collaborate with local vendors and incorporate regional treasures.
            </p>
          </div>

          {/* KNOW MORE */}
          <button
            onClick={() => setOpen(!open)}
            className="mt-4 text-[#e27d7d] font-medium text-left"
          >
            {open ? "Show Less ↑" : "Know More ↓"}
          </button>

          {/* EXTRA CONTENT — SAME COLUMN */}
          {open && (
            <div className="mt-4 space-y-4 text-gray-600">
              <h4 className="tracking-widest text-sm">FAVORITE THINGS</h4>

              <p>
                We understand your eagerness to transform special occasions into memories.
              </p>

              <p>
                Our team ensures your day carries a distinct identity and feel.
              </p>
            </div>
          )}

          {/* SOCIAL ICONS (BOTTOM) */}
          <div className="flex gap-4 mt-8">
            <div className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-pink-600 hover:text-white transition cursor-pointer">
              <FaInstagram />
            </div>

            <div className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-pink-600 hover:text-white transition cursor-pointer">
              <FaFacebookF />
            </div>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full h-[420px] md:h-[560px]">
          <img
            src="/about_1.webp"
            alt=""
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>

      </div>
    </section>
  );
}