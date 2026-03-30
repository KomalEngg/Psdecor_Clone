"use client";
import React from 'react';
import { Instagram, Facebook, Youtube, Phone, Mail, MapPin, Linkedin, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#ffe4d5] pt-20 pb-10 px-6 font-serif border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* --- Main Footer Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Contact */}
          <div className="space-y-6">
            <h2 className="text-5xl font-serif text-slate-900">PS Decor</h2>
            <p className="text-sm text-gray-600 font-sans leading-relaxed">
              Creating timeless weddings and unforgettable celebrations with sophistication and attention to detail.
            </p>
            <div className="space-y-3 text-sm text-gray-700 font-sans">
              <div className="flex gap-3">
                <MapPin size={18} className="shrink-0 text-gray-400"/>
                <span>Office No. - 2/344, Avas Vikas, Moradabad, Uttar Pradesh, Pincode- 244001</span>
              </div>
              <div className="flex gap-3">
                <Mail size={18} className="shrink-0 text-gray-400"/>
                <span>pradeepshukladecor@gmail.com</span>
              </div>
              <div className="flex gap-3">
                <Phone size={18} className="shrink-0 text-gray-400"/>
                <span>+91 7599208222</span>
              </div>
            </div>
            {/* Social Icons */}
            <div className="flex gap-4 pt-4 text-rose-400">
               {[Phone, Instagram, Facebook, Youtube, Linkedin].map((Icon, i) => (
                 <Icon key={i} size={20} className="cursor-pointer hover:scale-110 transition-transform" />
               ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-serif mb-6 underline underline-offset-8 decoration-1">Quick Links</h3>
            <div className="grid grid-cols-1 gap-2 text-sm text-gray-600 font-sans">
              {[
                'Home', 'Portfolio', 'About', 'Team', 'Why Choose', 'Awards', 
                'Testimonials', 'Blog', 'Venues', 'Careers', 'Privacy Policy', 'Terms of Service'
              ].map(link => (
                <a key={link} href="#" className="hover:text-rose-400 transition-colors">{link}</a>
              ))}
            </div>
          </div>

          {/* Column 3: FAQs */}
          <div>
            <h3 className="text-xl font-serif mb-6 underline underline-offset-8 decoration-1">FAQs</h3>
            <div className="space-y-4 text-sm text-gray-700 font-sans">
              {[
                'Do you offer destination wedding services?',
                'Can we customize the decor?',
                'How far in advance should we book?'
              ].map((faq, i) => (
                <div key={i} className="flex items-start gap-2">
                  <ChevronRight size={16} className="mt-1 shrink-0 text-black"/>
                  <p>{faq}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Map Location */}
          <div>
            <h3 className="text-xl font-serif mb-6 underline underline-offset-8 decoration-1">Our Location</h3>
            <div className="w-full h-48 rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-gray-200">
              {/* Replace with actual Google Maps Embed if needed */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.56!2d78.77!3d28.83!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQ5JzQ4LjAiTiA3OMKwNDYnMTIuMCJF!5e0!3m2!1sen!2sin!4v1620000000000" 
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                loading="lazy"
                title="Office Location"
              ></iframe>
            </div>
          </div>
        </div>

        {/* --- Bottom Credits --- */}
        <div className="border-t border-gray-300 pt-8">
          <p className="text-[10px] text-gray-500 text-center leading-relaxed font-sans max-w-5xl mx-auto italic mb-8">
            Disclaimer: PS Decor acts as a wedding planning and coordination service. Venue details and prices are indicative and may change. Final confirmation depends on venue availability and vendor terms. We provide wedding planning and decor services directly. PS Decor is the brand name of Pradeep Shukla Decor.
          </p>
          <p className="text-xs text-center text-gray-600 font-sans">
            Copyright © 2026 PSDecor.
          </p>
        </div>
      </div>
    </footer>
  );
}