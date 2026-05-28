/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { CMSContent, Destination, ServiceItem, BlogPost, Inquiry, DestinationCategory, BlogPostStatus } from "../types/website";
import { DEFAULT_CMS_CONTENT } from "../data/defaultCMSContent";

export type ViewType = "home" | "about" | "destinations" | "services" | "blog" | "contact" | "admin";

interface WebsiteContextProps {
  content: CMSContent;
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  activeDestinationDetailId: string | null;
  setActiveDestinationDetailId: (id: string | null) => void;
  activeBlogPostId: string | null;
  setActiveBlogPostId: (id: string | null) => void;
  bookingInquiryDestinationId: string | null;
  setBookingInquiryDestinationId: (id: string | null) => void;
  newsletterPopupVisible: boolean;
  setNewsletterPopupVisible: (visible: boolean) => void;
  cookieConsentAccepted: boolean;
  acceptCookieConsent: () => void;
  themeMode: "light" | "dark";
  toggleThemeMode: () => void;
  isAuthenticated: boolean;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  
  // CMS Update Functions
  updateHero: (heroData: CMSContent["hero"]) => void;
  updateTheme: (themeData: CMSContent["theme"]) => void;
  updateSEO: (seoData: Partial<CMSContent["seo"]>) => void;
  updateSocial: (socialData: CMSContent["social"]) => void;
  updateContact: (contactData: CMSContent["contact"]) => void;
  
  // Destination Management
  addDestination: (dest: Omit<Destination, "id">) => void;
  updateDestination: (dest: Destination) => void;
  deleteDestination: (id: string) => void;
  
  // Service Management
  addService: (service: Omit<ServiceItem, "id">) => void;
  updateService: (service: ServiceItem) => void;
  deleteService: (id: string) => void;
  
  // Blog Management
  addBlogPost: (post: Omit<BlogPost, "id" | "comments" | "date">) => void;
  updateBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
  addBlogComment: (postId: string, comment: { author: string; email: string; content: string }) => void;
  
  // Form Actions & Logs
  submitInquiry: (inquiryData: Omit<Inquiry, "id" | "status" | "submittedAt">) => boolean;
  updateInquiryStatus: (id: string, status: Inquiry["status"]) => void;
  deleteInquiry: (id: string) => void;
  subscribeNewsletter: (email: string) => { success: boolean; message: string };
  deleteSubscriber: (id: string) => void;
  
  // General System State Customizations
  setMaintenanceMode: (enabled: boolean) => void;
  setComingSoonMode: (enabled: boolean) => void;
  resetToDefaults: () => void;
}

const WebsiteContext = createContext<WebsiteContextProps | undefined>(undefined);

const LOCAL_STORAGE_KEY = "worldclass_cms_state";

