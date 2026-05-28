import React, { useState } from "react";
import { useWebsite } from "../context/WebsiteContext";
import { Search, MapPin, ChevronRight, Sparkles, Building, Briefcase, CheckCircle, Trophy, BarChart3, Hammer, Mail, Phone } from "lucide-react";
import { motion } from "motion/react";

// Helper translation to display human-friendly construction terms in the UI
export const translateCategory = (cat: string) => {
  switch (cat) {
    case "Beaches & Coastal":
      return "Eco & Green Villas";
    case "Alpine & Adventure":
      return "Heavy Civil & Mountain";
    case "Metropolitan & Culture":
      return "Commercial Complexes";
    case "Heritage & Historical":
      return "Industrial Material Plants";
    case "Romantic & Honeymoon":
      return "Elite Residential Heights";
    case "All":
      return "All Industry Sectors";
    default:
      return cat;
  }
};

export const HomeView: React.FC = () => {
  const { content, setCurrentView, setBookingInquiryDestinationId, setActiveBlogPostId } = useWebsite();
  
  // Local state for the smart search bar
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Beaches & Coastal", "Alpine & Adventure", "Heritage & Historical", "Romantic & Honeymoon"];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to 'destinations' view to show results
    setCurrentView("destinations");
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const navigateToBlog = (postId: string) => {
    setActiveBlogPostId(postId);
    setCurrentView("blog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const featuredDests = content.destinations.filter(d => d.featured).slice(0, 3);

  return (
    <div id="home-view-container" className="space-y-24 pb-20 font-sans">
      
      {/* 1. LUXURY HERO BANNER */}
      <section
        id="hero-banner"
        className="relative min-h-[92vh] flex items-center justify-center px-5 md:px-10 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(10, 10, 10, 0.45), rgba(10, 10, 10, 0.85)), url("${content.hero.backgroundImage}")`,
        }}
      >
        <div className="relative z-10 max-w-5xl text-center space-y-8 px-2 pt-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#10B981] font-mono font-bold block bg-emerald-950/40 border border-emerald-850/60 px-4 py-1.5 rounded-full w-fit mx-auto">
              ✦ Bena Hoshmand Construction & Engineering (BHCC) ✦
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-tight font-sans">
              {content.hero.title}
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-neutral-300 max-w-3xl mx-auto leading-relaxed font-sans">
              {content.hero.subtitle}
            </p>
          </motion.div>

          {/* SMART FLIGHT & PACKAGE SEARCH ENGINE CARD */}
          <motion.form
            id="hero-search-engine-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            onSubmit={handleSearchSubmit}
            className="w-full max-w-4xl mx-auto bg-neutral-900/90 backdrop-blur-md p-5 rounded-2xl border border-neutral-800/80 shadow-2xl space-y-4 text-left"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Query Field */}
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-mono">
                  Search Blueprint Registry
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 text-neutral-500" size={16} />
                  <input
                    id="search-dest"
                    type="text"
                    placeholder="E.g., Yasini Center, Chahardihi, Precast..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-4 py-2 text-xs text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-[var(--primary-accent)]"
                  />
                </div>
              </div>

              {/* Category Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-mono font-bold">
                  Engineering Division
                </label>
                <select
                  id="search-category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-100 focus:outline-none focus:border-[var(--primary-accent)] cursor-pointer"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {translateCategory(cat)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Button */}
              <div className="flex items-end">
                <button
                  id="btn-search-explore"
                  type="submit"
                  className="w-full bg-[var(--primary-accent)] hover:brightness-110 text-neutral-950 font-bold uppercase py-2.5 rounded-xl text-xs tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Search size={14} />
                  <span>{content.hero.ctaText}</span>
                </button>
              </div>
            </div>

            {/* Micro details indicator */}
            <div className="flex justify-between items-center text-[9px] text-neutral-500 font-mono px-1">
              <span>BENA HOSHMAND MATERIALS PRODUCTION FACILITY ONLINE</span>
              <span className="hidden sm:inline">✦ KOTA SANGI • KABUL ✦</span>
            </div>
          </motion.form>
        </div>
      </section>

      {/* 2. STATS / TICKER BANNER */}
      <section id="features-counter" className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 bg-neutral-900/40 p-10 rounded-3xl border border-neutral-800/80">
          <div className="text-center space-y-1 border-r border-neutral-800 last:border-0 max-lg:border-0">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#10B981] font-mono">
              15,000+
            </h3>
            <span className="block text-[10px] uppercase tracking-widest text-neutral-400 font-mono font-bold">
              TONS Concrete Produced
            </span>
            <p className="text-[10px] text-neutral-600">Vibrated high-performance bricks</p>
          </div>
          <div className="text-center space-y-1 border-r border-neutral-800 last:border-0 max-lg:border-0">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-neutral-100 font-mono">
              99.9%
            </h3>
            <span className="block text-[10px] uppercase tracking-widest text-neutral-400 font-mono font-bold">
              Tectonic Shear Rating
            </span>
            <p className="text-[10px] text-neutral-600">Double rebar reinforced cores</p>
          </div>
          <div className="text-center space-y-1 border-r border-neutral-800 last:border-0 max-lg:border-0">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#10B981] font-mono">
              14+
            </h3>
            <span className="block text-[10px] uppercase tracking-widest text-neutral-400 font-mono font-bold">
              Major Infrastructures
            </span>
            <p className="text-[10px] text-neutral-600">Commercial hubs & mountain bridges</p>
          </div>
          <div className="text-center space-y-1 last:border-0 border-neutral-800">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-neutral-100 font-mono">
              100%
            </h3>
            <span className="block text-[10px] uppercase tracking-widest text-neutral-400 font-mono font-bold">
              Engineer Supervision
            </span>
            <p className="text-[10px] text-neutral-600">Daily white-glove field audits</p>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS PORTFOLIO */}
      <section id="featured-destinations" className="max-w-7xl mx-auto px-5 md:px-10 space-y-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-neutral-800 pb-5 text-left">
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase block font-bold">
              ✦ Engineering & Structural Milestones ✦
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-100 uppercase">
              Featured Build Blueprints
            </h2>
          </div>
          <button
            id="btn-all-destinations-redirect"
            onClick={() => {
              setCurrentView("destinations");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#10B981] hover:underline cursor-pointer"
          >
            <span>All Active Projects</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredDests.map((dest) => (
            <div
              key={dest.id}
              id={`featured-card-${dest.id}`}
              className="bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 group hover:border-[#10B981]/50 transition-all duration-300 flex flex-col justify-between shadow-lg"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dest.imageUrl}
                  alt={dest.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-[#10B981] px-3 py-1 rounded-full text-[9px] font-mono uppercase tracking-widest font-bold">
                  {translateCategory(dest.category)}
                </div>
                <div className="absolute bottom-4 right-4 bg-neutral-950/90 text-[var(--primary-accent)] px-3 py-1 rounded-lg text-xs font-mono font-bold">
                  Est: ${dest.price.toLocaleString()}
                </div>
              </div>

              <div className="p-6 space-y-4 text-left">
                <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
                  <MapPin size={12} className="text-[#10B981]" />
                  <span>{dest.city}, {dest.country}</span>
                </div>
                <h3 className="text-lg font-bold text-neutral-100 leading-tight">
                  {dest.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
                  {dest.description}
                </p>

                <div className="flex justify-between items-center pt-3 border-t border-neutral-800/80">
                  <div className="text-[9px] text-neutral-500 font-mono uppercase tracking-wider">
                    {dest.durationDays} Build Days / {dest.rating} Safety Index
                  </div>
                  <button
                    id={`btn-book-inquiry-${dest.id}`}
                    onClick={() => setBookingInquiryDestinationId(dest.id)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#059669] hover:bg-[#10B981] text-white font-bold text-[9px] uppercase tracking-wider cursor-pointer transition-all"
                  >
                    Tender Query
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHY CHOOSE US (LUXURY CONTRAST) */}
      <section id="why-choose-us" className="bg-neutral-900/30 border-y border-neutral-800/50 py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6 text-left">
            <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase block font-bold">
              ✦ Engineering Durability Credentials ✦
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase leading-tight">
              WHY DISCERNING CLIENTS BUILD WITH BHCC
            </h2>
            <p className="text-xs text-neutral-300 leading-relaxed font-sans">
              Traditional construction has become an increasingly complicated race to cut costs. Substandard bricks, unvibrated concrete mixes, and loose compliance result in structures that struggle in Kabul's active seismic environment. Bena Hoshmand Construction (BHCC) designs safety and longevity from the bedrock up.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-[#10B981] flex items-center justify-center shrink-0">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-100 uppercase tracking-wider">Seismic Durability Design</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">We design and integrate modular earthquake-safety lattices and ductile steel-poured columns tested on Kabul faultlines.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-[#10B981] flex items-center justify-center shrink-0">
                  <Trophy size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-100 uppercase tracking-wider">Proprietary Material Quality</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">Every brick, hollow slab, and cellular partition is manufactured under scientific parameters at our Kabul aggregate plant.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-[#10B981] flex items-center justify-center shrink-0">
                  <Hammer size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-100 uppercase tracking-wider">Sovereign Site Supervisors</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">Our senior architects remain present on-site daily, conducting core drills and strict materials compression checks.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Visual offset cards */}
            <div className="rounded-3xl overflow-hidden aspect-video border border-neutral-750 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
                alt="Active BHCC construction site"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-neutral-900 border border-neutral-800 p-5 rounded-2xl max-w-xs shadow-2xl hidden md:block text-left">
              <p className="text-xs font-serif text-neutral-200 italic leading-relaxed">
                "Their seismic block technology saved our structural timeline and set a new gold safety standard here in Kota Sangi heights."
              </p>
              <span className="block text-[9px] uppercase font-mono tracking-widest text-[#10B981] mt-3 font-semibold">
                — Abdul Rahman, Yasini Block B Inspector
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* 5. TESTIMONIALS REEL */}
      <section id="testimonials-reels" className="max-w-7xl mx-auto px-5 md:px-10 space-y-10">
        <div className="text-center space-y-1">
          <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase font-bold block">
            ✦ Certified Quality Reports & Alliances ✦
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-100 uppercase">
            TESTIMONIALS & TRUST AUDITS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.testimonials.map((test) => (
            <div
              key={test.id}
              id={`test-card-${test.id}`}
              className="bg-neutral-900/60 p-8 rounded-2xl border border-neutral-800 flex flex-col justify-between text-left space-y-6 hover:border-neutral-750 transition-colors duration-305"
            >
              <div className="space-y-3">
                <div className="flex gap-1 text-[#10B981]">
                  {Array.from({ length: Math.floor(test.rating) }).map((_, i) => (
                    <span key={i} className="text-sm">★</span>
                  ))}
                </div>
                <p className="text-xs text-neutral-300 italic leading-relaxed">
                  "{test.feedback}"
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-neutral-800/80">
                <div className="flex items-center gap-4">
                  <img
                    src={test.avatarUrl}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 rounded-xl object-cover object-top border border-neutral-850 shrink-0 shadow-md bg-neutral-950"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-neutral-100 uppercase tracking-widest leading-snug">
                      {test.name}
                    </h4>
                    <span className="text-[9px] text-neutral-500 font-mono block mt-1">
                      {test.role} • {test.location}
                    </span>
                  </div>
                </div>

                {(test.email || test.phone) && (
                  <div className="flex flex-col items-start sm:items-end gap-1.5 text-[10px] text-neutral-400">
                    {test.email && (
                      <a
                        href={`mailto:${test.email}`}
                        className="flex items-center gap-1.5 text-[#10B981] hover:text-[#0b9666] transition-colors"
                        title="Consultant Email"
                      >
                        <Mail size={11} />
                        <span className="font-mono">{test.email}</span>
                      </a>
                    )}
                    {test.phone && (
                      <a
                        href={`tel:${test.phone}`}
                        className="flex items-center gap-1.5 hover:text-neutral-200 transition-colors"
                        title="Consultant Phone"
                      >
                        <Phone size={11} className="text-neutral-500" />
                        <span className="font-mono">{test.phone}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. RECENT JOURNAL ARTICLES / LATEST BLOG PREVIEWS */}
      <section id="latest-journal-previews" className="max-w-7xl mx-auto px-5 md:px-10 space-y-10">
        <div className="flex justify-between items-end border-b border-neutral-800 pb-5 text-left">
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase font-bold block">
              ✦ Technical Publications & Columns ✦
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-100 uppercase">
              BHCC Engineering Journal
            </h2>
          </div>
          <button
            id="btn-all-blogs-redirect"
            onClick={() => {
              setCurrentView("blog");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-[#10B981] hover:underline cursor-pointer"
          >
            <span>Read All Articles</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.posts.slice(0, 2).map((post) => (
            <div
              key={post.id}
              id={`blog-preview-${post.id}`}
              className="group cursor-pointer text-left space-y-4"
              onClick={() => navigateToBlog(post.id)}
            >
              <div className="aspect-video rounded-xl overflow-hidden border border-neutral-800 relative">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#059669]/90 text-white text-[9px] font-mono uppercase px-2 py-0.5 rounded tracking-wider font-bold">
                  {post.category}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-neutral-500 font-mono">
                  {post.date} • {post.readTime}
                </span>
                <h3 className="text-lg font-bold text-neutral-100 group-hover:text-[#10B981] transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. PARTNER ALLIANCES */}
      <section id="partner-alliances" className="max-w-7xl mx-auto px-5 md:px-10 py-10 border-t border-neutral-800">
        <div className="flex flex-col items-center gap-6">
          <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-600">
            — Trusted Engineering & Real Estate Consortiums —
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50 hover:opacity-85 transition-opacity">
            {content.partners.map((p) => (
              <div
                key={p.id}
                className="font-sans font-bold text-xs md:text-sm text-neutral-400 tracking-wider flex items-center gap-1 uppercase select-none"
              >
                <Sparkles size={12} className="text-[#10B981]" />
                <span>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
