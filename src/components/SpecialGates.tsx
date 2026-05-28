/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useWebsite, ViewType } from "../context/WebsiteContext";
import { Compass, Sparkles, Send, ShieldAlert, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

interface SpecialGatesProps {
  type: "maintenance" | "coming_soon" | "not_found";
}

export const SpecialGates: React.FC<SpecialGatesProps> = ({ type }) => {
  const { subscribeNewsletter, setCurrentView, content } = useWebsite();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    const res = subscribeNewsletter(email);
    if (res.success) {
      setMsg({ type: "success", text: res.message });
      setEmail("");
    } else {
      setMsg({ type: "error", text: res.message });
    }
    setTimeout(() => setMsg(null), 5000);
  };

  const handleReturnHome = () => {
    setCurrentView("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (type === "maintenance") {
    /* ================= MAINTENANCE MODE TEMPLATE ================= */
    return (
      <div id="maintenance-gate-screen" className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center p-6 text-center font-sans select-none">
        <div className="max-w-md w-full p-8 border border-neutral-800 bg-neutral-900 rounded-3xl shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-amber-500/60" />
          
          <div className="w-14 h-14 bg-amber-500/10 text-[var(--primary-accent)] rounded-full flex items-center justify-center mx-auto animate-pulse">
            <ShieldAlert size={28} />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-[var(--primary-accent)] uppercase font-bold">
              ✦ System Gate: Active Maintenance ✦
            </span>
            <h1 className="text-2xl font-light uppercase tracking-wide text-white">
              RE-CHARTING ROUTE SYSTEMS
            </h1>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans">
              Our travel directors are currently uploading updated clifftop resort contracts and re-aligning direct private yacht coordinates. Our concierge logs will return to live service shortly.
            </p>
          </div>

          <form id="maintenance-subscribe" onSubmit={handleSubmit} className="space-y-2.5">
            <span className="block text-[9px] uppercase tracking-widest text-neutral-500 font-mono">
              Get direct telemetry when live
            </span>
            <div className="flex gap-2">
              <input
                id="maintenance-input-email"
                type="email"
                required
                placeholder="yours@gentleman.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-100 placeholder-neutral-700 focus:outline-none"
              />
              <button
                id="btn-maintenance-submit"
                type="submit"
                className="bg-neutral-100 text-neutral-950 hover:bg-neutral-200 transition-colors font-bold px-3.5 rounded-xl text-xs cursor-pointer flex items-center justify-center"
              >
                <Send size={12} />
              </button>
            </div>
            {msg && (
              <p className={`text-[10px] ${msg.type === "success" ? "text-amber-400" : "text-rose-400"}`}>
                {msg.text}
              </p>
            )}
          </form>

          <div className="pt-2 border-t border-neutral-850">
            <button
              id="btn-bypass-maintenance-admin"
              onClick={() => setCurrentView("admin")}
              className="text-[9px] font-mono hover:underline hover:text-white text-neutral-600 uppercase cursor-pointer"
            >
              Concierge direct bypass portal
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (type === "coming_soon") {
    /* ================= COMING SOON TEMPLATE ================= */
    return (
      <div id="coming-soon-gate-screen" className="min-h-screen bg-cover bg-center text-neutral-100 flex items-center justify-center p-6 text-center font-sans select-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80')" }}>
        <div className="absolute inset-0 bg-neutral-950/85" />
        
        <div className="relative z-10 max-w-lg w-full p-8 sm:p-10 border border-neutral-800 bg-neutral-900/40 backdrop-blur-md rounded-3xl shadow-2xl space-y-6">
          <div className="w-14 h-14 bg-amber-500/10 text-[var(--primary-accent)] rounded-full flex items-center justify-center mx-auto animate-bounce">
            <Compass size={28} className="animate-spin" style={{ animationDuration: "12s" }} />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-[var(--primary-accent)] uppercase font-bold">
              ✦ Incoming Autumn 2026 Series ✦
            </span>
            <h1 className="text-3xl font-light uppercase tracking-wide text-white leading-tight">
              THE NEXT SECTOR OF ESCAPE IS FORMING
            </h1>
            <p className="text-xs text-neutral-300 leading-relaxed max-w-sm mx-auto font-sans">
              We are finalizing secret partnerships across Patagonia snow forests and South Aegean private archipelagos. Active bookings dispatch begins on September 1st, 2026.
            </p>
          </div>

          {/* Dummy visual timer coordinates */}
          <div className="grid grid-cols-3 gap-2 py-4 border-y border-neutral-800 font-mono text-center">
            <div className="bg-neutral-950/85 p-3 rounded-xl border border-neutral-800">
              <strong className="block text-lg text-amber-400">96</strong>
              <span className="text-[8px] text-neutral-500 uppercase">SOLAR DAYS</span>
            </div>
            <div className="bg-neutral-950/85 p-3 rounded-xl border border-neutral-800">
              <strong className="block text-lg text-neutral-200">14</strong>
              <span className="text-[8px] text-neutral-500 uppercase">DECK HOURS</span>
            </div>
            <div className="bg-neutral-950/85 p-3 rounded-xl border border-neutral-800">
              <strong className="block text-lg text-amber-400">32</strong>
              <span className="text-[8px] text-neutral-500 uppercase">TACT SECONDS</span>
            </div>
          </div>

          <form id="coming-soon-subscribe" onSubmit={handleSubmit} className="space-y-2.5">
            <span className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono">
              Register to receive priority priority tickets
            </span>
            <div className="flex gap-2">
              <input
                id="coming-soon-input-email"
                type="email"
                required
                placeholder="yours@gentleman.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2.5 text-xs text-neutral-100 placeholder-neutral-700 focus:outline-none"
              />
              <button
                id="btn-coming-soon-submit"
                type="submit"
                className="bg-[var(--primary-accent)] text-neutral-950 hover:brightness-110 font-bold px-4 rounded-xl text-xs cursor-pointer flex items-center justify-center"
              >
                <Send size={12} />
              </button>
            </div>
            {msg && (
              <p className={`text-[10px] ${msg.type === "success" ? "text-amber-400 font-semibold" : "text-rose-450"}`}>
                {msg.text}
              </p>
            )}
          </form>

          <div className="pt-2">
            <button
              id="coming-soon-bypass-admin"
              onClick={() => setCurrentView("admin")}
              className="text-[9px] font-mono hover:underline hover:text-white text-neutral-600 uppercase cursor-pointer"
            >
              Concierge Admin Gate
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ================= 404 ERROR NOT FOUND PAGE ================= */
  return (
    <div id="not-found-gate-screen" className="max-w-md mx-auto py-28 px-5 font-sans text-center">
      <div className="p-8 border border-neutral-800 bg-neutral-900 rounded-3xl shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-rose-500/30" />
        
        <div className="w-14 h-14 bg-rose-500/10 text-rose-400 rounded-full flex items-center justify-center mx-auto">
          <span>⚇</span>
        </div>

        <div className="space-y-1.5">
          <span className="text-[9px] font-mono tracking-widest text-rose-400 uppercase font-bold block">
            — Error Code 404 —
          </span>
          <h1 className="text-xl font-bold uppercase tracking-wide text-neutral-100">
            Wandered off the Itinerary
          </h1>
          <p className="text-xs text-neutral-400 leading-relaxed font-sans">
            The coordinates you requested do not correlate to any vetted private residences or custom yacht docks in our active database registry index.
          </p>
        </div>

        <button
          id="btn-return-home-from-404"
          onClick={handleReturnHome}
          className="w-full bg-neutral-100 hover:bg-white text-neutral-950 font-bold uppercase py-2.5 rounded-xl text-xs tracking-widest cursor-pointer transition-colors flex items-center justify-center gap-1.5"
        >
          <ArrowLeft size={13} />
          <span>Return to Secured Port</span>
        </button>
      </div>
    </div>
  );
};
