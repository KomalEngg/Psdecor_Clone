"use client";
import React, { useState, useMemo, Suspense } from 'react';
import { Star, MapPin, Building2, Search, Home, Globe, RotateCcw, ChevronLeft, ChevronRight, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { FINAL_VENUES } from '@/data/venues';

const ITEMS_PER_PAGE = 12;

function VenueContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // --- View State added ---
  const [viewType, setViewType] = useState('grid'); 
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || "");
  const [selectedState, setSelectedState] = useState(searchParams.get('state') || "");
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || "");
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || "");
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const updateUrl = (updates) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    if (updates.state !== undefined) params.delete('city');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const statesList = ["Uttarakhand", "Uttar Pradesh"];
  const citiesList = ["Chandausi", "Chhoi", "Dhela", "Dhikuli", "Gajraula", "Jim Corbett", "Moradabad", "Mussoorie", "Ramnagar", "Rishikesh", "Sitabani"];
  const typesList = ["5 Star Eco-Resort", "5 Star Hotel", "5 Star Resort", "Banquet & Resort", "Beach Resort", "Boutique Resort", "Contemporary Resort", "Eco-Resort", "Heritage Haveli", "Heritage Hotel", "Heritage Resort", "Hill Resort", "Hotel", "Luxury Banquet", "Luxury Hotel", "Luxury Resort", "Resort", "Resort & Spa"];

  const filteredVenues = useMemo(() => {
    return FINAL_VENUES.filter(venue => {
      const loc = (venue.location || "").toLowerCase();
      const cityData = (venue.city || "").toLowerCase().trim();
      const typeData = (venue.type || "").toLowerCase().trim();
      const matchesSearch = searchTerm ? venue.name.toLowerCase().includes(searchTerm.toLowerCase().trim()) : true;
      
      let matchesState = true;
      if (selectedState) {
        const s = selectedState.toLowerCase();
        if (s === "uttar pradesh") matchesState = loc.includes("uttar pradesh") || loc.includes(", up");
        else if (s === "uttarakhand") matchesState = loc.includes("uttarakhand") || loc.includes(", uk");
        else matchesState = loc.includes(s);
      }
      const matchesCity = selectedCity ? cityData === selectedCity.toLowerCase().trim() : true;
      const matchesType = selectedType ? typeData === selectedType.toLowerCase().trim() : true;

      return matchesSearch && matchesState && matchesCity && matchesType;
    });
  }, [searchTerm, selectedState, selectedCity, selectedType]);

  const totalPages = Math.ceil(filteredVenues.length / ITEMS_PER_PAGE);
  const paginatedVenues = filteredVenues.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
      
      {/* Header with Title and Toggle Buttons */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900">Premium Wedding Venues</h1>
          <p className="text-gray-500 font-medium mt-1">Explore our selection of luxury wedding venues</p>
        </div>
        
        {/* Toggle Buttons (Match original link) */}
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100 gap-1">
          <button 
            onClick={() => setViewType('grid')} 
            className={`p-2 rounded-lg transition-all ${viewType === 'grid' ? 'bg-[#e91e63] text-white' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <LayoutGrid size={20} />
          </button>
          <button 
            onClick={() => setViewType('list')} 
            className={`p-2 rounded-lg transition-all ${viewType === 'list' ? 'bg-[#e91e63] text-white' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <List size={20} />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8 max-w-3xl mx-auto">
        <div className="flex items-center bg-white shadow-xl rounded-full p-1.5 border border-pink-50">
          <div className="flex items-center flex-1 px-3 md:px-5">
            <Search className="text-gray-400 mr-2 md:mr-3" size={18} />
            <input 
              type="text"
              value={searchTerm}
              placeholder="Search venues..."
              className="w-full bg-transparent outline-none text-gray-700 font-bold h-10 md:h-12 text-sm md:text-base"
              onChange={(e) => { setSearchTerm(e.target.value); updateUrl({ search: e.target.value }); setCurrentPage(1); }}
            />
          </div>
          <button className="bg-[#e91e63] text-white px-5 md:px-8 py-2.5 md:py-3 rounded-full font-bold text-sm md:text-base hover:bg-black transition-all">
            Search
          </button>
        </div>
      </div>

      {/* Mobile Filter Toggle */}
      <div className="md:hidden mb-6">
        <button onClick={() => setShowMobileFilters(!showMobileFilters)} className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 py-3 rounded-2xl font-bold text-gray-700 shadow-sm">
          <SlidersHorizontal size={18} className="text-[#e91e63]" />
          {showMobileFilters ? "Hide Filters" : "Show Filters"}
        </button>
      </div>

      {/* Filters Bar */}
      <div className={`${showMobileFilters ? 'flex' : 'hidden'} md:flex flex-wrap justify-center items-center gap-3 mb-12 transition-all`}>
        <FilterDropdown icon={<Globe size={18} className="text-[#e91e63]" />} label="State" value={selectedState} options={statesList} onChange={(val) => { setSelectedState(val); setSelectedCity(""); updateUrl({ state: val, city: "" }); setCurrentPage(1); }} />
        <FilterDropdown icon={<MapPin size={18} className="text-blue-500" />} label="City" value={selectedCity} options={citiesList} onChange={(val) => { setSelectedCity(val); updateUrl({ city: val }); setCurrentPage(1); }} />
        <FilterDropdown icon={<Home size={18} className="text-purple-500" />} label="Type" value={selectedType} options={typesList} onChange={(val) => { setSelectedType(val); updateUrl({ type: val }); setCurrentPage(1); }} />
        
        <button 
          onClick={() => { setSearchTerm(""); setSelectedState(""); setSelectedCity(""); setSelectedType(""); router.push(pathname); }}
          className="bg-slate-900 text-white px-6 py-4 rounded-2xl font-bold flex items-center gap-2 w-full md:w-auto justify-center"
        >
          <RotateCcw size={18} /> Reset
        </button>
      </div>

      {/* Venue Display - Conditional Class based on viewType */}
      <div className={viewType === 'grid' 
        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" 
        : "flex flex-col gap-6"
      }>
        {paginatedVenues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} viewType={viewType} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 mt-16 pb-10">
          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl border flex items-center justify-center disabled:opacity-20"><ChevronLeft size={20} /></button>
          <div className="flex gap-1 md:gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button key={i+1} onClick={() => setCurrentPage(i+1)} className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl text-xs md:text-sm font-bold ${currentPage === i+1 ? 'bg-[#e91e63] text-white' : 'bg-white border text-gray-500'}`}>{i+1}</button>
            ))}
          </div>
          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl border flex items-center justify-center disabled:opacity-20"><ChevronRight size={20} /></button>
        </div>
      )}
    </div>
  );
}

