"use client";
import React from 'react';
import { useParams, useRouter, Link } from 'next/navigation'; // Link import kiya
import { ALL_VENUES } from '@/data/venues';
import { MapPin, Users, BedDouble, ArrowLeft, Phone, Mail, Instagram } from 'lucide-react';

export default function VenueDetails() {
  const { id } = useParams();
  const router = useRouter();

  const venue = ALL_VENUES.find(v => v.id === parseInt(id));

  if (!venue) {
    return <div className="p-20 text-center font-bold text-2xl">Venue not found!</div>;
  }

  return (
    <div className="min-h-screen bg-[#FFFBF9] font-sans">
      
      {/* --- Functional Small Navbar (Breadcrumbs) --- */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center text-[13px] text-gray-500 gap-2">
        <button onClick={() => router.push('/')} className="hover:text-pink-600 transition-colors">Home</button>
        <span>&gt;</span>
        <button onClick={() => router.push('/venues')} className="hover:text-pink-600 transition-colors">Wedding Venues</button>
        <span>&gt;</span>
        <span className="text-black font-semibold truncate">{venue.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
        
        {/* Left Section (Content) */}
        <div className="lg:col-span-2">
          
          {/* Main Hero Image with Floating Info Box */}
          <div className="relative rounded-[2rem] overflow-hidden aspect-[16/9] mb-8 shadow-sm">
            <img src={venue.img} alt={venue.name} className="w-full h-full object-cover" />
            
            {/* Floating Title Card (From Image 1) */}
            <div className="absolute bottom-6 left-6 right-6 md:right-auto bg-[#FDE2D3] p-6 rounded-2xl shadow-xl border border-white/50 max-w-lg">
              <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">{venue.name}</h1>
              <div className="space-y-1">
                <p className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                  <MapPin size={16} /> {venue.location}
                </p>
                <p className="flex items-center gap-2 font-bold text-sm text-gray-800">
                  <Phone size={16} /> Contact
                </p>
                <p className="flex items-center gap-2 text-gray-600 text-sm font-semibold">
                  <Users size={16} /> {venue.capacity} guests
                </p>
              </div>
            </div>
          </div>

          {/* Gallery Section */}
          <h2 className="text-2xl font-bold mb-4">Gallery</h2>
          <div className="grid grid-cols-3 gap-4 mb-10">
             <div className="rounded-2xl overflow-hidden h-32 md:h-44 bg-gray-200 border-2 border-white shadow-sm">
                <img src={venue.img} className="w-full h-full object-cover" />
             </div>
             {/* Map more images here if available */}
          </div>

          {/* About Section */}
          <section className="mb-10 bg-white p-6 rounded-3xl border border-orange-50">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">About</h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {venue.description || "Nestled along the serene banks, this venue offers a blend of nature and luxury..."}
            </p>
          </section>

          {/* Guest Capacity Packages (From Image 3) */}
          <h2 className="text-2xl font-bold mb-6">Guest Capacity Packages</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 text-center">
            {["100-150", "150-250", "250-350", "450"].map((range) => (
              <div key={range} className="bg-[#FDE2D3] p-6 rounded-[2rem] border border-orange-100 flex flex-col items-center justify-center">
                <Users className="text-pink-500 mb-2" size={24} />
                <p className="font-bold text-gray-800">{range} Guests</p>
                <p className="text-[10px] text-gray-500 mb-4">Perfect for celebrations</p>
                <button className="w-full bg-[#E91E63] text-white py-2 rounded-full text-xs font-bold hover:bg-pink-600">Contact Us</button>
              </div>
            ))}
          </div>

          {/* Facilities (Green Dots) */}
          <h2 className="text-2xl font-bold mb-6">Facilities & Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 mb-12">
            {['Parking Available', 'AC Banquet Hall', 'Outdoor Lawn', 'Guest Rooms', 'Catering Services', 'DJ Available', 'Decoration Services', 'Power Backup'].map(f => (
              <div key={f} className="flex items-center gap-3 text-sm font-bold text-gray-700">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" /> {f}
              </div>
            ))}
          </div>
        </div>

        {/* Right Section (Sticky Form) */}
        <div className="lg:col-span-1">
          <div className="sticky top-8 bg-white shadow-2xl rounded-[3rem] p-8 border border-orange-50">
            <h3 className="text-xl font-bold mb-6">Hi, <span className="text-[#E91E63]">Book Your Venue</span></h3>
            
            <form className="space-y-4">
              <input type="text" placeholder="Full name" className="w-full p-4 rounded-xl bg-gray-50 border border-gray-100 outline-pink-400" />
              <div className="flex gap-2">
                <input type="text" placeholder="+91" className="w-20 p-4 rounded-xl bg-gray-50 border border-gray-100" />
                <input type="email" placeholder="Email address" className="flex-1 p-4 rounded-xl bg-gray-50 border border-gray-100" />
              </div>
              <div className="flex gap-2">
                <input type="date" className="flex-1 p-4 rounded-xl bg-gray-50 border border-gray-100 text-gray-400" />
                <input type="number" placeholder="No of guests" className="flex-1 p-4 rounded-xl bg-gray-50 border border-gray-100" />
              </div>
              <input type="number" placeholder="No of rooms" className="w-full p-4 rounded-xl bg-gray-50 border border-gray-100" />
              
              {/* Function Type */}
              <div className="pt-2">
                <p className="text-sm font-bold text-gray-700 mb-2">Function Type</p>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm font-medium"><input type="radio" name="type" className="accent-pink-600" /> Pre-Wedding</label>
                  <label className="flex items-center gap-2 text-sm font-medium"><input type="radio" name="type" className="accent-pink-600" /> Wedding</label>
                </div>
              </div>

              {/* Function Time */}
              <div className="pb-4">
                <p className="text-sm font-bold text-gray-700 mb-2">Function Time</p>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm font-medium"><input type="radio" name="time" className="accent-pink-600" /> Evening</label>
                  <label className="flex items-center gap-2 text-sm font-medium"><input type="radio" name="time" className="accent-pink-600" /> Day</label>
                </div>
              </div>

              <button className="w-full bg-[#E91E63] text-white py-5 rounded-2xl font-black text-lg shadow-lg shadow-pink-200 hover:scale-[1.02] transition-transform">
                Check Availability & Prices
              </button>
              <p className="text-[11px] text-center text-gray-400 font-medium leading-tight">Complete information ensures you get accurate and timely vendor responses</p>
            </form>
          </div>
        </div>
      </div>

      {/* Final Contact Footer Section (As per Image 4) */}
      <div className="max-w-7xl mx-auto px-4 mb-20">
        <div className="bg-[#FDE2D3] p-10 md:p-14 rounded-[3rem] relative overflow-hidden">
            <div className="relative z-10">
                <h2 className="text-3xl font-black mb-8 text-gray-900 italic">Contact Us Now!!</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-5">
                        <div className="flex items-center gap-4">
                            <div className="bg-white p-3 rounded-full shadow-sm text-blue-600"><Phone size={20}/></div>
                            <span className="font-bold text-lg">+91 7599208222</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="bg-white p-3 rounded-full shadow-sm text-blue-600"><Mail size={20}/></div>
                            <span className="font-bold text-lg">pradeepshukladecor@gmail.com</span>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="bg-white p-3 rounded-full shadow-sm text-blue-600 shrink-0"><MapPin size={20}/></div>
                        <span className="font-bold text-lg leading-snug">Office No. - 2/344, Avas Vikas, Moradabad, Uttar Pradesh, Pincode- 244001</span>
                    </div>
                </div>
            </div>
            {/* Soft decorative shape */}
            <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-white/20 rounded-full blur-3xl" />
        </div>
      </div>

    </div>
  );
}