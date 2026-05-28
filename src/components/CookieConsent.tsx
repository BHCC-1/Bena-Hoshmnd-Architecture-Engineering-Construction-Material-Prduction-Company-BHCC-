/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useWebsite } from "../context/WebsiteContext";
import { ShieldAlert, Check } from "lucide-react";
import { motion } from "motion/react";

export const CookieConsent: React.FC = () => {
  const { cookieConsentAccepted, acceptCookieConsent, content } = useWebsite();

  if (cookieConsentAccepted) return null;

  return (
    <div
      id="cookie-consent-banner"
      className="fixed bottom-5 left-5 right-5 md:left-auto md:right-5 md:max-w-md z-40"
    >
      <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl shadow-2xl flex flex-col gap-3 font-sans max-sm:p-4">
        <div className="flex items-start gap-2.5">
          <ShieldAlert size={18} className="text-[var(--primary-accent)] shrink-0 mt-0.5" />
          <div>
            <span className="block text-xs font-bold text-neutral-100 uppercase tracking-wider">
              Privacy & Cookbooks Charter
            </span>
            <p className="text-xs text-neutral-400 mt-1 leading-normal">
              We collect cookie indicators to optimize your concierge experience, map visual components, and analyze metadata. No data is shared with third-party advertising grids.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2.5 pt-1">
          <button
            id="btn-decline-cookies"
            onClick={acceptCookieConsent}
            className="px-3 py-1.5 rounded-lg text-[10px] tracking-widest uppercase hover:text-white text-neutral-500 transition-colors cursor-pointer"
          >
            Refuse Tracking
          </button>
          <button
            id="btn-accept-cookies"
            onClick={acceptCookieConsent}
            className="bg-[var(--primary-accent)] hover:brightness-110 text-neutral-950 font-bold px-4 py-1.5 rounded-lg text-[10px] tracking-widest uppercase flex items-center gap-1 transition-all cursor-pointer"
          >
            <Check size={11} />
            <span>I Consent</span>
          </button>
        </div>
      </div>
    </div>
  );
};
