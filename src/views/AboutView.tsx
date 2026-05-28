import React from "react";
import { useWebsite } from "../context/WebsiteContext";
import { Award, Compass, Heart, Shield, Landmark, Users2, History, Trophy, Hammer } from "lucide-react";
import { motion } from "motion/react";

export const AboutView: React.FC = () => {
  const { content } = useWebsite();

  return (
    <div id="about-view-container" className="space-y-24 py-12 pb-20 font-sans text-left">
      
      {/* 1. HEADER HERO BANNER */}
      <section id="about-header" className="max-w-7xl mx-auto px-5 md:px-10 space-y-4 pt-10">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#10B981] font-bold block">
          ✦ BHCC Corporate Legacy ✦
        </span>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase sm:leading-tight">
          BUILDING SECURE SKYLINES ACROSS AFGHANISTAN
        </h1>
        <p className="text-xs md:text-sm text-neutral-400 max-w-4xl leading-relaxed">
          Founded in Kabul by Eng. Bena Hoshmand, Bena Hoshmnd Architecture, Engineering & Construction Material Production Company (BHCC) has established itself as the absolute benchmark in industrial precast production and seismic civil engineering. From our corporate offices on the 5th Floor of the Yasini Center, Kota Sangi, we orchestrate landmark developments that merge local heritage with advanced safety calculations.
        </p>

        {/* Visual Dual Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
          <div className="h-96 rounded-2xl overflow-hidden border border-neutral-800 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=80"
              alt="Concrete foundation civil build"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-96 rounded-2xl overflow-hidden border border-neutral-800 shadow-lg hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
              alt="Architectural steel columns"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. MISSION & VISION CORE */}
      <section id="about-mission" className="bg-neutral-900/40 border-y border-neutral-800/50 py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-[#10B981] flex items-center justify-center">
              <Compass size={24} />
            </div>
            <h3 className="text-lg font-bold text-neutral-100 uppercase tracking-wider">
              Architectural Vision
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              We design spaces that optimize ambient solar heating, structural wind-flow, and spacious interior elevations, matching traditional Afghan craftsmanship with digital BIM modeling.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-[#10B981] flex items-center justify-center">
              <Shield size={24} />
            </div>
            <h3 className="text-lg font-bold text-neutral-100 uppercase tracking-wider">
              Seismic Rigor
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              We conduct comprehensive geotechnical pile drilling and design ductile structural frame systems specifically calculated for Kabul and northern alpine seismic zones.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-[#10B981] flex items-center justify-center">
              <Hammer size={24} />
            </div>
            <h3 className="text-lg font-bold text-neutral-100 uppercase tracking-wider">
              Material Sovereignty
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              By producing our own vibrated concrete blocks, lightweight cellular insulation bricks, and precast support headers, we eliminate weak elements completely.
            </p>
          </div>

        </div>
      </section>

      {/* 3. TIMELINE / COMPACT HISTORY */}
      <section id="about-timeline font-sans" className="max-w-7xl mx-auto px-5 md:px-10 space-y-12 text-left">
        <div className="space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#10B981] font-bold flex items-center gap-1">
            <History size={12} /> Trajectory of Growth
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-100 uppercase">
            CORPORATE STORY & MILESTONES
          </h2>
        </div>

        {/* Vertical timeline graph */}
        <div className="relative border-l-2 border-neutral-800 ml-4 pl-8 space-y-12 py-4">
          {content.timeline.map((mile) => (
            <div key={mile.id} className="relative">
              {/* Timeline bubble node */}
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full border-4 border-neutral-900 bg-[#10B981]" />
              
              <div className="space-y-1.5 md:max-w-2xl">
                <span className="inline-block text-[10px] font-mono bg-neutral-900 border border-neutral-800 text-[#10B981] px-2.5 py-1 rounded-md font-bold">
                  Year {mile.year}
                </span>
                <h4 className="text-lg font-bold text-neutral-100 uppercase tracking-wide">
                  {mile.title}
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                  {mile.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TEAM SECTION */}
      <section id="about-team" className="max-w-7xl mx-auto px-5 md:px-10 space-y-10">
        <div className="space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#10B981] font-bold flex items-center gap-1">
            <Users2 size={12} /> Senior Partners
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-100 uppercase">
            BHCC DIRECTORS & CHIEF ENGINEERS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {content.team.map((member) => (
            <div
              key={member.id}
              className="bg-neutral-900/45 border border-neutral-800 rounded-2xl overflow-hidden shadow-md flex flex-col justify-between"
            >
              <div className="h-80 overflow-hidden border-b border-neutral-800">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 object-top"
                />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="font-extrabold text-lg text-neutral-100">{member.name}</h3>
                <span className="block text-[10px] uppercase font-mono tracking-widest text-[#10B981] font-bold">
                  {member.role}
                </span>
                <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TRUST CERTIFICATIONS & BADGES */}
      <section id="about-badges" className="bg-neutral-950/80 border-t border-neutral-800/80 py-12">
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col items-center text-center space-y-8">
          <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-500">
            — Licensed & Vetted Compliance —
          </span>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full max-w-5xl">
            <div className="p-4 bg-neutral-900 rounded-xl border border-neutral-800 flex flex-col items-center space-y-2">
              <Trophy className="text-[#10B981]" size={28} />
              <span className="block text-[10px] font-bold text-neutral-200 uppercase tracking-wider font-sans">
                Urban Dev. License
              </span>
              <span className="text-[9px] text-neutral-500 font-mono">ID: MUD-74BH</span>
            </div>

            <div className="p-4 bg-neutral-900 rounded-xl border border-neutral-800 flex flex-col items-center space-y-2">
              <Landmark className="text-[#10B981]" size={28} />
              <span className="block text-[10px] font-bold text-neutral-200 uppercase tracking-wider font-sans">
                Kabul Engineering Union
              </span>
              <span className="text-[9px] text-neutral-500 font-mono">Active Standing member</span>
            </div>

            <div className="p-4 bg-neutral-900 rounded-xl border border-neutral-800 flex flex-col items-center space-y-2">
              <Shield className="text-[#10B981]" size={28} />
              <span className="block text-[10px] font-bold text-neutral-200 uppercase tracking-wider font-sans">
                ISO 9001:2026 Quality
              </span>
              <span className="text-[9px] text-neutral-500 font-mono">Materials certified</span>
            </div>

            <div className="p-4 bg-neutral-900 rounded-xl border border-neutral-800 flex flex-col items-center space-y-2">
              <Compass className="text-[#10B981]" size={28} />
              <span className="block text-[10px] font-bold text-neutral-200 uppercase tracking-wider font-sans">
                Geo-Seismic Vetted
              </span>
              <span className="text-[9px] text-neutral-500 font-mono">Ductility Checked</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
