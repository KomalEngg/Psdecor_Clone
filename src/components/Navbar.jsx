"use client";
import { useState } from "react";
import Link from "next/link";
import { 
  FaInstagram, 
  FaFacebookF, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaHome, 
  FaBars, 
  FaTimes, 
  FaChevronDown 
} from "react-icons/fa";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const services = [
    { name: "Wedding & Event Decorations", href: "/wedding-decor" },
    { name: "Luxury Wedding Décor & Styling", href: "/services/luxury-wedding" },
    { name: "Destination Weddings", href: "/services/destination-weddings" },
    { name: "Wedding Venue Booking", href: "/services/wedding_venue" },
    { name: "Wedding Planning & Management", href: "/services/wedding-planning" },
    { name: "Invitations & Wedding Stationery", href: "/services/invitations" },
    { name: "Hospitality & Guest Services", href: "/services/hospitality" },
    { name: "Entertainment & Artist Management", href: "/services/entertainment" },
    { name: "Catering & Food Experiences", href: "/services/catering" },
    { name: "Photography & Cinematic Films", href: "/services/photography" },
    { name: "Special Effects & Unique Experiences", href: "/services/special-effects" },
  ];

  return (
    <div className="w-full font-sans sticky top-0 z-[100] shadow-sm">
      {/* 1. TOP BAR (Contact & Social) */}
      <div className="bg-[#fff1e0] text-[#2D2926] py-2 px-4 md:px-12 flex justify-between items-center border-b border-black/5">
        <div className="flex gap-4 md:gap-8 items-center text-[11px] md:text-[13px] font-medium">
          <a href="tel:+917599208222" className="flex items-center gap-2 hover:text-pink-600 transition">
            <FaPhoneAlt size={12} /> +91 7599208222
          </a>
          <a href="mailto:pradeepshukladecora@gmail.com" className="hidden sm:flex items-center gap-2 hover:text-pink-600 transition">
            <FaEnvelope size={12} /> pradeepshukladecora@gmail.com
          </a>
        </div>
        <div className="flex gap-4 items-center">
          <a href="#" className="hover:text-[#1877F2] transition-colors"><FaFacebookF size={14} /></a>
          <a href="#" className="hover:text-[#E4405F] transition-colors"><FaInstagram size={16} /></a>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION */}
      <nav className="bg-[#fff1e0] px-4 md:px-12 py-5 flex items-center justify-between">
        {/* LOGO SECTION */}
        <Link href="/" className="flex items-center">
          <span className="text-2xl md:text-3xl font-serif font-bold text-[#e91e63] tracking-tighter">
            PS DECOR
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex items-center gap-5 xl:gap-8 text-[12px] uppercase tracking-widest font-bold text-slate-700">
          <li>
            <Link href="/" className="text-[#e91e63] hover:scale-110 transition-transform">
              <FaHome size={20} />
            </Link>
          </li>
          <li><Link href="/portfolio" className="hover:text-[#e91e63] transition">Portfolio</Link></li>
          
          {/* Services Dropdown */}
          <li className="relative group" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <button className="flex items-center gap-1 hover:text-[#e91e63] transition uppercase pb-1 border-b-2 border-transparent group-hover:border-[#e91e63]">
              Services <FaChevronDown size={10} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full w-[260px] bg-white shadow-xl py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {services.map((s) => (
                  <Link key={s.name} href={s.href} className="block px-6 py-2 text-[11px] text-gray-600 hover:bg-pink-50 hover:text-[#e91e63] transition">
                    {s.name}
                  </Link>
                ))}
              </div>
            )}
          </li>

          <li><Link href="/venues" className="hover:text-[#e91e63] transition">Venues</Link></li>
          <li><Link href="/about" className="hover:text-[#e91e63] transition">About</Link></li>
          <li><Link href="/team" className="hover:text-[#e91e63] transition">Team</Link></li>
          <li><Link href="/why-choose-us" className="hover:text-[#e91e63] transition whitespace-nowrap">Why Choose</Link></li>
          <li><Link href="/excellence" className="hover:text-[#e91e63] transition">Awards</Link></li>
          <li><Link href="/testimonials" className="hover:text-[#e91e63] transition">Testimonials</Link></li>
          <li><Link href="/blog" className="hover:text-[#e91e63] transition">Blog</Link></li>
        </ul>

        {/* CONTACT BUTTON (Desktop) */}
        <div className="hidden lg:block">
          <Link href="/contact" className="bg-[#e91e63] text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-black transition-all shadow-lg transform hover:-translate-y-1">
            <FaPhoneAlt size={12} className="rotate-90" />
            <span className="text-[12px] font-bold uppercase tracking-widest">Contact Us</span>
          </Link>
        </div>

        {/* MOBILE TOGGLE */}
        <button className="lg:hidden text-[#2D2926]" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      {mobileOpen && (
        <div className="lg:hidden bg-white fixed inset-0 z-[150] p-6 flex flex-col animate-in slide-in-from-right duration-300">
          <div className="flex justify-between items-center mb-10">
            <span className="text-2xl font-serif font-bold text-[#e91e63]">PS DECOR</span>
            <button onClick={() => setMobileOpen(false)}><FaTimes size={30} /></button>
          </div>
          
          <ul className="flex flex-col gap-6 text-lg font-bold uppercase tracking-wider text-gray-800 overflow-y-auto">
            <li><Link href="/" onClick={() => setMobileOpen(false)}>Home</Link></li>
            <li><Link href="/portfolio" onClick={() => setMobileOpen(false)}>Portfolio</Link></li>
            <li><Link href="/services" onClick={() => setMobileOpen(false)}>Services</Link></li>
            <li><Link href="/venues" onClick={() => setMobileOpen(false)}>Venues</Link></li>
            <li><Link href="/about" onClick={() => setMobileOpen(false)}>About</Link></li>
            <li><Link href="/team" onClick={() => setMobileOpen(false)}>Team</Link></li>
            <li><Link href="/why-choose-us" onClick={() => setMobileOpen(false)}>Why Choose</Link></li>
            <li><Link href="/excellence" onClick={() => setMobileOpen(false)}>Awards</Link></li>
            <li><Link href="/testimonials" onClick={() => setMobileOpen(false)}>Testimonials</Link></li>
            <li><Link href="/blog" onClick={() => setMobileOpen(false)}>Blog</Link></li>
            <li className="mt-4">
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="bg-[#e91e63] text-white text-center block py-4 rounded-xl shadow-md">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}