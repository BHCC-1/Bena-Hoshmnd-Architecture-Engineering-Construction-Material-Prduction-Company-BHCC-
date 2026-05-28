import React, { useState } from "react";
import { useWebsite } from "../context/WebsiteContext";
import { HardHat, Building, Truck, ShieldCheck, CheckCircle, Award, Layout, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const ServicesView: React.FC = () => {
  const { content, setBookingInquiryDestinationId } = useWebsite();
  const [activeExpandedId, setActiveExpandedId] = useState<string | null>(null);

  // Return corresponding visual icon for standard services mapped to construction tools
  const getIcon = (iconName: string, colorClass: string) => {
    const props = { className: colorClass, size: 28 };
    switch (iconName) {
      case "Plane":
        return <HardHat {...props} />;
      case "Hotel":
        return <Building {...props} />;
      case "FileCheck":
        return <Truck {...props} />;
      case "ShieldAlert":
        return <ShieldCheck {...props} />;
      default:
        return <Layout {...props} />;
    }
  };

  const colors = [
    "text-[#10B981] bg-emerald-500/10 border-emerald-500/20",
    "text-amber-400 bg-amber-500/10 border-amber-500/20",
    "text-blue-400 bg-blue-500/10 border-blue-500/20",
    "text-rose-400 bg-rose-500/10 border-rose-500/20"
  ];

  return (
    <div id="services-view-container" className="max-w-7xl mx-auto px-5 md:px-10 py-12 pb-20 font-sans text-left">
      
      {/* Page Title */}
      <section id="services-title" className="space-y-4 pt-10">
        <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase block font-bold">
          ✦ Premium Architecture, Materials & Civil Engineering ✦
        </span>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase sm:leading-tight">
          BHCC OPERATIONAL WINGS
        </h1>
        <p className="text-xs md:text-sm text-neutral-400 max-w-3xl leading-relaxed">
          We operate dual core divisions: heavy civil structural contracting and automated precast concrete and block manufacturing at our Kabul plant. Explore our specialities below.
        </p>
      </section>

      {/* Services Cards Grid Layout */}
      <section id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 pt-12">
        {content.services.map((serv, index) => {
          const isExpanded = activeExpandedId === serv.id;
          const tone = colors[index % colors.length];

          // Map categories visually to match the engineering context
          const translateCategoryBadge = (cat: string) => {
            switch (cat) {
              case "Transportation":
                return "Civil Engineering";
              case "Accommodation":
                return "Architectural BIM";
              case "Visa":
                return "Materials Plant";
              case "Specialty":
                return "Quality Vows";
              default:
                return cat;
            }
          };

          return (
            <div
              key={serv.id}
              id={`service-card-${serv.id}`}
              className="bg-neutral-900/60 p-6 rounded-2xl border border-neutral-800 flex flex-col justify-between hover:border-[#10B981]/40 transition-all duration-300 shadow-lg relative"
            >
              <div className="space-y-4">
                {/* Heading indicator */}
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-xl border ${tone.split(" ")[1]} ${tone.split(" ")[2]}`}>
                    {getIcon(serv.icon, tone.split(" ")[0])}
                  </div>
                  <span className="text-[9px] bg-neutral-950 font-mono text-neutral-400 border border-neutral-800 rounded px-2.5 py-0.5 select-none font-bold">
                    {translateCategoryBadge(serv.category)}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-neutral-100">{serv.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{serv.description}</p>

                {/* Expanded specifications */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden space-y-3 pt-4 border-t border-neutral-800"
                    >
                      <h4 className="text-[10px] uppercase font-mono tracking-widest text-[#10B981] font-bold">
                        BHCC Execution Parameters:
                      </h4>
                      <ul className="space-y-2">
                        {serv.detailedPoints.map((point, pIndex) => (
                          <li key={pIndex} className="flex gap-2 text-xs text-neutral-300 leading-normal">
                            <CheckCircle size={13} className="text-[#10B981] mt-0.5 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Interaction Row */}
              <div className="flex gap-2.5 items-center justify-between pt-6 border-t border-neutral-900/80 mt-6 font-mono text-xs">
                <span className="text-neutral-550 text-[10px] uppercase tracking-normal font-bold">{serv.pricePlaceholder}</span>
                <div className="flex gap-2">
                  <button
                    id={`btn-expand-service-${serv.id}`}
                    onClick={() => setActiveExpandedId(isExpanded ? null : serv.id)}
                    className="p-2 border border-neutral-800 rounded-lg text-[10px] text-neutral-400 uppercase tracking-widest hover:text-white cursor-pointer transition-colors"
                  >
                    {isExpanded ? "Collapse Specs" : "Expand Specs"}
                  </button>
                  <button
                    id={`btn-service-consult-${serv.id}`}
                    onClick={() => {
                      const defaultDest = content.destinations[0]?.id || "";
                      setBookingInquiryDestinationId(defaultDest);
                    }}
                    className="px-4 py-2 bg-[#059669] hover:bg-[#10B981] text-white font-bold rounded-lg text-[10px] uppercase tracking-widest hover:brightness-110 cursor-pointer transition-all"
                  >
                    Consult Wing
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* EXTRA SUMMARY INFO BLOCK */}
      <section id="services-extra" className="mt-16 bg-neutral-900/40 p-10 rounded-3xl border border-neutral-800/80 max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-2.5">
          <Award className="text-[#10B981]" size={36} />
          <div className="text-left">
            <h3 className="text-lg font-bold text-neutral-100 uppercase tracking-wider">
              The Bena Hoshmand Quality Covenant
            </h3>
            <span className="text-[10px] text-neutral-500 font-mono block">AFGHANISTAN BUILDING BLUEPRINT STANDARD • SEISMIC LEVEL ZONE-A DUCTILITY</span>
          </div>
        </div>
        <p className="text-xs text-neutral-400 leading-relaxed font-sans text-left">
          At BHCC, our materials manufacturing plant in the Kabul Industrial Zone operates with fully automated dry-curing aggregate graders to supply up to 9,000 PSI precast concrete blocks, slabs, and columns directly to client project regions. Every architectural model is developed under BIM guidelines to withstand regional tectonic earthquakes. 
        </p>
      </section>

    </div>
  );
};
