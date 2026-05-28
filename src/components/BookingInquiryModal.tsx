/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useWebsite } from "../context/WebsiteContext";
import { X, Calendar, Users, FileText, CheckCircle2, Shield } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const BookingInquiryModal: React.FC = () => {
  const { bookingInquiryDestinationId, setBookingInquiryDestinationId, content, submitInquiry } = useWebsite();
  
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [guestsCount, setGuestsCount] = useState(2);
  const [notes, setNotes] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedDestObj = content.destinations.find(d => d.id === bookingInquiryDestinationId);

  // Auto-populate some sample dates if empty
  useEffect(() => {
    if (bookingInquiryDestinationId) {
      const futureDate = new Date();
      futureDate.setMonth(futureDate.getMonth() + 3);
      setTravelDate(futureDate.toISOString().split("T")[0]);
      setIsSuccess(false);
      // Clean inputs
      setFullName("");
      setEmail("");
      setPhone("");
      setNotes("");
    }
  }, [bookingInquiryDestinationId]);

  if (!bookingInquiryDestinationId) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    const worked = submitInquiry({
      fullName,
      email,
      phone,
      destinationId: bookingInquiryDestinationId,
      travelDate,
      guestsCount,
      notes
    });

    if (worked) {
      setIsSuccess(true);
    }
  };

  return (
    <AnimatePresence>
      <div id="booking-modal-overlay" className="fixed inset-0 bg-neutral-950/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
        <motion.div
          id="booking-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className={`w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl relative border border-neutral-800 ${
            content.theme.fontPreset === "Serif" ? "font-serif" : "font-sans"
          } bg-neutral-900 text-neutral-100`}
        >
          {/* Header Bar */}
          <div className="bg-linear-to-r from-neutral-900 to-neutral-950 px-6 py-4 flex items-center justify-between border-b border-neutral-800">
            <div>
              <h3 className="text-lg font-bold text-neutral-100 uppercase tracking-wider">
                Bespoke Voyage Consultation
              </h3>
              <p className="text-xs text-neutral-500 font-mono">
                Initiating planning sequence • Free validation
              </p>
            </div>
            <button
              id="btn-close-booking-modal"
              onClick={() => setBookingInquiryDestinationId(null)}
              className="p-1.5 rounded-lg hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="p-6">
            {!isSuccess ? (
              <form id="booking-inquiry-form" onSubmit={handleSubmit} className="space-y-4">
                {/* Showcase selected target package */}
                {selectedDestObj && (
                  <div className="p-3 bg-neutral-950 border border-neutral-800/80 rounded-xl flex items-center gap-4">
                    <img
                      src={selectedDestObj.imageUrl}
                      alt={selectedDestObj.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-12 object-cover rounded-lg"
                    />
                    <div>
                      <span className="text-[10px] tracking-widest text-[var(--primary-accent)] uppercase font-mono">
                        Target Itinerary
                      </span>
                      <h4 className="font-bold text-sm text-neutral-200">
                        {selectedDestObj.title} ({selectedDestObj.country})
                      </h4>
                      <p className="text-xs text-neutral-500">
                        {selectedDestObj.durationDays} Days • Guided by local specialists
                      </p>
                    </div>
                  </div>
                )}

                {/* Grid inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 font-mono">
                      Full Name
                    </label>
                    <input
                      id="inq-input-name"
                      type="text"
                      required
                      placeholder="Sebastian Vance"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-neutral-100 focus:outline-none focus:border-[var(--primary-accent)]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 font-mono">
                      Email Address
                    </label>
                    <input
                      id="inq-input-email"
                      type="email"
                      required
                      placeholder="vance@heritage.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-neutral-100 focus:outline-none focus:border-[var(--primary-accent)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 font-mono">
                      Direct Phone
                    </label>
                    <input
                      id="inq-input-phone"
                      type="tel"
                      placeholder="+1 (212) 555-0100"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-neutral-100 focus:outline-none focus:border-[var(--primary-accent)]"
                    />
                  </div>

                  {/* Date Input */}
                  <div className="space-y-1">
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-1">
                      <Calendar size={12} /> Target Departure Date
                    </label>
                    <input
                      id="inq-input-date"
                      type="date"
                      required
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-neutral-100 focus:outline-none focus:border-[var(--primary-accent)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-1">
                      <Users size={12} /> Number of Guests
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 4, 6, 8].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setGuestsCount(num)}
                          className={`flex-1 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200 cursor-pointer ${
                            guestsCount === num
                              ? "bg-[var(--primary-accent)] text-neutral-950 border-[var(--primary-accent)] font-bold"
                              : "border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white"
                          }`}
                        >
                          {num === 8 ? "8+" : num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-1">
                      <Shield size={12} className="text-emerald-500" /> Concierge Escort
                    </label>
                    <div className="p-2 border border-neutral-800 bg-neutral-950 rounded-lg flex items-center justify-between">
                      <span className="text-xs text-neutral-400 font-sans">Strictly private guides</span>
                      <span className="text-[10px] bg-emerald-500/15 text-emerald-400 font-bold uppercase rounded px-1.5 py-0.5 tracking-wider font-mono">
                        Active
                      </span>
                    </div>
                  </div>
                </div>

                {/* Large Text Area */}
                <div className="space-y-1">
                  <label className="block text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-1">
                    <FileText size={12} /> Bespoke Preferences & Special Requests
                  </label>
                  <textarea
                    id="inq-input-notes"
                    rows={3}
                    placeholder="E.g., Special dietary guidelines, physical mobility limits, preferred private pilot specs, or desire for specific vineyards..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-sm text-neutral-100 focus:outline-none focus:border-[var(--primary-accent)] placeholder-neutral-600 resize-none"
                  />
                </div>

                <button
                  id="btn-submit-inquiry"
                  type="submit"
                  className="w-full py-3 rounded-lg text-sm bg-[var(--primary-accent)] hover:brightness-110 active:scale-[0.98] transition-all text-neutral-950 font-bold uppercase tracking-widest mt-4 cursor-pointer"
                >
                  Request Elite Direct Booking
                </button>
              </form>
            ) : (
              /* Success Stage */
              <div id="booking-success-message" className="text-center py-10 space-y-6">
                <div className="w-16 h-16 bg-amber-500/15 text-[var(--primary-accent)] rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 size={40} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold tracking-wide uppercase text-neutral-100">
                    Consultation Scheduled
                  </h4>
                  <p className="text-sm text-neutral-400 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-neutral-200">{fullName}</strong>. Your request under the name <strong className="font-mono text-[var(--primary-accent)]">WC-{Math.floor(Date.now() / 10000).toString().slice(-5)}</strong> is secured.
                  </p>
                  <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                    Our private regional director will review your notes and contact you via <strong className="text-neutral-300">{email}</strong> within two business hours to customize the flight tracks.
                  </p>
                </div>
                
                <div className="pt-4">
                  <button
                    id="btn-close-booking-success"
                    onClick={() => setBookingInquiryDestinationId(null)}
                    className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 font-bold text-xs uppercase tracking-widest rounded-lg cursor-pointer"
                  >
                    Return to Explorer
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
