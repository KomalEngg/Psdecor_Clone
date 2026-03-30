"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaSearch, FaMapMarkerAlt, FaLayerGroup, FaChevronDown, FaTimes } from "react-icons/fa";
import { FINAL_VENUES } from "@/data/venues"; 

export default function HeroCarousel() {
  const router = useRouter();
  const images = ["/cr1.jpg", "/cr2.jpg", "/cr3.jpg"];
  const [current, setCurrent] = useState(0);
  const [tab, setTab] = useState("services"); 
  const [open, setOpen] = useState(false); 
  const [selectedItem, setSelectedItem] = useState(""); 
  const [venueSuggestions, setVenueSuggestions] = useState([]);

  const servicesList = [
    { name: "Catering", href: "/services/catering" },
    { name: "Destination Weddings", href: "/services/destination-weddings" },
    { name: "Entertainment & Artist", href: "/services/entertainment" },
    { name: "Hospitality & Guest Management", href: "/services/hospitality-guest" },
    { name: "Invitations & Wedding Stationery", href: "/services/invitations" },
    { name: "Luxury Wedding Decor", href: "/services/luxury-wedding" },
    { name: "Photography", href: "/services/photography" },
    { name: "Special Effects", href: "/services/special-effects" },
    { name: "Wedding & Event Decorations", href: "/services/event-decor" },
    { name: "Wedding Planning & Management", href: "/services/wedding-planning" },
    { name: "Wedding Venue Booking", href: "/services/wedding-venue" },
  ];

  // Background Slider
  useEffect(() => {
    const i = setInterval(() => {
      setCurrent((p) => (p + 1) % images.length);
    }, 4000);
    return () => clearInterval(i);
  }, [images.length]);

  // Venue Suggestions Logic
  useEffect(() => {
    if (tab === "venues" && selectedItem.length > 1) {
      const filtered = FINAL_VENUES.filter(venue => 
        venue.name.toLowerCase().includes(selectedItem.toLowerCase()) ||
        venue.city.toLowerCase().includes(selectedItem.toLowerCase())
      ).slice(0, 6);
      setVenueSuggestions(filtered);
    } else {
      setVenueSuggestions([]);
    }
  }, [selectedItem, tab]);

  // Search Button Click Logic
  const handleSearch = () => {
    if (tab === "services") {
      const target = servicesList.find(item => item.name === selectedItem);
      if (target) router.push(target.href);
    } else {
      const exactMatch = FINAL_VENUES.find(v => v.name.toLowerCase() === selectedItem.toLowerCase());
      if (exactMatch) {
        router.push(`/venues/${exactMatch.id}`);
      } else {
        router.push(`/venues?search=${encodeURIComponent(selectedItem)}`);
      }
    }
  };

  return (
    <div className="relative w-full h-[550px] md:h-[650px] overflow-visible font-sans">
      {/* 1. BACKGROUND SLIDER */}
      {images.map((img, i) => (
        <div key={i} className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`} style={{ backgroundImage: `url(${img})` }}>
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      <div className="relative z-30 h-full flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl md:text-5xl text-white font-serif mb-10 text-center drop-shadow-lg">
          {tab === "services" ? "Find Your Perfect Wedding Experience" : "Discover Dream Venues"}
        </h1>

        <div className="relative w-full max-w-5xl">
          {/* SEARCH BAR */}
          <div className="bg-[#fff8f0] p-2 md:p-3 rounded-2xl md:rounded-full shadow-2xl flex flex-col md:flex-row items-center gap-3">
            
            <div className="flex w-full md:w-auto gap-2">
              <button onClick={() => { setTab("services"); setSelectedItem(""); setOpen(false); }} className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl md:rounded-full text-sm font-bold transition-all ${tab === "services" ? "bg-[#e91e63] text-white" : "bg-white text-gray-600"}`}>
                <FaLayerGroup /> Services
              </button>
              <button onClick={() => { setTab("venues"); setSelectedItem(""); setOpen(false); }} className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl md:rounded-full text-sm font-bold transition-all ${tab === "venues" ? "bg-[#e91e63] text-white" : "bg-white text-gray-600"}`}>
                <FaMapMarkerAlt /> Venues
              </button>
            </div>

            <div className="flex-1 flex items-center px-4 w-full border-t md:border-t-0 md:border-l border-gray-200 py-2 md:py-0 relative">
              <FaSearch className="text-gray-400 mr-3" />
              <input
                readOnly={tab === "services"}
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                onClick={() => tab === "services" && setOpen(!open)}
                placeholder={tab === "services" ? "Select a Service" : "Search resort or city..."}
                className="w-full bg-transparent outline-none text-gray-700 font-medium cursor-pointer"
              />
              {tab === "services" && <FaChevronDown className={`text-gray-400 ml-2 transition-transform ${open ? "rotate-180" : ""}`} />}
            </div>

            <button onClick={handleSearch} className="w-full md:w-auto bg-[#e91e63] text-white px-10 py-3 rounded-xl md:rounded-full font-bold uppercase hover:bg-black transition-all">
              Search
            </button>
          </div>

          {/* 2. SERVICES DROPDOWN - INSTANT NAVIGATION */}
          {tab === "services" && open && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-[#fff8f0] rounded-xl shadow-2xl z-[100] border border-gray-200 overflow-hidden">
              <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 bg-white/50">
                <span className="font-bold text-gray-800 text-sm italic">Select a Service</span>
                <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-pink-600">
                  <FaTimes size={18} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 p-6">
                {servicesList.map((item) => (
                  <div
                    key={item.name}
                    onClick={() => { 
                      setSelectedItem(item.name); 
                      setOpen(false);
                      router.push(item.href); // <-- Yeh line page open karegi
                    }}
                    className="text-gray-700 hover:text-[#e91e63] cursor-pointer font-medium transition-all text-[15px] border-b border-transparent hover:border-[#e91e63]/20 pb-1"
                  >
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. VENUE SUGGESTIONS */}
          {tab === "venues" && venueSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-2xl z-[100] border border-gray-100 overflow-hidden">
              {venueSuggestions.map((venue) => (
                <div 
                  key={venue.id} 
                  onClick={() => { 
                    setSelectedItem(venue.name); 
                    router.push(`/venues/${venue.id}`); // Id page open karega
                  }}
                  className="px-6 py-4 hover:bg-pink-50 cursor-pointer border-b border-gray-50 last:border-0 group flex justify-between items-center"
                >
                  <div>
                    <div className="font-bold text-gray-800 group-hover:text-[#e91e63]">{venue.name}</div>
                    <div className="text-xs text-gray-500">{venue.location}</div>
                  </div>
                  <span className="text-[11px] font-bold text-pink-600">VIEW →</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}