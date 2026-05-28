/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useWebsite, ViewType } from "../context/WebsiteContext";
import { Menu, X, Sun, Moon, ShieldAlert, Settings, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BHCCLogo } from "./BHCCLogo";

export const Header: React.FC = () => {
  const { currentView, setCurrentView, themeMode, toggleThemeMode, content, isAuthenticated } = useWebsite();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track window scroll to switch border styles on Header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks: { label: string; view: ViewType }[] = [
    { label: "Home", view: "home" },
    { label: "About BHCC", view: "about" },
    { label: "Our Projects", view: "destinations" },
    { label: "Materials & Wings", view: "services" },
    { label: "Engineering Journal", view: "blog" },
    { label: "Contact Desk", view: "contact" },
  ];

  const handleNav = (view: ViewType) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeAccent = "text-[var(--primary-accent)]";

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md shadow-md py-2 border-b border-emerald-100/30"
          : "bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xs py-4 border-b border-neutral-200/20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">
        {/* Elegant Brand Logo */}
        <button
          id="btn-nav-logo"
          onClick={() => handleNav("home")}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
        >
          <div className="shrink-0 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1">
            <BHCCLogo size={42} showText={false} animated={false} theme="light" />
          </div>
          <div>
            <span className="block text-lg font-black tracking-wider uppercase font-sans text-neutral-900 dark:text-neutral-100">
              BHCC
            </span>
            <span className="block text-[8px] tracking-widest uppercase text-emerald-600 font-mono font-bold leading-tight">
              BENA HOSHMAND CORP.
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.view}
              id={`nav-link-${link.view}`}
              onClick={() => handleNav(link.view)}
              className={`relative text-sm tracking-widest uppercase transition-colors py-1 cursor-pointer font-sans ${
                currentView === link.view
                  ? `${activeAccent} font-semibold`
                  : "text-neutral-700 dark:text-neutral-300 hover:text-[var(--primary-accent)] dark:hover:text-[var(--primary-accent)]"
              }`}
            >
              {link.label}
              {currentView === link.view && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--primary-accent)] rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Actions (Mode Toggle, Admin Access, Mobile Toggle) */}
        <div className="flex items-center gap-3">
          {/* Light/Dark mode switcher */}
          <button
            id="btn-theme-toggle"
            onClick={toggleThemeMode}
            className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800/80 transition-colors text-neutral-700 dark:text-neutral-300 cursor-pointer"
            title="Toggle Theme style"
          >
            {themeMode === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          {/* Admin Station Trigger */}
          <button
            id="btn-admin-panel"
            onClick={() => handleNav("admin")}
            className={`flex items-center gap-1 px-4 py-2 rounded-full border text-xs tracking-widest uppercase font-mono transition-all duration-300 cursor-pointer ${
              currentView === "admin"
                ? "bg-[var(--primary-accent)] text-neutral-950 border-[var(--primary-accent)] font-bold"
                : "border-neutral-300 dark:border-neutral-700 hover:border-[var(--primary-accent)] text-neutral-700 dark:text-neutral-300 hover:text-[var(--primary-accent)]"
            }`}
          >
            <Settings size={13} className={currentView === "admin" ? "animate-spin" : ""} />
            <span>Admin</span>
            {isAuthenticated && (
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block animate-ping" />
            )}
          </button>

          {/* Mobile Hamburguer Menu Button */}
          <button
            id="btn-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-neutral-700 dark:text-neutral-100 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slide-Out */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-neutral-900 border-b border-neutral-800 shadow-xl z-50 overflow-hidden flex flex-col md:hidden py-5"
          >
            <div className="flex flex-col px-6 gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.view}
                  id={`m-nav-link-${link.view}`}
                  onClick={() => handleNav(link.view)}
                  className={`text-left text-base tracking-widest uppercase py-2 border-b border-neutral-800/50 cursor-pointer font-sans flex items-center justify-between ${
                    currentView === link.view ? "text-[var(--primary-accent)] font-bold" : "text-neutral-200"
                  }`}
                >
                  <span>{link.label}</span>
                  {currentView === link.view && <Sparkles size={14} className="text-[var(--primary-accent)]" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
