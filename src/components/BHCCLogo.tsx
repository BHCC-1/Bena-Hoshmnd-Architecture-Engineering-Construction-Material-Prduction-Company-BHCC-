/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";

interface BHCCLogoProps {
  size?: number;
  animated?: boolean;
  showText?: boolean;
  theme?: "light" | "dark" | "full-color";
}

export const BHCCLogo: React.FC<BHCCLogoProps> = ({
  size = 64,
  animated = false,
  showText = true,
  theme = "full-color"
}) => {
  // Color configuration
  const config = {
    ringLight: "stroke-emerald-300",
    ringDark: "stroke-emerald-800",
    goldAccent: "#10B981", // Emerald/Green accent representing sustainable architecture
    blueBuilding: "#2563EB", // Rich construction structural steel blue
    yellowBuilding: "#F59E0B", // Structural golden masonry yellow
    craneColor: "#4B5563", // Industrial graphite grey
    roadColor: "#1F2937", // Slate asphalt road grey
    textColor: theme === "light" ? "text-neutral-950" : "text-white",
    subTextColor: theme === "light" ? "text-emerald-700" : "text-emerald-400"
  };

  // SVGs Animations Configuration
  const ringVariants = {
    hidden: { pathLength: 0, rotate: -90, opacity: 0 },
    visible: { 
      pathLength: 1, 
      rotate: 0, 
      opacity: 1,
      transition: { duration: 1.5, ease: "easeOut" } 
    }
  };

  const buildingVariants = {
    hidden: { scaleY: 0, opacity: 0, originY: 1 },
    visible: (customDelay: number) => ({
      scaleY: 1,
      opacity: 1,
      transition: { delay: customDelay, duration: 1.2, ease: "backOut" }
    })
  };

  const elementVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (customDelay: number) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: customDelay, duration: 1, ease: "easeOut" }
    })
  };

  const roadVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { delay: 0.3, duration: 1.2, ease: "easeInOut" }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 font-sans select-none">
      {/* The Styled Round Logo Stamp */}
      <svg
        id="bhcc-svg-logo"
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* Definition gradients */}
        <defs>
          <linearGradient id="lhRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" /> {/* Emerald */}
            <stop offset="100%" stopColor="#34d399" /> {/* Light Mint */}
          </linearGradient>
          <linearGradient id="rhRingGrad" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0B2853" /> {/* Royal Navy */}
            <stop offset="100%" stopColor="#2563eb" /> {/* Vivid Structural Blue */}
          </linearGradient>
          <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#f0fdf4" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient background circular glow */}
        <circle cx="100" cy="100" r="95" fill="url(#bgGlow)" />

        {/* Outer Ring Border - Two intertwined sweeps representing modern construction precision */}
        <motion.circle
          cx="100"
          cy="100"
          r="92"
          stroke="url(#lhRingGrad)"
          strokeWidth="4"
          strokeLinecap="round"
          variants={animated ? ringVariants : undefined}
          initial={animated ? "hidden" : "visible"}
          animate="visible"
        />
        <motion.circle
          cx="100"
          cy="100"
          r="86"
          stroke="url(#rhRingGrad)"
          strokeWidth="1.5"
          strokeDasharray="8 6"
          className="opacity-60"
          variants={animated ? ringVariants : undefined}
          initial={animated ? "hidden" : "visible"}
          animate="visible"
        />

        {/* PERSPECTIVE ROAD (Ground layer) */}
        <g id="road-layer">
          {/* Main asphalt structure */}
          <motion.path
            d="M 50 145 L 85 92 L 115 92 L 150 145 Z"
            fill="#1E293B"
            className="opacity-95"
            variants={animated ? roadVariants : undefined}
            initial={animated ? "hidden" : "visible"}
            animate="visible"
          />
          {/* Side grass borders */}
          <motion.path
            d="M 45 145 L 50 145 L 85 92 L 82 92 Z"
            fill="#34d399"
          />
          <motion.path
            d="M 155 145 L 150 145 L 115 92 L 118 92 Z"
            fill="#34d399"
          />
          {/* White dashed lane marks in perspective */}
          <motion.path
            d="M 97 94 L 97 104 M 98 109 L 98 123 M 100 128 L 100 143"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            variants={animated ? roadVariants : undefined}
            initial={animated ? "hidden" : "visible"}
            animate="visible"
          />
        </g>

        {/* CRANE & MACHINERY LAYER (Background construction elements) */}
        <g id="crane-machinery-layer">
          {/* Tower Crane Vertical Mast */}
          <motion.line
            x1="122" y1="92" x2="122" y2="52"
            stroke="#475569"
            strokeWidth="3.5"
            variants={animated ? elementVariants : undefined}
            initial={animated ? "hidden" : "visible"}
            animate="visible"
            custom={0.4}
          />
          {/* Crane Jib (Horizontal arm) */}
          <motion.line
            x1="142" y1="52" x2="102" y2="52"
            stroke="#475569"
            strokeWidth="2.5"
            variants={animated ? elementVariants : undefined}
            initial={animated ? "hidden" : "visible"}
            animate="visible"
            custom={0.6}
          />
          {/* Crane counter-weight */}
          <motion.rect
            x="133" y="49" width="7" height="6"
            fill="#F59E0B"
            variants={animated ? elementVariants : undefined}
            initial={animated ? "hidden" : "visible"}
            animate="visible"
            custom={0.7}
          />
          {/* Crane hook cable hanging down */}
          <motion.path
            d="M 110 52 L 110 74 L 108 76"
            stroke="#94A3B8"
            strokeWidth="1.2"
            variants={animated ? elementVariants : undefined}
            initial={animated ? "hidden" : "visible"}
            animate="visible"
            custom={0.8}
          />
        </g>

        {/* BLUE MODERN SKYSCRAPER (Left Side) */}
        <motion.g
          id="blue-skyscraper"
          variants={animated ? buildingVariants : undefined}
          initial={animated ? "hidden" : "visible"}
          animate="visible"
          custom={0.5}
        >
          {/* Main 3d building frame */}
          <polygon points="56,128 56,80 82,75 82,128" fill="#1E40AF" />
          <polygon points="82,75 96,80 96,128 82,128" fill="#3B82F6" />
          {/* Building roof caps */}
          <polygon points="56,80 82,75 96,80 82,82" fill="#60A5FA" />
          
          {/* High-contrast window lines */}
          <line x1="62" y1="88" x2="76" y2="85" stroke="#ffffff" strokeWidth="1.5" className="opacity-90" />
          <line x1="62" y1="95" x2="76" y2="92" stroke="#ffffff" strokeWidth="1.5" className="opacity-90" />
          <line x1="62" y1="102" x2="76" y2="99" stroke="#ffffff" strokeWidth="1.5" className="opacity-90" />
          <line x1="62" y1="110" x2="76" y2="107" stroke="#ffffff" strokeWidth="1.5" className="opacity-90" />
          <line x1="62" y1="117" x2="76" y2="114" stroke="#ffffff" strokeWidth="1.5" className="opacity-90" />

          <line x1="86" y1="88" x2="92" y2="90" stroke="#ffffff" strokeWidth="1.5" className="opacity-90" />
          <line x1="86" y1="95" x2="92" y2="97" stroke="#ffffff" strokeWidth="1.5" className="opacity-90" />
          <line x1="86" y1="102" x2="92" y2="104" stroke="#ffffff" strokeWidth="1.5" className="opacity-90" />
          <line x1="86" y1="110" x2="92" y2="112" stroke="#ffffff" strokeWidth="1.5" className="opacity-90" />
          <line x1="86" y1="117" x2="92" y2="119" stroke="#ffffff" strokeWidth="1.5" className="opacity-90" />
        </motion.g>

        {/* GOLD/YELLOW TECHNICAL STRUCTURE/BUILDING (Right Side) */}
        <motion.g
          id="yellow-building"
          variants={animated ? buildingVariants : undefined}
          initial={animated ? "hidden" : "visible"}
          animate="visible"
          custom={0.7}
        >
          {/* Stepped structural block */}
          <polygon points="122,128 122,88 138,82 138,128" fill="#B45309" />
          <polygon points="138,82 152,85 152,128 138,128" fill="#F59E0B" />
          {/* Low building expansion block */}
          <polygon points="104,128 104,112 122,112 122,128" fill="#D97706" />
          <polygon points="122,112 122,128 104,128" fill="#F59E0B" className="opacity-40" />
          
          {/* Window dots */}
          <circle cx="128" cy="94" r="1.5" fill="#ffffff" />
          <circle cx="134" cy="92" r="1.5" fill="#ffffff" />
          <circle cx="128" cy="102" r="1.5" fill="#ffffff" />
          <circle cx="134" cy="100" r="1.5" fill="#ffffff" />
          <circle cx="128" cy="110" r="1.5" fill="#ffffff" />
          <circle cx="134" cy="108" r="1.5" fill="#ffffff" />
          <circle cx="128" cy="118" r="1.5" fill="#ffffff" />
          <circle cx="134" cy="116" r="1.5" fill="#ffffff" />
          
          {/* Low block windows */}
          <rect x="109" y="117" width="5" height="5" fill="#ffffff" rx="0.5" />
        </motion.g>

        {/* INDUSTRIAL PRODUCTION SILO / MILL (Construction Materials - Center background) */}
        <motion.g
          id="production-silo"
          variants={animated ? elementVariants : undefined}
          initial={animated ? "hidden" : "visible"}
          animate="visible"
          custom={0.9}
        >
          {/* Storage Silo Cylinder */}
          <rect x="100" y="80" width="12" height="24" fill="#64748B" rx="1" />
          <path d="M 100 80 Q 106 72 112 80 Z" fill="#475569" />
          {/* Metal ladder lines */}
          <line x1="110" y1="82" x2="110" y2="102" stroke="#ffffff" strokeWidth="0.8" className="opacity-70" />
        </motion.g>

        {/* REVEALING ACCENT SPARKLE OR STAR */}
        <motion.path
          d="M 100 40 L 102 46 L 108 48 L 102 50 L 100 56 L 98 50 L 92 48 L 98 46 Z"
          fill="#34d399"
          variants={animated ? elementVariants : undefined}
          initial={animated ? "hidden" : "visible"}
          animate="visible"
          custom={1.1}
        />
      </svg>

      {/* Corporate Labeling (if enabled) */}
      {showText && (
        <div className="text-center">
          <motion.h1
            id="brand-acronym"
            className={`text-2xl font-black tracking-wider uppercase ${config.textColor}`}
            initial={animated ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <span className="text-emerald-500">BH</span>
            <span className="text-blue-500">C</span>
            <span className="text-neutral-500">C</span>
          </motion.h1>

          <motion.div
            id="brand-legal-label"
            className="mt-1 space-y-0.5 text-center leading-tight max-w-xs"
            initial={animated ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#10B981]">
              Bena Hoshmand
            </p>
            <p className={`text-[8px] tracking-wider uppercase font-medium ${theme === "light" ? "text-neutral-500" : "text-neutral-400"}`}>
              Architecture, Engineering & Construction
            </p>
            <p className="text-[7.5px] uppercase tracking-widest text-emerald-500 font-semibold italic">
              Material Production Company
            </p>
          </motion.div>
        </div>
      )}
    </div>
  );
};

