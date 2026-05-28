import React, { useState } from "react";
import { useWebsite, ViewType } from "../context/WebsiteContext";
import { Mail, Phone, MapPin, Clock, ArrowUp, Send, Check } from "lucide-react";
import { motion } from "motion/react";
import { BHCCLogo } from "./BHCCLogo";

export const Footer: React.FC = () => {
  const { content, currentView, setCurrentView, subscribeNewsletter } = useWebsite();
  const [emailSub, setEmailSub] = useState("");
  const [subStatus, setSubStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const handleNav = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSub.trim()) return;

    const res = subscribeNewsletter(emailSub);
    if (res.success) {
      setSubStatus({ type: "success", msg: res.message });
      setEmailSub("");
    } else {
      setSubStatus({ type: "error", msg: res.message });
    }

    setTimeout(() => setSubStatus(null), 6000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="site-footer" className="bg-neutral-950 text-neutral-400 pt-20 pb-8 border-t border-emerald-950/40 font-sans">
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Company Column */}
        <div className="md:col-span-1 space-y-5">
          <div className="flex items-center gap-3 text-left">
            <BHCCLogo size={36} showText={false} animated={false} theme="light" />
            <span className="text-xl font-black tracking-widest text-[#10B981] uppercase font-sans">
              BHCC
            </span>
          </div>
          <p className="text-xs leading-relaxed text-neutral-500">
            Bena Hoshmnd Architecture, Engineering & Construction Material Production Company (BHCC) designs and builds enduring, anti-seismic residential, commercial, and industrial landmarks across Afghanistan since 2012.
          </p>
          <div className="flex items-center gap-3 pt-2">
            {/* Social icons */}
            {Object.entries(content.social).map(([platform, url]) => {
              if (!url) return null;
              return (
                <a
                  key={platform}
                  id={`social-link-${platform}`}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-500 hover:text-[var(--primary-accent)] hover:border-[var(--primary-accent)] transition-all duration-300"
                  title={platform}
                >
                  <span className="text-[10px] font-mono capitalize">{platform.slice(0, 2)}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-5">
          <h4 className="text-neutral-100 font-bold tracking-wider text-xs uppercase font-sans">
            Quick Directory
          </h4>
          <ul className="space-y-3 text-xs">
            <li>
              <button
                id="footer-nav-home"
                onClick={() => handleNav("home")}
                className="hover:text-[var(--primary-accent)] transition-colors cursor-pointer text-left"
              >
                Home Page
              </button>
            </li>
            <li>
              <button
                id="footer-nav-about"
                onClick={() => handleNav("about")}
                className="hover:text-[var(--primary-accent)] transition-colors cursor-pointer text-left"
              >
                About BHCC Company & Story
              </button>
            </li>
            <li>
              <button
                id="footer-nav-destinations"
                onClick={() => handleNav("destinations")}
                className="hover:text-[var(--primary-accent)] transition-colors cursor-pointer text-left"
              >
                Our Projects Portfolio
              </button>
            </li>
            <li>
              <button
                id="footer-nav-services"
                onClick={() => handleNav("services")}
                className="hover:text-[var(--primary-accent)] transition-colors cursor-pointer text-left"
              >
                Materials & Wings
              </button>
            </li>
            <li>
              <button
                id="footer-nav-blog"
                onClick={() => handleNav("blog")}
                className="hover:text-[var(--primary-accent)] transition-colors cursor-pointer text-left"
              >
                Engineering Journal
              </button>
            </li>
          </ul>
        </div>

        {/* Contacts Column */}
        <div className="space-y-5">
          <h4 className="text-neutral-100 font-bold tracking-wider text-xs uppercase font-sans">
            BHCC Corporate Desks
          </h4>
          <ul className="space-y-4 text-xs select-text leading-relaxed">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="text-[var(--primary-accent)] shrink-0 mt-0.5" />
              <span>{content.contact.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-[var(--primary-accent)] shrink-0" />
              <span>{content.contact.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-[var(--primary-accent)] shrink-0" />
              <a href={`mailto:${content.contact.email}`} className="hover:text-[var(--primary-accent)] hover:underline">
                {content.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2 text-neutral-500">
              <Clock size={15} className="text-neutral-600 shrink-0 mt-0.5" />
              <span>{content.contact.businessHours}</span>
            </li>
          </ul>
        </div>

        {/* Interactive Newsletter Column */}
        <div className="space-y-5">
          <h4 className="text-neutral-100 font-bold tracking-wider text-xs uppercase font-sans">
            BHCC Technical Newsletter
          </h4>
          <p className="text-xs text-neutral-500 leading-relaxed">
            Subscribe to receive corporate developments, seismic masonry whitepapers, precast concrete materials safety briefs, and municipal construction tender updates.
          </p>
          <form id="footer-newsletter-form" onSubmit={handleSubscribe} className="space-y-2">
            <div className="flex gap-2">
              <input
                id="input-footer-newsletter-email"
                type="email"
                required
                placeholder="tender@enterprise.com"
                value={emailSub}
                onChange={(e) => setEmailSub(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-neutral-100 focus:outline-none focus:border-[var(--primary-accent)] placeholder-neutral-600"
              />
              <button
                id="btn-footer-newsletter-submit"
                type="submit"
                className="bg-[var(--primary-accent)] text-neutral-950 font-bold rounded-lg px-3 flex items-center justify-center hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <Send size={15} />
              </button>
            </div>
            {subStatus && (
              <p
                id="lbl-newsletter-footer-status"
                className={`text-xs mt-1 ${subStatus.type === "success" ? "text-emerald-400 font-semibold" : "text-rose-400"}`}
              >
                {subStatus.msg}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Underline segment */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-5 text-[10px] text-neutral-600">
        <div className="flex items-center gap-1 select-none text-center md:text-left leading-relaxed">
          <span>&copy; {new Date().getFullYear()} Bena Hoshmnd Architecture, Engineering & Construction Material Production Company (BHCC).</span>
          <span className="hidden md:inline">Kota Sangi, Kabul. BH-grade structural safety benchmarks.</span>
        </div>
        
        <div className="flex gap-6">
          <button id="btn-privacy-policy" className="hover:underline hover:text-neutral-400 cursor-pointer text-left">
            Privacy Charter
          </button>
          <button id="btn-agency-terms" className="hover:underline hover:text-neutral-400 cursor-pointer text-left">
            Terms of Service
          </button>
          <button id="btn-system-sitemap" className="hover:underline hover:text-neutral-400 cursor-pointer text-left">
            Sitemap
          </button>
        </div>

        {/* Scroll To Top button */}
        <button
          id="btn-scroll-top"
          onClick={scrollToTop}
          className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center hover:bg-neutral-800 hover:text-[var(--primary-accent)] hover:border-[var(--primary-accent)] transition-all cursor-pointer"
          title="Scroll back to zenith"
        >
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
};