const FilterDropdown = ({ icon, label, value, options, onChange }) => (
  <div className="flex items-center bg-white px-4 py-3 rounded-2xl shadow-sm border border-gray-100 min-w-full md:min-w-[160px]">
    {icon}
    <select className="outline-none bg-transparent font-bold text-gray-700 w-full text-sm cursor-pointer ml-2" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{label}</option>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

const VenueCard = ({ venue, viewType }) => {
  const isList = viewType === 'list';
  return (
    <Link href={`/venues/${venue.id}`} className="group">
      <div className={`bg-white rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex ${isList ? 'flex-col md:flex-row' : 'flex-col'} h-full`}>
        {/* Image Container */}
        <div className={`relative overflow-hidden ${isList ? 'md:w-[35%] aspect-[16/10] md:aspect-auto' : 'aspect-[16/10]'}`}>
          <img src={venue.img} alt={venue.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm font-bold text-xs">
            <Star size={12} className="fill-[#e91e63] text-[#e91e63]" /> {venue.rating}
          </div>
        </div>

        {/* Content Container */}
        <div className="p-5 md:p-6 flex flex-col flex-grow">
          <h3 className="text-base md:text-lg font-black text-slate-900 mb-2 group-hover:text-[#e91e63] line-clamp-1 transition-colors">{venue.name}</h3>
          
          {/* Show description only in List View (match original link) */}
          {isList && (
            <p className="text-gray-400 text-xs mb-4 line-clamp-2 leading-relaxed">
              {venue.description || "A premium luxury venue for your perfect wedding celebration with top-tier amenities."}
            </p>
          )}

          <div className="flex items-center gap-1 text-gray-400 text-[10px] md:text-xs font-semibold mb-4">
            <MapPin size={14} className="text-[#e91e63]" /> {venue.location}
          </div>

          <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <div className="flex items-center gap-1 md:gap-2"><Building2 size={14} /> {venue.type}</div>
            <span className="bg-slate-100 px-2 py-1 rounded-lg text-slate-600">{venue.rooms} ROOMS</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default function VenuePage() {
  return (
    <div className="min-h-screen bg-[#FFFBF9]">
      <Suspense fallback={<div className="text-center py-20 font-bold text-pink-600 animate-pulse">Loading Luxury Venues...</div>}>
        <VenueContent />
      </Suspense>
    </div>
  );
}