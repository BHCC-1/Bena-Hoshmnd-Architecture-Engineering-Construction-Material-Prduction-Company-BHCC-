import React, { useState } from "react";
import { useWebsite } from "../context/WebsiteContext";
import { Search, MapPin, Compass, ShieldCheck, ArrowLeft, Star, Clock, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { translateCategory } from "./HomeView";

export const DestinationsView: React.FC = () => {
  const { content, activeDestinationDetailId, setActiveDestinationDetailId, setBookingInquiryDestinationId } = useWebsite();
  
  // Filtering states
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCountry, setActiveCountry] = useState("All");

  const categories = ["All", "Beaches & Coastal", "Alpine & Adventure", "Heritage & Historical", "Romantic & Honeymoon"];
  const countries = ["All", "Kabul, Afghanistan", "Afghanistan"];

  // Filtered packages calculations
  const filteredDestinations = content.destinations.filter((dest) => {
    const matchesSearch =
      dest.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategory === "All" || dest.category === activeCategory;
    
    const matchesCountry = activeCountry === "All" || 
      (activeCountry === "Kabul, Afghanistan" && dest.city.includes("Kabul")) ||
      (activeCountry === "Afghanistan" && dest.country.includes("Afghanistan"));

    return matchesSearch && matchesCategory && matchesCountry;
  });

  const handleBackToList = () => {
    setActiveDestinationDetailId(null);
    window.scrollTo({ top: 150, behavior: "smooth" });
  };

  const activeDestDetail = content.destinations.find((d) => d.id === activeDestinationDetailId);

  return (
    <div id="destinations-view-wrapper" className="max-w-7xl mx-auto px-5 md:px-10 py-12 pb-20 font-sans text-left">
      
      <AnimatePresence mode="wait">
        {!activeDestinationDetailId ? (
          /* ================= LIST VIEW ================= */
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-16 pt-5"
          >
            {/* Page Title */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase block font-bold">
                ✦ High-Grade Seismic Engineering Records ✦
              </span>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase sm:leading-tight">
                BHCC Master Portfolio
              </h1>
              <p className="text-xs md:text-sm text-neutral-400 max-w-3xl leading-relaxed">
                Explore architectural blueprints and structural solutions designed and executed across Afghanistan. Filter by specific engineering wing or review interactive regional coordinate matrices below.
              </p>
            </div>

            {/* INTERACTIVE COMPASS / COORDINATES MAP PLOTTER */}
            <div className="bg-neutral-900/60 p-6 rounded-3xl border border-neutral-800 space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="text-xs uppercase font-mono tracking-widest text-neutral-200 font-bold flex items-center gap-1.5">
                    <Compass size={14} className="text-[#10B981] animate-spin-slow" /> Structural Landmark Geosystem
                  </h3>
                  <p className="text-[10px] text-neutral-500 font-mono">
                    Select a geospatial coordinate node directly below to pull relevant engineering files.
                  </p>
                </div>
                <div className="text-[9px] bg-neutral-950 font-mono border border-neutral-800 px-3 py-1 rounded text-neutral-500 select-none">
                  BHCC STRUCTURAL GPS BEACON: INTEGRITY STEADY
                </div>
              </div>

              {/* Mock visual map matrix with active pins */}
              <div className="relative h-60 border border-neutral-800/80 rounded-2xl bg-neutral-950 flex items-center justify-center overflow-hidden select-none">
                {/* Background Grid Pattern */}
                <div
                  className="absolute inset-0 opacity-15"
                  style={{
                    backgroundImage: "radial-gradient(ellipse at center, #10b981 0%, transparent 70%), linear-gradient(0deg, #111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)",
                    backgroundSize: "100%, 20px 20px, 20px 20px",
                  }}
                />
                
                {/* Floating Map Labels (Kabul coordinates) */}
                <span className="absolute left-[8%] top-[25%] font-mono text-[9px] text-neutral-700">WEST PROVINCE</span>
                <span className="absolute left-[45%] top-[15%] font-mono text-[9px] text-neutral-600">NORTH KABUL (YASINI)</span>
                <span className="absolute left-[80%] top-[40%] font-mono text-[9px] text-neutral-700">EAST INDUSTRIAL</span>
                <span className="absolute left-[54%] top-[70%] font-mono text-[9px] text-neutral-700">SOUTH CHAHARDIHI</span>

                {/* Displaying pins matching loaded destinations */}
                {content.destinations.map((dest, i) => {
                  const positions = [
                    { left: "43%", top: "33%" }, 
                    { left: "75%", top: "38%" }, 
                    { left: "46%", top: "28%" }, 
                    { left: "51%", top: "52%" }, 
                    { left: "56%", top: "67%" }, 
                  ];
                  const pos = positions[i % positions.length];

                  return (
                    <button
                      key={dest.id}
                      id={`map-pin-${dest.id}`}
                      onClick={() => {
                        setActiveDestinationDetailId(dest.id);
                        window.scrollTo({ top: 150, behavior: "smooth" });
                      }}
                      className="absolute group flex flex-col items-center cursor-pointer focus:outline-none"
                      style={{ left: pos.left, top: pos.top }}
                      title={`Verify blueprint node for ${dest.title}`}
                    >
                      {/* Interactive visual pulsing dot */}
                      <span className="absolute w-4 h-4 bg-[#10B981] rounded-full animate-ping opacity-60" />
                      <span className="w-2.5 h-2.5 bg-[#10B981] rounded-full border border-neutral-950 relative z-10" />
                      
                      {/* Name tag popup on hover */}
                      <div className="absolute top-4 bg-neutral-900 border border-neutral-800 text-neutral-100 text-[9px] font-mono px-2 py-1 rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                        {dest.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FILTERS & SEARCH TOOLS BAR */}
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch">
                {/* Text search query */}
                <div className="relative md:max-w-md w-full">
                  <Search className="absolute left-3.5 top-3 text-neutral-600" size={16} />
                  <input
                    id="dest-search-input"
                    type="text"
                    placeholder="Search blueprints by town or sector keyword..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-neutral-100 focus:outline-none focus:border-[#10B981]"
                  />
                </div>

                {/* Country filter buttons */}
                <div className="flex flex-wrap gap-1.5 items-center">
                  <span className="text-[10px] font-mono uppercase text-neutral-500 mr-2">Civil Region:</span>
                  {countries.map((country) => (
                    <button
                      key={country}
                      onClick={() => setActiveCountry(country)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                        activeCountry === country
                          ? "bg-[#10B981] text-neutral-950 font-bold"
                          : "bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800"
                      }`}
                    >
                      {country === "All" ? "All Districts" : country.replace(", Afghanistan", "")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category buttons tab bar */}
              <div className="flex flex-wrap gap-1.5 border-b border-neutral-800/80 pb-3">
                <span className="text-[10px] font-mono uppercase text-neutral-500 mr-2 self-center">Engineering Wing:</span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-sans transition-colors cursor-pointer ${
                      activeCategory === cat
                        ? "text-[#10B981] border-b-2 border-[#10B981] font-bold rounded-b-none"
                        : "text-neutral-500 hover:text-neutral-300"
                    }`}
                  >
                    {translateCategory(cat)}
                  </button>
                ))}
              </div>
            </div>

            {/* DESTINATIONS LIST GRID */}
            {filteredDestinations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredDestinations.map((dest) => (
                  <div
                    key={dest.id}
                    className="bg-neutral-900/60 rounded-2xl overflow-hidden border border-neutral-800/80 flex flex-col justify-between hover:border-[#10B981]/35 transition-colors group shadow-lg"
                  >
                    {/* Visual image */}
                    <div
                      className="h-56 relative overflow-hidden cursor-pointer"
                      onClick={() => {
                        setActiveDestinationDetailId(dest.id);
                        window.scrollTo({ top: 150, behavior: "smooth" });
                      }}
                    >
                      <img
                        src={dest.imageUrl}
                        alt={dest.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-black/70 px-2.5 py-1 rounded-full text-[9px] font-mono text-[#10B981] uppercase tracking-wider font-bold">
                        {translateCategory(dest.category)}
                      </div>
                      <div className="absolute bottom-3 right-3 bg-neutral-950 border border-neutral-800 px-3 py-1 text-xs font-mono font-bold rounded-lg shadow-md">
                        Est: ${dest.price.toLocaleString()}
                      </div>
                    </div>

                    {/* Meta section */}
                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-1 text-xs text-neutral-500 font-mono">
                        <MapPin size={12} className="text-[#10B981]" />
                        <span>{dest.city}, {dest.country}</span>
                      </div>
                      
                      <h3
                        onClick={() => {
                          setActiveDestinationDetailId(dest.id);
                          window.scrollTo({ top: 150, behavior: "smooth" });
                        }}
                        className="text-lg font-bold text-neutral-100 hover:text-[#10B981] transition-colors cursor-pointer leading-tight"
                      >
                        {dest.title}
                      </h3>
                      
                      <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                        {dest.description}
                      </p>

                      <div className="flex justify-between items-center pt-4 border-t border-neutral-800 text-[10px] text-neutral-500 font-mono">
                        <div className="flex items-center gap-1">
                          <Clock size={12} />
                          <span>SPECS: {dest.durationDays} Build Days</span>
                        </div>
                        <div className="flex items-center gap-0.5 text-emerald-400 font-bold">
                          <Star size={11} fill="currentColor" /> {dest.rating} Safety Index
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <button
                          id={`btn-view-details-${dest.id}`}
                          onClick={() => {
                            setActiveDestinationDetailId(dest.id);
                            window.scrollTo({ top: 150, behavior: "smooth" });
                          }}
                          className="py-2.5 rounded-lg border border-neutral-700 bg-neutral-950 text-neutral-300 font-bold text-[9px] uppercase tracking-wider hover:text-[#10B981] hover:border-[#10B981] cursor-pointer transition-all"
                        >
                          Inspection Sheet
                        </button>
                        <button
                          id={`btn-book-dest-inquiry-${dest.id}`}
                          onClick={() => setBookingInquiryDestinationId(dest.id)}
                          className="py-2.5 rounded-lg bg-[#059669] text-white hover:bg-[#10B981] font-bold text-[9px] uppercase tracking-wider cursor-pointer transition-all"
                        >
                          Tender Consultation
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div id="no-destinations-fallback" className="text-center py-20 bg-neutral-900/10 border border-neutral-800/80 rounded-2xl">
                <span className="block text-2xl">⚇</span>
                <p className="text-xs text-neutral-500 font-mono mt-2">
                  No BHCC blueprints matching your selected sector coordinates are currently on file.
                </p>
                <button
                  id="btn-clear-dest-search"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                    setActiveCountry("All");
                  }}
                  className="mt-4 px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-xs font-mono hover:text-[#10B981] text-neutral-300 cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          /* ================= DETAIL VIEW ================= */
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-12"
          >
            {/* Return Button */}
            <button
              id="btn-back-to-dests-list"
              onClick={handleBackToList}
              className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-neutral-400 hover:text-[#10B981] transition-colors cursor-pointer py-2 focus:outline-none"
            >
              <ArrowLeft size={14} />
              <span>Back to Master Portfolio</span>
            </button>

            {activeDestDetail && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Left Side: Images & Highlights */}
                <div className="space-y-8">
                  <div className="aspect-video rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
                    <img
                      src={activeDestDetail.imageUrl}
                      alt={activeDestDetail.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Highlights section */}
                  <div className="space-y-4">
                    <h3 className="text-sm uppercase font-mono tracking-widest text-neutral-300 font-bold">
                      Design & Quality Milestones
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeDestDetail.highlights.map((hil, i) => (
                        <div key={i} className="p-3 bg-neutral-900/60 rounded-xl border border-neutral-800 flex items-start gap-2.5 text-left">
                          <span className="text-[#10B981] mt-0.5"><ShieldCheck size={14} /></span>
                          <span className="text-xs text-neutral-300 leading-normal">{hil}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side: Copy & Consultation Core */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase block">
                      ✦ BHCC RECORD SECURED • {translateCategory(activeDestDetail.category)} ✦
                    </span>
                    <h2 className="text-3xl md:text-4xl font-black text-white uppercase leading-tight">
                      {activeDestDetail.title}
                    </h2>
                    <div className="flex flex-wrap gap-4 items-center text-xs text-neutral-500 font-mono">
                      <span className="flex items-center gap-1">
                        <MapPin size={13} className="text-[#10B981]" /> {activeDestDetail.city}, {activeDestDetail.country}
                      </span>
                      <span>•</span>
                      <span>{activeDestDetail.durationDays} Build Days</span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5 text-emerald-400">
                        <Star size={12} fill="currentColor" /> {activeDestDetail.rating} Safety Rating
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed font-sans border-t border-neutral-800 pt-5">
                    {activeDestDetail.longDescription}
                  </p>

                  {/* Key facts panel */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-neutral-900 rounded-2xl border border-neutral-800 font-mono text-[10px] text-neutral-400">
                    <div className="space-y-0.5">
                      <span className="block text-neutral-600 uppercase text-[9px]">Structure Baseline</span>
                      <strong className="text-neutral-200">Double-Reinforced Base</strong>
                    </div>
                    <div className="space-y-0.5">
                      <span className="block text-neutral-600 uppercase text-[9px]">Tensile Strength</span>
                      <strong className="text-neutral-200">Up to 8,500 PSI certified</strong>
                    </div>
                    <div className="space-y-0.5">
                      <span className="block text-neutral-600 uppercase text-[9px]">Supervisor Seal</span>
                      <strong className="text-neutral-200">Eng. Bena Hoshmand Onsite</strong>
                    </div>
                    <div className="space-y-0.5">
                      <span className="block text-neutral-600 uppercase text-[9px]">Seismic Resiliency</span>
                      <strong className="text-neutral-200">High-Ductility Zone A</strong>
                    </div>
                  </div>

                  <div className="p-6 bg-neutral-900 border border-neutral-800 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 pt-5">
                    <div className="text-left w-full sm:w-auto">
                      <span className="block text-[10px] text-neutral-500 font-mono uppercase">ESTIMATED VALUATION RANGE</span>
                      <h4 className="text-xl sm:text-2xl font-mono font-extrabold text-[#10B981]">
                        ${activeDestDetail.price.toLocaleString()} <span className="text-[10px] text-neutral-400 font-sans font-normal">ESTIMATE</span>
                      </h4>
                      <p className="text-[8px] text-neutral-600 font-mono mt-1">
                        *Includes aggregate supply line priority, seismic modelling & structural detailing fees.
                      </p>
                    </div>

                    <button
                      id="btn-detail-book-now"
                      onClick={() => setBookingInquiryDestinationId(activeDestDetail.id)}
                      className="w-full sm:w-auto bg-[#10B981] hover:bg-emerald-400 active:scale-[0.98] transition-all text-neutral-950 font-bold uppercase text-xs tracking-widest px-8 py-3.5 rounded-xl cursor-pointer"
                    >
                      Bespoke Bidding Call
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
