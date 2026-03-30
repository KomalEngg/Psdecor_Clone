"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-[#e7cfc0] px-6 py-4 relative">
      <div className="flex gap-8 items-center">

        {/* Services Button */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            onMouseEnter={() => setOpen(true)}
            className="font-medium"
          >
            Services ▾
          </button>

          {/* Dropdown */}
          {open && (
            <div
              onMouseLeave={() => setOpen(false)}
              className="absolute top-10 left-0 w-80 bg-white shadow-xl rounded-lg z-50"
            >
              {[
                "Wedding & Event Decorations",
                "Luxury Wedding Décor & Styling",
                "Destination Weddings",
                "Wedding Venue Booking",
                "Wedding Planning & Management",
                "Invitations & Wedding Stationery",
                "Hospitality & Guest Services",
                "Entertainment & Artist Management",
                "Catering & Food Experiences",
                "Photography & Cinematic Films",
                "Special Effects & Unique Experiences",
              ].map((item, i) => (
                <Link
                  key={i}
                  href="/services"
                  className="block px-5 py-3 border-b hover:bg-gray-100"
                >
                  {item}
                </Link>
              ))}
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}