interface LogoIntroRevealProps {
  onComplete: () => void;
}

export const LogoIntroReveal: React.FC<LogoIntroRevealProps> = ({ onComplete }) => {
  return (
    <motion.div
      id="motion-logo-reveal-container"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      {/* Abstract light green atmospheric dynamic sweep behind the logo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_0%,transparent_70%)]" />
      
      {/* Clean high-contrast grid pattern simulating blueprint sketch lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: "radial-gradient(#10b981 1px, transparent 1px), linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }} />

      <div className="relative text-center flex flex-col items-center justify-center p-8 max-w-md w-full">
        {/* Rounded physical support mount representing construction base */}
        <motion.div
          id="intro-brand-logo-frame"
          className="bg-neutral-50 p-8 rounded-3xl border border-emerald-100 shadow-2xl flex flex-col items-center justify-center h-72 w-72 mb-8 relative transition-all duration-300"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Animated SVG */}
          <BHCCLogo size={144} animated={true} showText={false} theme="light" />
        </motion.div>

        {/* Corporate Titles sliding in gracefully */}
        <div className="overflow-hidden h-28 flex flex-col items-center justify-start space-y-1">
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <h2 id="motion-letters-acronym" className="text-3xl font-black uppercase tracking-widest text-neutral-900">
              <span className="text-[#10B981]">BENA</span> HOSHMAND
            </h2>
            <h3 className="text-xs uppercase tracking-widest text-emerald-700 font-bold mt-1">
              Architecture & Engineering
            </h3>
            <p className="text-[10px] uppercase tracking-wider text-neutral-500 mt-1 max-w-xs leading-normal">
              Construction Material Production Company
            </p>
          </motion.div>
        </div>

        {/* Visual progress bar matching material loading states */}
        <div id="loading-meter" className="w-48 h-[2px] bg-neutral-100 rounded-full mt-6 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-linear-to-r from-emerald-400 to-green-600 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 3.5, ease: "easeInOut" }}
            onAnimationComplete={onComplete}
          />
        </div>
        
        <motion.p
          id="loading-label"
          className="text-[9px] font-mono tracking-widest text-emerald-600 font-semibold uppercase mt-2.5 animate-pulse"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          INITIALIZING PROJECT BLUEPRINTS...
        </motion.p>
      </div>

      {/* Bottom Legal Notice */}
      <div className="absolute bottom-6 text-center text-[9px] font-mono tracking-widest text-neutral-400 uppercase">
        BHCC Corp. • KOTA SANGI, KABUL • EST. 2012
      </div>
    </motion.div>
  );
};
