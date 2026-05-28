/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { WebsiteProvider, useWebsite } from "./context/WebsiteContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { BookingInquiryModal } from "./components/BookingInquiryModal";
import { NewsletterPopup } from "./components/NewsletterPopup";
import { CookieConsent } from "./components/CookieConsent";
import { SpecialGates } from "./components/SpecialGates";
import { LogoIntroReveal } from "./components/BHCCLogo";
import { AnimatePresence, motion } from "motion/react";

// Views imports
import { HomeView } from "./views/HomeView";
import { AboutView } from "./views/AboutView";
import { DestinationsView } from "./views/DestinationsView";
import { ServicesView } from "./views/ServicesView";
import { BlogView } from "./views/BlogView";
import { ContactView } from "./views/ContactView";
import { AdminView } from "./views/AdminView";

function WebsiteAppContent() {
  const { currentView, content } = useWebsite();
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  // Route Lockouts: Maintenance / Coming Soon Gates (allows Admin bypass so they are always editable!)
  if (content.maintenanceMode && currentView !== "admin") {
    return <SpecialGates type="maintenance" />;
  }

  if (content.comingSoonMode && currentView !== "admin") {
    return <SpecialGates type="coming_soon" />;
  }

  // Switchboard Router
  const renderActiveView = () => {
    switch (currentView) {
      case "home":
        return <HomeView />;
      case "about":
        return <AboutView />;
      case "destinations":
        return <DestinationsView />;
      case "services":
        return <ServicesView />;
      case "blog":
        return <BlogView />;
      case "contact":
        return <ContactView />;
      case "admin":
        return <AdminView />;
      default:
        return <SpecialGates type="not_found" />;
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showIntro && (
          <LogoIntroReveal key="intro" onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col justify-between transition-colors duration-300">
        {/* Visual background atmospheric lights */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20 -z-10">
          <div className="absolute top-[-25%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-linear-to-tr from-[var(--primary-accent)] to-transparent filter blur-[150px]" />
          <div className="absolute bottom-[-25%] right-[-20%] w-[80vw] h-[80vw] rounded-full bg-linear-to-bl from-[var(--primary-accent)] to-transparent filter blur-[150px]" />
        </div>

        {/* Header and contents spacer */}
        <Header />
        
        <main className="flex-1 pt-24 sm:pt-28 pb-12">
          {renderActiveView()}
        </main>

        <Footer />

        {/* Modals & Sub-elements */}
        <BookingInquiryModal />
        <NewsletterPopup />
        <CookieConsent />
      </div>
    </>
  );
}

export default function App() {
  return (
    <WebsiteProvider>
      <WebsiteAppContent />
    </WebsiteProvider>
  );
}