export const WebsiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<CMSContent>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Ensure we load Bena Hoshmand's data, not the old WorldClass travel agency cache!
        if (parsed.seo && (parsed.seo.metaTitle.includes("Bena") || parsed.seo.metaTitle.includes("BHCC"))) {
          // Migrate/update Najibullah Yasini's testimonial to Engineer Elyas Suhrabi if found
          if (parsed.testimonials && Array.isArray(parsed.testimonials)) {
            parsed.testimonials = parsed.testimonials.map((t: any) => {
              if (t.name === "Najibullah Yasini" || t.id === "test-1" || t.name === "Engineer Elyas Suhrabi" || t.name === "ENG. ELYAS SUHRABI") {
                return {
                  ...t,
                  id: "test-1",
                  name: "ENG. ELYAS SUHRABI",
                  role: "Urban Planning Engineer & Consultant",
                  avatarUrl: "/src/assets/images/elyas_suhrabi_authentic_1779943845617.png",
                  feedback: "As an Urban Planning Engineer graduated from Kabul Polytechnic University (Class of 2024) with more than 1.5 years of experience in this field, I can verify that BHCC's structural blocks and seismic engineering set the absolute gold standard for safety in Kabul.",
                  email: "elyassuhrabi16@gmail.com",
                  phone: "+93774120275"
                };
              }
              return t;
            });
          }
          return parsed;
        } else {
          // Clear cached old travel state to display brand new Bena Hoshmand instantly
          localStorage.removeItem(LOCAL_STORAGE_KEY);
        }
      }
    } catch (e) {
      console.error("Failed to load CMS from local storage:", e);
    }
    return DEFAULT_CMS_CONTENT;
  });

  const [currentView, setCurrentView] = useState<ViewType>("home");
  const [activeDestinationDetailId, setActiveDestinationDetailId] = useState<string | null>(null);
  const [activeBlogPostId, setActiveBlogPostId] = useState<string | null>(null);
  const [bookingInquiryDestinationId, setBookingInquiryDestinationId] = useState<string | null>(null);
  const [newsletterPopupVisible, setNewsletterPopupVisible] = useState(false);
  const [cookieConsentAccepted, setCookieConsentAccepted] = useState(() => {
    return localStorage.getItem("worldclass_cookies_accepted") === "true";
  });
  const [themeMode, setThemeMode] = useState<"light" | "dark">("dark"); // Default luxurious dark mood
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem("worldclass_admin_authed") === "true";
  });

  // Save changes to local storage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(content));
  }, [content]);

  // Show newsletter popup after 3 seconds on first load if they haven't closed or subscribed
  useEffect(() => {
    const subscribed = localStorage.getItem("worldclass_newsletter_subscribed") === "true";
    const closed = sessionStorage.getItem("worldclass_newsletter_closed") === "true";
    if (!subscribed && !closed) {
      const timer = setTimeout(() => {
        setNewsletterPopupVisible(true);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Set visual primary color variable dynamically in DOM
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary-accent", content.theme.primaryColor);
    
    // Apply appropriate font-family styling
    if (content.theme.fontPreset === "Serif") {
      root.style.setProperty("--font-accent", "'Playfair Display', serif");
    } else if (content.theme.fontPreset === "Modern") {
      root.style.setProperty("--font-accent", "'Space Grotesk', sans-serif");
    } else if (content.theme.fontPreset === "Technical") {
      root.style.setProperty("--font-accent", "'JetBrains Mono', monospace");
    } else {
      root.style.setProperty("--font-accent", "system-ui, sans-serif");
    }
    
    // Smooth scrolling & buttons shapes classes are computed on elements
  }, [content.theme]);

  // Handle dark / light mode body tags
  useEffect(() => {
    const body = document.body;
    if (themeMode === "dark") {
      body.classList.add("dark", "bg-neutral-950", "text-neutral-100");
      body.classList.remove("bg-white", "text-neutral-900");
    } else {
      body.classList.add("bg-neutral-50", "text-neutral-900");
      body.classList.remove("dark", "bg-neutral-950", "text-neutral-100");
    }
  }, [themeMode]);

  const toggleThemeMode = () => {
    setThemeMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const acceptCookieConsent = () => {
    localStorage.setItem("worldclass_cookies_accepted", "true");
    setCookieConsentAccepted(true);
  };

  const loginAdmin = (password: string) => {
    // Simple authentication-ready system with pre-configured developer door
    if (password === "admin" || password === "worldclass2026") {
      sessionStorage.setItem("worldclass_admin_authed", "true");
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    sessionStorage.removeItem("worldclass_admin_authed");
    setIsAuthenticated(false);
  };

  // Automated Real-time SEO Scoring engine!
  const calculateSEOScore = (seo: CMSContent["seo"], destinations: Destination[], posts: BlogPost[]): number => {
    let score = 50; // Base score
    
    // Title length evaluation (ideal is between 40 and 70 characters)
    const titleLen = seo.metaTitle.length;
    if (titleLen > 40 && titleLen < 70) score += 15;
    else if (titleLen > 10) score += 5;

    // Meta description evaluation (ideal is between 120 and 160 characters)
    const descLen = seo.metaDescription.length;
    if (descLen > 110 && descLen < 170) score += 15;
    else if (descLen > 30) score += 5;

    // At least 4 focus keywords
    const keywordCount = seo.keywords.split(",").filter(k => k.trim().length > 2).length;
    if (keywordCount >= 5) score += 10;
    else if (keywordCount >= 2) score += 5;

    // Images configured
    if (seo.ogImage.startsWith("http")) score += 5;

    // Content volume (more destinations and posts means better indexes!)
    if (destinations.length >= 5) score += 3;
    if (posts.length >= 3) score += 2;

    return Math.min(100, score);
  };

  // Helpers to update content packages
  const updateHero = (hero: CMSContent["hero"]) => {
    setContent((prev) => ({ ...prev, hero }));
  };

  const updateTheme = (theme: CMSContent["theme"]) => {
    setContent((prev) => ({ ...prev, theme }));
  };

  const updateSEO = (seoData: Partial<CMSContent["seo"]>) => {
    setContent((prev) => {
      const updatedSEO = { ...prev.seo, ...seoData };
      const score = calculateSEOScore(updatedSEO, prev.destinations, prev.posts);
      return {
        ...prev,
        seo: { ...updatedSEO, score }
      };
    });
  };

  const updateSocial = (social: CMSContent["social"]) => {
    setContent((prev) => ({ ...prev, social }));
  };

  const updateContact = (contact: CMSContent["contact"]) => {
    setContent((prev) => ({ ...prev, contact }));
  };

  // Destination actions
  const addDestination = (dest: Omit<Destination, "id">) => {
    setContent((prev) => {
      const newDest: Destination = {
        ...dest,
        id: `dest-${Date.now()}`
      };
      const updatedDestinations = [newDest, ...prev.destinations];
      return {
        ...prev,
        destinations: updatedDestinations,
        seo: { ...prev.seo, score: calculateSEOScore(prev.seo, updatedDestinations, prev.posts) }
      };
    });
  };

  const updateDestination = (dest: Destination) => {
    setContent((prev) => ({
      ...prev,
      destinations: prev.destinations.map((d) => (d.id === dest.id ? dest : d))
    }));
  };

  const deleteDestination = (id: string) => {
    setContent((prev) => {
      const updatedDestinations = prev.destinations.filter((d) => d.id !== id);
      return {
        ...prev,
        destinations: updatedDestinations,
        seo: { ...prev.seo, score: calculateSEOScore(prev.seo, updatedDestinations, prev.posts) }
      };
    });
  };

  // Service actions
  const addService = (service: Omit<ServiceItem, "id">) => {
    setContent((prev) => ({
      ...prev,
      services: [
        ...prev.services,
        { ...service, id: `serv-${Date.now()}` }
      ]
    }));
  };

  const updateService = (service: ServiceItem) => {
    setContent((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === service.id ? service : s))
    }));
  };

  const deleteService = (id: string) => {
    setContent((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id)
    }));
  };

  // Blog actions
  const addBlogPost = (post: Omit<BlogPost, "id" | "comments" | "date">) => {
    setContent((prev) => {
      const newPost: BlogPost = {
        ...post,
        id: `post-${Date.now()}`,
        date: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric"
        }),
        comments: []
      };
      const updatedPosts = [newPost, ...prev.posts];
      return {
        ...prev,
        posts: updatedPosts,
        seo: { ...prev.seo, score: calculateSEOScore(prev.seo, prev.destinations, updatedPosts) }
      };
    });
  };

  const updateBlogPost = (post: BlogPost) => {
    setContent((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === post.id ? post : p))
    }));
  };

  const deleteBlogPost = (id: string) => {
    setContent((prev) => {
      const updatedPosts = prev.posts.filter((p) => p.id !== id);
      return {
        ...prev,
        posts: updatedPosts,
        seo: { ...prev.seo, score: calculateSEOScore(prev.seo, prev.destinations, updatedPosts) }
      };
    });
  };

  const addBlogComment = (postId: string, comment: { author: string; email: string; content: string }) => {
    setContent((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => {
        if (p.id !== postId) return p;
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: `c-${Date.now()}`,
              author: comment.author,
              email: comment.email,
              content: comment.content,
              date: new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric"
              })
            }
          ]
        };
      })
    }));
  };

  // Booking & Newsletter forms submissions
  const submitInquiry = (inquiry: Omit<Inquiry, "id" | "status" | "submittedAt">) => {
    setContent((prev) => ({
      ...prev,
      inquiries: [
        {
          ...inquiry,
          id: `inq-${Date.now()}`,
          status: "Pending",
          submittedAt: new Date().toISOString()
        },
        ...prev.inquiries
      ]
    }));
    return true;
  };

  const updateInquiryStatus = (id: string, status: Inquiry["status"]) => {
    setContent((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    }));
  };

  const deleteInquiry = (id: string) => {
    setContent((prev) => ({
      ...prev,
      inquiries: prev.inquiries.filter((inq) => inq.id !== id)
    }));
  };

  const subscribeNewsletter = (email: string) => {
    const isAlreadySubscribed = content.subscribers.some((s) => s.email.toLowerCase() === email.toLowerCase());
    if (isAlreadySubscribed) {
      return { success: false, message: "This email sequence is already connected to our travel desk." };
    }
    
    setContent((p) => ({
      ...p,
      subscribers: [
        ...p.subscribers,
        {
          id: `sub-${Date.now()}`,
          email,
          subscribedAt: new Date().toISOString()
        }
      ]
    }));
    localStorage.setItem("worldclass_newsletter_subscribed", "true");
    return { success: true, message: "Welcome to Elite Escapes. Your luxury briefing has been initialized." };
  };

  const deleteSubscriber = (id: string) => {
    setContent((prev) => ({
      ...prev,
      subscribers: prev.subscribers.filter((s) => s.id !== id)
    }));
  };

  const setMaintenanceMode = (enabled: boolean) => {
    setContent((prev) => ({ ...prev, maintenanceMode: enabled }));
  };

  const setComingSoonMode = (enabled: boolean) => {
    setContent((prev) => ({ ...prev, comingSoonMode: enabled }));
  };

  const resetToDefaults = () => {
    if (window.confirm("Restore entire site content back to original luxury default presets? This wipes local custom edits.")) {
      setContent(DEFAULT_CMS_CONTENT);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      setCurrentView("home");
      setActiveDestinationDetailId(null);
      setActiveBlogPostId(null);
    }
  };

  return (
    <WebsiteContext.Provider
      value={{
        content,
        currentView,
        setCurrentView,
        activeDestinationDetailId,
        setActiveDestinationDetailId,
        activeBlogPostId,
        setActiveBlogPostId,
        bookingInquiryDestinationId,
        setBookingInquiryDestinationId,
        newsletterPopupVisible,
        setNewsletterPopupVisible,
        cookieConsentAccepted,
        acceptCookieConsent,
        themeMode,
        toggleThemeMode,
        isAuthenticated,
        loginAdmin,
        logoutAdmin,
        updateHero,
        updateTheme,
        updateSEO,
        updateSocial,
        updateContact,
        addDestination,
        updateDestination,
        deleteDestination,
        addService,
        updateService,
        deleteService,
        addBlogPost,
        updateBlogPost,
        deleteBlogPost,
        addBlogComment,
        submitInquiry,
        updateInquiryStatus,
        deleteInquiry,
        subscribeNewsletter,
        deleteSubscriber,
        setMaintenanceMode,
        setComingSoonMode,
        resetToDefaults
      }}
    >
      {children}
    </WebsiteContext.Provider>
  );
};

export const useWebsite = () => {
  const context = useContext(WebsiteContext);
  if (!context) {
    throw new Error("useWebsite must be used within a WebsiteProvider");
  }
  return context;
};
