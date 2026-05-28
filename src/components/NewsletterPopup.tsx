/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useWebsite } from "../context/WebsiteContext";
import { X, Mail, Sparkles, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const NewsletterPopup: React.FC = () => {
  const { newsletterPopupVisible, setNewsletterPopupVisible, subscribeNewsletter } = useWebsite();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const handleClose = () => {
    setNewsletterPopupVisible(false);
    sessionStorage.setItem("worldclass_newsletter_closed", "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    const res = subscribeNewsletter(email);
    if (res.success) {
      setStatus({ type: "success", msg: res.message });
      setEmail("");
      setTimeout(() => {
        handleClose();
      }, 3500);
    } else {
      setStatus({ type: "error", msg: res.message });
    }
  };

  if (!newsletterPopupVisible) return null;

  return (
    <AnimatePresence>
      <div id="newsletter-popup-overlay" className="fixed inset-0 bg-neutral-950/80 backdrop-blur-xs z-55 flex items-center justify-center p-4">
        <motion.div
          id="newsletter-popup-container"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          className="bg-neutral-900 text-neutral-100 rounded-2xl overflow-hidden max-w-lg w-full border border-neutral-800 shadow-2xl relative font-sans"
        >
          {/* Visual banner */}
          <div className="h-44 bg-cover bg-center relative flex items-end p-6" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80')" }}>
            <div className="absolute inset-0 bg-linear-to-t from-neutral-900 via-neutral-900/40 to-black/30" />
            <button
              id="btn-close-newsletter-popup"
              onClick={handleClose}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-black/60 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
            <div className="relative z-10 space-y-1">
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 bg-amber-500/85 text-neutral-950 rounded flex items-center gap-1 w-max">
                <Sparkles size={10} /> Exclusive Launch Invitation
              </span>
              <h3 className="text-xl font-extrabold text-white tracking-tight uppercase">
                The Elite Travel Briefing
              </h3>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {status?.type !== "success" ? (
              <form id="newsletter-popup-form" onSubmit={handleSubmit} className="space-y-4">
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Join our tight inner-circle of global luxury travelers. Every Sunday, we distribute direct, objective reviews about newly selected alpine cabins, private skipper networks, and customized visa bypass pathways. <strong>Omit the noise.</strong>
                </p>

                <div className="space-y-2">
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 text-neutral-600" size={16} />
                    <input
                      id="newsletter-popup-input-email"
                      type="email"
                      required
                      placeholder="vance@heritage.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg pl-10 pr-4 py-2.5 text-xs text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-[var(--primary-accent)]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-neutral-500 font-mono">
                  <ShieldCheck size={12} className="text-emerald-500" />
                  <span>Verified 256-bit secure. No advertisements. One-click dismiss.</span>
                </div>

                <button
                  id="btn-newsletter-popup-submit"
                  type="submit"
                  className="w-full py-2.5 bg-[var(--primary-accent)] hover:brightness-110 active:scale-[0.98] transition-all rounded-lg text-xs font-bold uppercase tracking-widest text-neutral-950 cursor-pointer"
                >
                  Join Exclusive Briefing
                </button>
              </form>
            ) : (
              <div id="newsletter-popup-success" className="py-6 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <ShieldCheck size={28} />
                </div>
                <h4 className="text-lg font-bold uppercase text-neutral-100 tracking-wide">
                  Credentials Secured
                </h4>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto leading-relaxed">
                  {status.msg} We have dispatched your initialization newsletter.
                </p>
                <p className="text-[10px] text-neutral-600 font-mono">
                  Auto-dismissing window in 3 seconds...
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
