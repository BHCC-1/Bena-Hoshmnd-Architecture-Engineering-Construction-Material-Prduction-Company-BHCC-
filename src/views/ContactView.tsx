import React, { useState } from "react";
import { useWebsite } from "../context/WebsiteContext";
import { MapPin, Phone, Mail, Clock, Send, Sparkles, ChevronDown, HelpCircle, FileCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const ContactView: React.FC = () => {
  const { content } = useWebsite();
  
  // Local states for contact form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Structural/Architectural Design");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  // FAQ Accordion state
  const [activeFAQId, setActiveFAQId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    // Simulate sending an engineering docket proposal
    setIsSent(true);
    setName("");
    setEmail("");
    setMessage("");
    setTimeout(() => {
      setIsSent(false);
    }, 6000);
  };

  const toggleFAQDetails = (id: string) => {
    setActiveFAQId(activeFAQId === id ? null : id);
  };

  return (
    <div id="contact-view-wrapper" className="max-w-7xl mx-auto px-5 md:px-10 py-12 pb-20 font-sans text-left">
      
      {/* 1. SECTOR TITLE */}
      <section id="contact-header" className="space-y-4 pt-10">
        <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase block font-bold">
          ✦ Direct Corporate Headquarters Coordinates ✦
        </span>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase sm:leading-tight">
          BHCC CIVIL & RAW MATERIALS BID DESK
        </h1>
        <p className="text-xs md:text-sm text-neutral-400 max-w-3xl leading-relaxed">
          Submit customized architectural blueprint plans, structural design tenders, or precast concrete material volume bids. Our senior engineering office reviews submissions and responds within 24 hours.
        </p>
      </section>

      {/* 2. DUAL COL GRID: Form vs Coordinates */}
      <section id="contact-core" className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12 items-start animate-fade-in">
        {/* Left: Contact form with visual states */}
        <div id="contact-form-section" className="bg-neutral-900 border border-neutral-800 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-neutral-100 uppercase tracking-wider">
              BHCC Telemetry Console
            </h3>
            <p className="text-xs text-neutral-500 font-mono">
              Direct proposal server stream • Free tender submission
            </p>
          </div>

          {!isSent ? (
            <form id="contact-page-form" onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-neutral-400">Company / Rep Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Eng. Karim Alokozay"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-neutral-100 placeholder-neutral-705 focus:outline-none focus:border-[#10B981]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-neutral-400">Direct Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="karim@kabul-builds.af"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-neutral-100 placeholder-neutral-705 focus:outline-none focus:border-[#10B981]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-neutral-400">Primary Sector Subject</label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-2.5 py-2 text-xs text-neutral-100 focus:outline-none focus:border-[#10B981] cursor-pointer"
                >
                  <option value="Structural/Architectural Design">Structural/Architectural Design</option>
                  <option value="Concrete Material Supply Bidding">Concrete Material Supply Bidding</option>
                  <option value="Heavy Civil Foundations & Geo-Seismic Tenders">Heavy Civil Foundations & Geo-Seismic Tenders</option>
                  <option value="Joint Venture Infrastructure Proposal">Joint Venture Infrastructure Proposal</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-neutral-400">Discussion Brief / Specs Sheet</label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Detail your development location, target structural timeline, aggregate blocks specification, or geotechnical soil load parameters..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-xs text-neutral-100 placeholder-neutral-705 focus:outline-none focus:border-[#10B981] resize-none"
                />
              </div>

              <div className="flex justify-between items-center pt-2">
                <div className="flex items-center gap-1.5 text-[9px] text-neutral-500 font-mono">
                  <HelpCircle size={10} className="text-emerald-500" />
                  <span>Seismic safety verified</span>
                </div>
                <button
                  id="btn-contact-dispatch"
                  type="submit"
                  className="bg-[#059669] hover:bg-[#10B981] text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center gap-1.5 transition-all active:scale-95"
                >
                  <Send size={12} />
                  <span>Dispatch Proposal</span>
                </button>
              </div>
            </form>
          ) : (
            <div id="contact-success-stage" className="py-12 text-center space-y-6">
              <div className="w-14 h-14 bg-emerald-500/10 text-[#10B981] rounded-full flex items-center justify-center mx-auto animate-pulse">
                <Sparkles size={28} />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold uppercase text-neutral-100 tracking-wider">
                  Proposal Logged Successfully
                </h4>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                  Thank you. Your blueprint specifications have bypassed general waiting lines and landed directly on Eng. Bena's desk for architectural appraisal.
                </p>
                <p className="text-[10px] text-neutral-600 font-mono">
                  Verifying composite telemetry... Confirmation stream established.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right: Coordinates info and Map Visual */}
        <div className="space-y-8 select-text">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-5 bg-neutral-900/40 rounded-2xl border border-neutral-800 flex items-start gap-4">
              <MapPin size={20} className="text-[#10B981] shrink-0" />
              <div className="space-y-1">
                <span className="block text-[10px] uppercase font-mono text-neutral-500">Corporate Offices Address</span>
                <strong className="block text-xs text-neutral-200">{content.contact.address}</strong>
              </div>
            </div>

            <div className="p-5 bg-neutral-900/40 rounded-2xl border border-neutral-800 flex items-start gap-4">
              <Clock size={20} className="text-[#10B981] shrink-0" />
              <div className="space-y-1">
                <span className="block text-[10px] uppercase font-mono text-[#10B981]">HQ Hours</span>
                <strong className="block text-xs text-neutral-200">{content.contact.businessHours}</strong>
              </div>
            </div>

            <div className="p-5 bg-neutral-900/40 rounded-2xl border border-neutral-800 flex items-start gap-4">
              <Phone size={20} className="text-[#10B981] shrink-0" />
              <div className="space-y-1">
                <span className="block text-[10px] uppercase font-mono text-neutral-500">Corporate Boardroom direct</span>
                <strong className="block text-xs text-neutral-200">{content.contact.phone}</strong>
              </div>
            </div>

            <div className="p-5 bg-neutral-900/40 rounded-2xl border border-neutral-800 flex items-start gap-4">
              <Mail size={20} className="text-[#10B981] shrink-0" />
              <div className="space-y-1">
                <span className="block text-[10px] uppercase font-mono text-neutral-500">Email Telegram</span>
                <strong className="block text-xs text-neutral-200 underline">{content.contact.email}</strong>
              </div>
            </div>
          </div>

          {/* High-end map visualization */}
          <div className="space-y-3">
            <span className="block text-[10px] uppercase font-mono font-bold tracking-widest text-neutral-400">
              BHCC Headquarters Map (Kota Sangi, Kabul)
            </span>
            <div className="aspect-video relative rounded-3xl overflow-hidden border border-neutral-800 bg-neutral-950 flex items-center justify-center">
              <img
                src={content.contact.mapPlaceholderUrl}
                alt="Kota Sangi Kabul Coordinates Grid Map"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-60 filter grayscale"
              />
              <div className="absolute inset-0 bg-linear-to-b from-transparent to-neutral-950/80 pointer-events-none" />
              
              {/* Pulsing focal pin */}
              <div className="absolute flex flex-col items-center">
                <span className="w-5 h-5 bg-[#10B981] rounded-full animate-ping opacity-70" />
                <span className="w-3.5 h-3.5 bg-neutral-950 border-3 border-[#10B981] rounded-full relative z-10" />
                <div className="bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1 text-[8px] font-mono whitespace-nowrap mt-2 text-white">
                  BHCC HQ: 5TH FLOOR, YASINI CENTER
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ ACCORDION SECTION */}
      <section id="contact-faqs" className="mt-24 space-y-10">
        <div className="text-center space-y-1">
          <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase font-bold block">
            ✦ General Engineering Queries Ledger ✦
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-100 uppercase">
            TECHNICAL & TECTONIC FAQS
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {content.faqs.map((faq) => {
            const isOpened = activeFAQId === faq.id;

            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="bg-neutral-900 border border-neutral-800/80 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  id={`btn-faq-title-${faq.id}`}
                  onClick={() => toggleFAQDetails(faq.id)}
                  className="w-full py-4.5 px-6 text-left hover:text-[#10B981] flex justify-between items-center transition-colors cursor-pointer select-none focus:outline-none"
                >
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-200">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-neutral-500 transition-transform duration-300 shrink-0 ${
                      isOpened ? "rotate-180 text-[#10B981]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpened && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden bg-neutral-950 border-t border-neutral-800"
                    >
                      <div className="p-6 text-xs text-neutral-400 leading-relaxed font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
