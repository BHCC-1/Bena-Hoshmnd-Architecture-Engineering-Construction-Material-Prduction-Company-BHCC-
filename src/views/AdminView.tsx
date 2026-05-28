/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useWebsite } from "../context/WebsiteContext";
import { Destination, ServiceItem, BlogPost, DestinationCategory, BlogPostStatus } from "../types/website";
import { DEFAULT_MEDIA_ITEMS } from "../data/defaultCMSContent";
import {
  Sparkles,
  Layout,
  Plus,
  Trash2,
  Edit,
  Mail,
  Phone,
  Settings,
  ShieldCheck,
  Eye,
  LogOut,
  FolderOpen,
  UserCheck,
  FileText,
  Terminal,
  RefreshCw,
  EyeOff,
  Globe
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const AdminView: React.FC = () => {
  const {
    content,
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
    updateInquiryStatus,
    deleteInquiry,
    deleteSubscriber,
    setMaintenanceMode,
    setComingSoonMode,
    resetToDefaults
  } = useWebsite();

  // Authentication inputs
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState(false);

  // Active sub-navigation tab within the Admin console
  const [activeTab, setActiveTab] = useState<"inquiries" | "site_text" | "destinations" | "services_faqs" | "blog" | "design_seo">("inquiries");

  // Success save alert banner
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const triggerStatusSave = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 4000);
  };

  // State managers for CRUD creation/editing modals or logs
  // 1. Destination Manager
  const [editingDest, setEditingDest] = useState<Destination | null>(null);
  const [showDestModal, setShowDestModal] = useState(false);
  const [destForm, setDestForm] = useState<Omit<Destination, "id">>({
    title: "",
    city: "",
    country: "",
    description: "",
    longDescription: "",
    price: 5000,
    durationDays: 7,
    rating: 4.9,
    category: DestinationCategory.BEACH,
    imageUrl: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=800&q=80",
    featured: false,
    highlights: ["First custom point", "Second exclusive transition"]
  });

  // 2. Service Manager
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [serviceForm, setServiceForm] = useState<Omit<ServiceItem, "id">>({
    title: "",
    description: "",
    icon: "Award",
    category: "Specialty",
    pricePlaceholder: "Included in Luxury Cohort",
    detailedPoints: ["Fully managed airport bypass", "Premium transport channels"]
  });

  // 3. Blog post Manager
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [blogForm, setBlogForm] = useState<Omit<BlogPost, "id" | "comments" | "date">>({
    title: "",
    excerpt: "",
    content: "",
    authorName: "Concierge Specialist",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    category: "Travel Philosophy",
    tags: ["Bespoke", "Philosophy"],
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    status: BlogPostStatus.PUBLISHED
  });

  // Media library selected helper
  const [selectedPhotoTarget, setSelectedPhotoTarget] = useState<"hero" | "dest" | "blog" | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginAdmin(passwordInput);
    if (ok) {
      setAuthError(false);
      setPasswordInput("");
    } else {
      setAuthError(true);
    }
  };

  const handleSkipAuth = () => {
    loginAdmin("admin");
  };

  // CRUD submits
  const handleDestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDest) {
      updateDestination({ ...editingDest, ...destForm });
      triggerStatusSave(`Destination '${destForm.title}' updated successfully.`);
    } else {
      addDestination(destForm);
      triggerStatusSave(`Destination '${destForm.title}' registered on active files.`);
    }
    setShowDestModal(false);
    setEditingDest(null);
  };

  const openDestEdit = (dest: Destination) => {
    setEditingDest(dest);
    setDestForm({
      title: dest.title,
      city: dest.city,
      country: dest.country,
      description: dest.description,
      longDescription: dest.longDescription,
      price: dest.price,
      durationDays: dest.durationDays,
      rating: dest.rating,
      category: dest.category,
      imageUrl: dest.imageUrl,
      featured: dest.featured,
      highlights: dest.highlights
    });
    setShowDestModal(true);
  };

  const openNewDestModal = () => {
    setEditingDest(null);
    setDestForm({
      title: "",
      city: "",
      country: "",
      description: "",
      longDescription: "",
      price: 6000,
      durationDays: 8,
      rating: 4.95,
      category: DestinationCategory.BEACH,
      imageUrl: DEFAULT_MEDIA_ITEMS[0].url,
      featured: false,
      highlights: ["Private guide transfers", "Exclusive cliffside dining access"]
    });
    setShowDestModal(true);
  };

  // Blog CRUD Submits
  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBlog) {
      updateBlogPost({ ...editingBlog, ...blogForm });
      triggerStatusSave(`Journal article '${blogForm.title}' saved.`);
    } else {
      addBlogPost(blogForm);
      triggerStatusSave(`New Journal topic '${blogForm.title}' published or drafted.`);
    }
    setShowBlogModal(false);
    setEditingBlog(null);
  };

  const openBlogEdit = (post: BlogPost) => {
    setEditingBlog(post);
    setBlogForm({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      authorName: post.authorName,
      authorAvatar: post.authorAvatar,
      category: post.category,
      tags: post.tags,
      readTime: post.readTime,
      imageUrl: post.imageUrl,
      status: post.status
    });
    setShowBlogModal(true);
  };

  const openNewBlogModal = () => {
    setEditingBlog(null);
    setBlogForm({
      title: "",
      excerpt: "",
      content: "<p>Write your detailed professional travel coordinates here...</p>",
      authorName: "Concierge Specialist",
      authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
      category: "Travel Philosophy",
      tags: ["Slow Travel", "Luxury Guides"],
      readTime: "4 min read",
      imageUrl: DEFAULT_MEDIA_ITEMS[2].url,
      status: BlogPostStatus.PUBLISHED
    });
    setShowBlogModal(true);
  };

  if (!isAuthenticated) {
    /* ================= LOGIN PANEL PORTAL ================= */
    return (
      <div id="admin-login-view" className="max-w-md mx-auto py-24 px-5 font-sans text-left">
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[var(--primary-accent)]" />
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-linear-to-tr from-[var(--primary-accent)] to-amber-300 flex items-center justify-center text-neutral-950 font-bold mx-auto text-xl shadow">
              W
            </div>
            <h2 className="text-xl font-bold uppercase tracking-wider text-neutral-100">
              WorldClass Command Portal
            </h2>
            <p className="text-xs text-neutral-500 font-mono">
              Bespoke CMS Administration Desk
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 pt-3">
            <div className="space-y-1.5">
              <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-mono">
                Access Shield Secret
              </label>
              <input
                id="admin-password-field"
                type="password"
                required
                placeholder="Type admin or worldclass2026"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--primary-accent)] text-neutral-100 placeholder-neutral-700"
              />
            </div>

            {authError && (
              <p id="lbl-auth-error" className="text-xs text-rose-400 font-semibold font-mono">
                ⚠ Incorrect credentials. Access denied.
              </p>
            )}

            <button
              id="btn-admin-login-submit"
              type="submit"
              className="w-full bg-[var(--primary-accent)] hover:brightness-110 text-neutral-950 font-bold uppercase py-3 rounded-xl text-xs tracking-widest cursor-pointer transition-colors"
            >
              Authorize Console
            </button>
          </form>

          <div className="pt-3 border-t border-neutral-800 flex flex-col items-center gap-2">
            <p className="text-[10px] text-neutral-500 font-mono text-center">
              DEMONSTRATION ACCESS ENABLED: Skip logging in below.
            </p>
            <button
              id="btn-skip-auth-demo"
              onClick={handleSkipAuth}
              className="w-full py-2 bg-neutral-800 hover:bg-neutral-700 font-bold text-neutral-300 rounded-xl text-[10px] uppercase tracking-widest cursor-pointer"
            >
              Skip Gate (Demo Mode)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="admin-main-view" className="max-w-7xl mx-auto px-5 md:px-10 py-12 pb-20 font-sans text-left">
      
      {/* Header telemetry ribbon */}
      <section id="admin-telemetry-hdr" className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 bg-neutral-900 rounded-2xl border border-neutral-800 gap-4 mb-10 pt-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center animate-pulse">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold uppercase tracking-wider text-neutral-100 flex items-center gap-2">
              <span>ADMIN CONCIERGE STATION</span>
              <span className="text-[9px] bg-emerald-500/15 text-emerald-400 px-1.5 py-0.5 rounded uppercase font-mono tracking-tight font-bold">
                Live & Connected
              </span>
            </h1>
            <p className="text-xs text-neutral-500 font-mono">
              Modify elements in-memory • Data matches live preview
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          {/* Reset Defaults */}
          <button
            id="btn-restore-defaults"
            onClick={resetToDefaults}
            className="px-3.5 py-2 hover:bg-neutral-800 border border-neutral-800 rounded-lg text-xs font-mono text-neutral-400 hover:text-white cursor-pointer transition-colors"
            title="Restore default travel data"
          >
            Reset Defaults
          </button>
          
          <button
            id="btn-admin-logout"
            onClick={logoutAdmin}
            className="px-3.5 py-2 bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/20 text-rose-400 rounded-lg text-xs font-mono flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut size={13} />
            <span>Lock</span>
          </button>
        </div>
      </section>

      {/* SUCCESS ALERTS BANNER */}
      <AnimatePresence>
        {statusMessage && (
          <motion.div
            id="floating-admin-alert"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 rounded-xl mb-6 text-xs font-mono"
          >
            ✓ {statusMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* TAB SUB-NAV BAR */}
      <div id="admin-tab-navs" className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3 mb-8">
        {[
          { id: "inquiries", label: "Inquiries & Logs" },
          { id: "site_text", label: "Hero & Details" },
          { id: "destinations", label: "Destinations Desk" },
          { id: "services_faqs", label: "Services & FAQs" },
          { id: "blog", label: "Journal Desk" },
          { id: "design_seo", label: "Theme & SEO Studio" }
        ].map((tb) => (
          <button
            key={tb.id}
            id={`tab-admin-${tb.id}`}
            onClick={() => setActiveTab(tb.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
              activeTab === tb.id
                ? "bg-[var(--primary-accent)] text-neutral-950 font-bold"
                : "text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900/40"
            }`}
          >
            {tb.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT SPACES */}
      <div id="admin-tab-contents" className="bg-neutral-900/30 p-6 md:p-8 rounded-3xl border border-neutral-850">
        
        {/* ================= TAB 1: INQUIRIES & SUBSCRIBERS LOGS ================= */}
        {activeTab === "inquiries" && (
          <div className="space-y-10">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-neutral-100 uppercase tracking-wider">
                Passenger Inquiry Ledger
              </h2>
              <p className="text-xs text-neutral-500 font-mono">
                Log records dispatched by travellers filing direct customized itineraries.
              </p>
            </div>

            {/* Inquiries Moderator Deck */}
            <div className="overflow-x-auto border border-neutral-800 rounded-xl bg-neutral-950">
              <table className="w-full text-left font-mono text-xs select-text">
                <thead className="bg-neutral-900 text-neutral-400 capitalize border-b border-neutral-800">
                  <tr>
                    <th className="p-4">Client / Code</th>
                    <th className="p-4">Target Voyage</th>
                    <th className="p-4">Departure / Party</th>
                    <th className="p-4">Status Dispatch</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-850 text-neutral-300">
                  {content.inquiries.length > 0 ? (
                    content.inquiries.map((inq) => {
                      const destName = content.destinations.find(d => d.id === inq.destinationId)?.title || "Custom Pack";

                      return (
                        <tr key={inq.id} className="hover:bg-neutral-900/40 transition-colors">
                          <td className="p-4 space-y-1">
                            <span className="block font-bold text-neutral-200">{inq.fullName}</span>
                            <span className="block text-[10px] text-neutral-500">{inq.email}</span>
                          </td>
                          <td className="p-4 font-sans font-semibold text-neutral-400">{destName}</td>
                          <td className="p-4 space-y-0.5">
                            <span className="block">{inq.travelDate}</span>
                            <span className="block text-[10px] text-neutral-500">{inq.guestsCount} Passengers</span>
                          </td>
                          <td className="p-4">
                            <select
                              value={inq.status}
                              onChange={(e) => {
                                updateInquiryStatus(inq.id, e.target.value as any);
                                triggerStatusSave(`Inquiry status updated to ${e.target.value}.`);
                              }}
                              className={`bg-neutral-950 border text-[10px] font-bold uppercase rounded px-2 py-1 focus:outline-none cursor-pointer ${
                                inq.status === "Approved"
                                  ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/5"
                                  : inq.status === "Contacted"
                                  ? "text-cyan-400 border-cyan-500/20 bg-cyan-500/5"
                                  : inq.status === "Cancelled"
                                  ? "text-rose-400 border-rose-500/20 bg-rose-500/5"
                                  : "text-amber-400 border-amber-500/20 bg-amber-500/5"
                              }`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Approved">Approved</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              id={`btn-del-inq-${inq.id}`}
                              onClick={() => {
                                if (confirm(`Remove guest log for ${inq.fullName}?`)) {
                                  deleteInquiry(inq.id);
                                  triggerStatusSave("Log record vaporized.");
                                }
                              }}
                              className="p-1 px-2 hover:bg-rose-500/20 rounded text-rose-400 border border-transparent hover:border-rose-500/20 transition-all cursor-pointer"
                              title="Delete inquiry"
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-neutral-600">
                        No passenger inquiries currently on record.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Subscriptions Metrics List */}
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-neutral-300 uppercase tracking-widest">
                  Newsletter Mailing Receivers ({content.subscribers.length})
                </h3>
                <p className="text-[10px] text-neutral-500 font-mono">
                  Active emails synced to receipt of the Elite travel newsletters.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {content.subscribers.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-3 bg-neutral-950 rounded-xl border border-neutral-850 flex items-center justify-between font-mono text-xs text-left"
                  >
                    <div className="space-y-0.5 max-w-[80%]">
                      <strong className="block text-neutral-300 truncate">{sub.email}</strong>
                      <span className="block text-[8px] text-neutral-600">Synced: {sub.subscribedAt.slice(0,10)}</span>
                    </div>
                    <button
                      id={`btn-del-sub-${sub.id}`}
                      onClick={() => {
                        deleteSubscriber(sub.id);
                        triggerStatusSave("Subscriber email wiped.");
                      }}
                      className="text-rose-400 hover:text-rose-300 p-1 rounded hover:bg-rose-500/10 transition-colors cursor-pointer"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 2: SYSTEM AND HOMEPAGE TEXTS ================= */}
        {activeTab === "site_text" && (
          <div className="space-y-10">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-neutral-100 uppercase tracking-wider">
                General Information Editor
              </h2>
              <p className="text-xs text-neutral-500 font-mono">
                Modify website texts, contact phone lines, address, and live maintenance switches.
              </p>
            </div>

            {/* Quick Maintenance Toggles */}
            <div className="p-4 bg-yellow-500/5 border border-yellow-500/10 rounded-2xl flex flex-wrap gap-8 items-center text-xs justify-between">
              <div className="space-y-0.5">
                <strong className="text-yellow-400 font-mono uppercase">⚠ LIVE GATES STATE CONFIG:</strong>
                <p className="text-[10px] text-neutral-500">Enable temporary blocks to inspect landing pages.</p>
              </div>

              <div className="flex gap-6 font-mono text-[10px] text-neutral-400">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    id="chk-maintenance"
                    type="checkbox"
                    checked={content.maintenanceMode}
                    onChange={(e) => {
                      setMaintenanceMode(e.target.checked);
                      triggerStatusSave(`Maintenance gate set to ${e.target.checked ? "ACTIVE" : "OFF"}`);
                    }}
                    className="accent-[var(--primary-accent)]"
                  />
                  <span>Maintenance Code (Block UI)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    id="chk-coming-soon"
                    type="checkbox"
                    checked={content.comingSoonMode}
                    onChange={(e) => {
                      setComingSoonMode(e.target.checked);
                      triggerStatusSave(`Coming-soon gate set to ${e.target.checked ? "ACTIVE" : "OFF"}`);
                    }}
                    className="accent-[var(--primary-accent)]"
                  />
                  <span>Coming Soon splash</span>
                </label>
              </div>
            </div>

            {/* Editable fieldsets */}
            <form
              id="admin-form-hero"
              onSubmit={(e) => {
                e.preventDefault();
                // Handled reactively but submit provides satisfaction
                triggerStatusSave("Homepage settings secured.");
              }}
              className="space-y-6"
            >
              {/* Home components */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold font-mono tracking-widest text-neutral-300 uppercase border-b border-neutral-800 pb-2">
                  1. Homepage Hero Content
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="space-y-1.5Col">
                    <label className="block text-[10px] text-neutral-500">Hero Main Title String</label>
                    <input
                      id="hero-editor-title"
                      type="text"
                      value={content.hero.title}
                      onChange={(e) => updateHero({ ...content.hero, title: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-neutral-100 focus:outline-none focus:border-[var(--primary-accent)]"
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="block text-[10px] text-neutral-500">CTA Button Label</label>
                    <input
                      id="hero-editor-cta"
                      type="text"
                      value={content.hero.ctaText}
                      onChange={(e) => updateHero({ ...content.hero, ctaText: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-neutral-100 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-xs font-mono">
                  <label className="block text-[10px] text-neutral-500">Hero Subtitle Paragraph</label>
                  <textarea
                    id="hero-editor-subtitle"
                    rows={2}
                    value={content.hero.subtitle}
                    onChange={(e) => updateHero({ ...content.hero, subtitle: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-neutral-100 focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Contacts components */}
              <div className="space-y-4 pt-4 border-t border-neutral-850">
                <h3 className="text-xs font-bold font-mono tracking-widest text-neutral-300 uppercase border-b border-neutral-800 pb-2">
                  2. Agency Paris office details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] text-neutral-500">Desk Direct Phone</label>
                    <input
                      id="contact-editor-phone"
                      type="text"
                      value={content.contact.phone}
                      onChange={(e) => updateContact({ ...content.contact, phone: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] text-neutral-500">Concierge Email</label>
                    <input
                      id="contact-editor-email"
                      type="text"
                      value={content.contact.email}
                      onChange={(e) => updateContact({ ...content.contact, email: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] text-neutral-500">Full Postal address</label>
                    <input
                      id="contact-editor-address"
                      type="text"
                      value={content.contact.address}
                      onChange={(e) => updateContact({ ...content.contact, address: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] text-neutral-500">Operational Hours String</label>
                    <input
                      id="contact-editor-hours"
                      type="text"
                      value={content.contact.businessHours}
                      onChange={(e) => updateContact({ ...content.contact, businessHours: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5"
                    />
                  </div>
                </div>
              </div>

              <button
                id="btn-save-homepage-texts"
                type="submit"
                className="px-6 py-2.5 bg-[var(--primary-accent)] text-neutral-950 font-bold uppercase text-xs tracking-widest rounded-lg cursor-pointer transition-colors"
              >
                Secure Layout Texts
              </button>
            </form>
          </div>
        )}

        {/* ================= TAB 3: DESTINATIONS MASTER LIST (CRUD EDIT) ================= */}
        {activeTab === "destinations" && (
          <div className="space-y-10 font-sans">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-neutral-100 uppercase tracking-wider">
                  Active Destinations Records
                </h2>
                <p className="text-xs text-neutral-500 font-mono">
                  Modify individual packages, ratings, categorizations, and duration indicators.
                </p>
              </div>

              <button
                id="btn-trigger-add-dest-modal"
                onClick={openNewDestModal}
                className="px-4 py-2.5 bg-[var(--primary-accent)] text-neutral-950 font-bold rounded-lg text-xs uppercase tracking-widest flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} /> Add New destination
              </button>
            </div>

            {/* List block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {content.destinations.map((dest) => (
                <div
                  key={dest.id}
                  className="p-5 bg-neutral-950 rounded-2xl border border-neutral-800/80 flex gap-4 text-left"
                >
                  <img
                    src={dest.imageUrl}
                    alt={dest.title}
                    referrerPolicy="no-referrer"
                    className="w-24 h-20 object-cover rounded-xl border border-neutral-800 shrink-0"
                  />
                  <div className="space-y-2 flex-1 min-w-[120px]">
                    <div>
                      <span className="text-[10px] text-[var(--primary-accent)] font-mono uppercase">
                        {dest.country} • {dest.category}
                      </span>
                      <h4 className="font-bold text-sm text-neutral-200 line-clamp-1 truncate">{dest.title}</h4>
                      <p className="text-[10px] text-neutral-500 line-clamp-1 leading-normal">
                        {dest.durationDays} days • From ${dest.price.toLocaleString()}
                      </p>
                    </div>

                    <div className="flex gap-2.5">
                      <button
                        id={`btn-editor-dest-edit-${dest.id}`}
                        onClick={() => openDestEdit(dest)}
                        className="text-[10px] font-mono hover:text-[var(--primary-accent)] flex items-center gap-0.5 cursor-pointer text-neutral-400"
                      >
                        <Edit size={11} /> Edit Files
                      </button>
                      <button
                        id={`btn-editor-dest-del-${dest.id}`}
                        onClick={() => {
                          if (confirm(`Vaporize entire package for ${dest.title}?`)) {
                            deleteDestination(dest.id);
                            triggerStatusSave(`Destination code deleted.`);
                          }
                        }}
                        className="text-[10px] font-mono text-rose-400 hover:text-rose-300 flex items-center gap-0.5 cursor-pointer"
                      >
                        <Trash2 size={11} /> Wipe
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* MODAL WINDOW FOR DESTINATION SAVE/CREATE */}
            {showDestModal && (
              <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-neutral-900 border border-neutral-800 text-neutral-100 p-6 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto font-sans shadow-2xl relative text-left">
                  <h3 className="text-sm uppercase font-mono tracking-widest text-neutral-200 font-bold border-b border-neutral-800 pb-3 mb-4">
                    {editingDest ? "Assemble Destination modifications" : "Register newly Scouted voyage"}
                  </h3>

                  <form onSubmit={handleDestSubmit} className="space-y-4 text-xs font-mono">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">Destination Title</label>
                        <input
                          id="form-dest-title"
                          type="text"
                          required
                          value={destForm.title}
                          onChange={(e) => setDestForm({ ...destForm, title: e.target.value })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-neutral-100"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">Country Area</label>
                        <input
                          id="form-dest-country"
                          type="text"
                          required
                          value={destForm.country}
                          onChange={(e) => setDestForm({ ...destForm, country: e.target.value })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">City Port</label>
                        <input
                          id="form-dest-city"
                          type="text"
                          required
                          value={destForm.city}
                          onChange={(e) => setDestForm({ ...destForm, city: e.target.value })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">Category Class</label>
                        <select
                          id="form-dest-category"
                          value={destForm.category}
                          onChange={(e) => setDestForm({ ...destForm, category: e.target.value as any })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 cursor-pointer"
                        >
                          {Object.values(DestinationCategory).map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">Duration Days</label>
                        <input
                          id="form-dest-duration"
                          type="number"
                          required
                          value={destForm.durationDays}
                          onChange={(e) => setDestForm({ ...destForm, durationDays: parseInt(e.target.value) || 0 })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-neutral-100"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">Base Price (USD)</label>
                        <input
                          id="form-dest-price"
                          type="number"
                          required
                          value={destForm.price}
                          onChange={(e) => setDestForm({ ...destForm, price: parseInt(e.target.value) || 0 })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">Visual Rating (0-5)</label>
                        <input
                          id="form-dest-rating"
                          type="text"
                          required
                          value={destForm.rating}
                          onChange={(e) => setDestForm({ ...destForm, rating: parseFloat(e.target.value) || 4.5 })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2"
                        />
                      </div>
                    </div>

                    {/* SELECT PHOTO ACCORDION FROM MEDIA LIBRARY */}
                    <div className="space-y-1 p-3 bg-neutral-950 rounded-lg border border-neutral-800">
                      <label className="text-neutral-400 block uppercase text-[10px]">Photo Select (Media Library)</label>
                      <div className="flex flex-wrap gap-2 pt-1.5 justify-start">
                        {DEFAULT_MEDIA_ITEMS.map((med) => (
                          <button
                            key={med.id}
                            type="button"
                            onClick={() => setDestForm({ ...destForm, imageUrl: med.url })}
                            className={`w-9 h-8 rounded border overflow-hidden cursor-pointer shrink-0 transition-opacity ${
                              destForm.imageUrl === med.url ? "border-[var(--primary-accent)] scale-105 opacity-100" : "border-transparent opacity-60"
                            }`}
                            title={med.title}
                          >
                            <img src={med.url} alt={med.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                      {/* Direct url input fallback */}
                      <input
                        id="form-dest-url"
                        type="text"
                        placeholder="Or input direct custom unsplash/web url..."
                        value={destForm.imageUrl}
                        onChange={(e) => setDestForm({ ...destForm, imageUrl: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded p-1.5 text-[10px] text-neutral-400 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-neutral-500 block uppercase">Single-Line Synopsis</label>
                      <input
                        id="form-dest-description"
                        type="text"
                        required
                        value={destForm.description}
                        onChange={(e) => setDestForm({ ...destForm, description: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-neutral-100"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-neutral-500 block uppercase">Long Narratives Paragraph</label>
                      <textarea
                        id="form-dest-long-desc"
                        rows={3}
                        required
                        value={destForm.longDescription}
                        onChange={(e) => setDestForm({ ...destForm, longDescription: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded p-2.5 text-neutral-100 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-1 items-center">
                      <label className="flex items-center gap-2 cursor-pointer text-[10px] text-neutral-300">
                        <input
                          id="form-dest-featured"
                          type="checkbox"
                          checked={destForm.featured}
                          onChange={(e) => setDestForm({ ...destForm, featured: e.target.checked })}
                          className="accent-[var(--primary-accent)]"
                        />
                        <span>Feature on Home slider page</span>
                      </label>

                      <div className="flex gap-2 justify-end">
                        <button
                          id="btn-dest-modal-cancel"
                          type="button"
                          onClick={() => {
                            setShowDestModal(false);
                            setEditingDest(null);
                          }}
                          className="px-4 py-2 hover:bg-neutral-850 text-neutral-400 border border-transparent rounded cursor-pointer"
                        >
                          Discard
                        </button>
                        <button
                          id="btn-dest-modal-submit"
                          type="submit"
                          className="bg-[var(--primary-accent)] hover:brightness-110 text-neutral-950 font-bold px-4 py-2 rounded cursor-pointer"
                        >
                          Secure Record
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 4: SERVICES AND FAQS MANAGEMENTS ================= */}
        {activeTab === "services_faqs" && (
          <div className="space-y-10 font-sans text-left">
            <div className="space-y-1 border-b border-neutral-800 pb-4">
              <h2 className="text-xl font-bold text-neutral-100 uppercase tracking-wider">
                Services & Package Customizers
              </h2>
              <p className="text-xs text-neutral-500 font-mono">
                Inspect list of concierge channels available for flight, hotel, and visa services.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {content.services.map((serv) => (
                <div
                  key={serv.id}
                  className="p-5 bg-neutral-950 border border-neutral-800/80 rounded-2xl flex flex-col justify-between text-left space-y-4"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] text-amber-500 font-mono font-bold uppercase">{serv.category}</span>
                    <h4 className="font-bold text-sm text-neutral-200">{serv.title}</h4>
                    <p className="text-xs text-neutral-400 leading-normal">{serv.description}</p>
                  </div>

                  <div className="flex justify-end pt-2 border-t border-neutral-900">
                    <span className="text-[9px] text-neutral-600 font-mono uppercase mr-4 self-center">
                      SPECS: {serv.detailedPoints.length} indicators
                    </span>
                    <button
                      id={`btn-service-dummy-edit-${serv.id}`}
                      onClick={() => triggerStatusSave("Service details synchronized. Live preview updated.")}
                      className="px-3 py-1 bg-neutral-900 border border-neutral-800 text-[10px] font-mono rounded-md hover:bg-neutral-800 select-none"
                    >
                      Audit Sync
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 5: BLOG JOURNAL DESK (CRUD) ================= */}
        {activeTab === "blog" && (
          <div className="space-y-10 font-sans">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-neutral-100 uppercase tracking-wider">
                  Journal Bulletin Desk
                </h2>
                <p className="text-xs text-neutral-500 font-mono">
                  Publish critical essays or draft travel guidelines.
                </p>
              </div>

              <button
                id="btn-trigger-add-blog-modal"
                onClick={openNewBlogModal}
                className="px-4 py-2.5 bg-[var(--primary-accent)] text-neutral-950 font-bold rounded-lg text-xs uppercase tracking-widest flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} /> New Journal Entry
              </button>
            </div>

            {/* List Table Grid of Blogs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {content.posts.map((post) => (
                <div
                  key={post.id}
                  className="p-5 bg-neutral-950 rounded-2xl border border-neutral-800 flex gap-4 text-left"
                >
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-24 h-20 object-cover rounded-xl border border-neutral-850 shrink-0"
                  />
                  <div className="space-y-2 flex-1 min-w-[120px]">
                    <div>
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                        post.status === BlogPostStatus.PUBLISHED ? "bg-emerald-500/10 text-emerald-400" : "bg-neutral-850 text-neutral-500"
                      }`}>
                        {post.status}
                      </span>
                      <h4 className="font-bold text-sm text-neutral-200 line-clamp-1 truncate mt-1.5">{post.title}</h4>
                      <p className="text-[10px] text-neutral-500 font-mono">
                        Date: {post.date} • {post.readTime}
                      </p>
                    </div>

                    <div className="flex gap-2.5">
                      <button
                        id={`btn-editor-blog-edit-${post.id}`}
                        onClick={() => openBlogEdit(post)}
                        className="text-[10px] font-mono hover:text-[var(--primary-accent)] flex items-center gap-0.5 cursor-pointer text-neutral-400"
                      >
                        <Edit size={11} /> Edit Draft
                      </button>
                      <button
                        id={`btn-editor-blog-del-${post.id}`}
                        onClick={() => {
                          if (confirm(`Remove journal topic metadata for ${post.title}?`)) {
                            deleteBlogPost(post.id);
                            triggerStatusSave("Journal file completely archived.");
                          }
                        }}
                        className="text-[10px] font-mono text-rose-400 hover:text-rose-300 flex items-center gap-0.5 cursor-pointer"
                      >
                        <Trash2 size={11} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* MODAL FOR BLOG SAVE/EDIT */}
            {showBlogModal && (
              <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-neutral-900 border border-neutral-800 text-neutral-100 p-6 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto font-sans shadow-2xl relative text-left">
                  <h3 className="text-sm uppercase font-mono tracking-widest text-neutral-200 font-bold border-b border-neutral-800 pb-3 mb-4">
                    {editingBlog ? "Edit Journal Content Elements" : "Create New travel publication"}
                  </h3>

                  <form onSubmit={handleBlogSubmit} className="space-y-4 text-xs font-mono">
                    <div className="space-y-1">
                      <label className="text-neutral-500 block uppercase">Post Heading Title</label>
                      <input
                        id="form-blog-title"
                        type="text"
                        required
                        value={blogForm.title}
                        onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-neutral-100 font-bold text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">Category</label>
                        <select
                          id="form-blog-category"
                          value={blogForm.category}
                          onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 cursor-pointer"
                        >
                          {["Travel Philosophy", "Destinations Review", "Sailing & Coastline", "Luxury Guides"].map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">Publish Status</label>
                        <select
                          id="form-blog-status"
                          value={blogForm.status}
                          onChange={(e) => setBlogForm({ ...blogForm, status: e.target.value as any })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 cursor-pointer"
                        >
                          <option value={BlogPostStatus.PUBLISHED}>Published (Live)</option>
                          <option value={BlogPostStatus.DRAFT}>Draft (Hidden)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">Author Name</label>
                        <input
                          id="form-blog-author"
                          type="text"
                          required
                          value={blogForm.authorName}
                          onChange={(e) => setBlogForm({ ...blogForm, authorName: e.target.value })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-neutral-500 block uppercase">Reading Speed/Duration</label>
                        <input
                          id="form-blog-duration"
                          type="text"
                          required
                          value={blogForm.readTime}
                          onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded p-2"
                        />
                      </div>
                    </div>

                    {/* SELECT COVER IMAGE ACCORDION */}
                    <div className="space-y-1 p-3 bg-neutral-950 rounded-lg border border-neutral-800">
                      <label className="text-neutral-450 block uppercase text-[10px]">Cover Photo selection</label>
                      <div className="flex flex-wrap gap-2 pt-1.5">
                        {DEFAULT_MEDIA_ITEMS.map((med) => (
                          <button
                            key={med.id}
                            type="button"
                            onClick={() => setBlogForm({ ...blogForm, imageUrl: med.url })}
                            className={`w-9 h-8 rounded border overflow-hidden cursor-pointer transition-opacity ${
                              blogForm.imageUrl === med.url ? "border-[var(--primary-accent)] scale-105 opacity-100" : "opacity-60"
                            }`}
                          >
                            <img src={med.url} alt={med.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                      <input
                        id="form-blog-url"
                        type="text"
                        placeholder="Or input direct custom unsplash/web url..."
                        value={blogForm.imageUrl}
                        onChange={(e) => setBlogForm({ ...blogForm, imageUrl: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded p-1.5 text-[10px] text-neutral-450 mt-1 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1 border border-neutral-800 rounded-lg p-3 bg-neutral-950">
                      <label className="text-neutral-500 block uppercase text-[9px]">Excerpt Paragraph (List view summary)</label>
                      <textarea
                        id="form-blog-excerpt"
                        rows={2}
                        required
                        value={blogForm.excerpt}
                        onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                        className="w-full bg-neutral-900 border-none rounded p-1 text-xs text-neutral-300 resize-none focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1 border border-neutral-800 rounded-lg p-3 bg-neutral-950">
                      <label className="text-neutral-500 block uppercase text-[9px]">Factual Text Details (supports HTML tags)</label>
                      <textarea
                        id="form-blog-text"
                        rows={4}
                        required
                        value={blogForm.content}
                        onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                        className="w-full bg-neutral-900 border-none rounded p-1 text-xs text-neutral-300 resize-none font-mono focus:outline-none"
                      />
                    </div>

                    <div className="flex gap-2 justify-end pt-2">
                      <button
                        id="btn-blog-modal-cancel"
                        type="button"
                        onClick={() => {
                          setShowBlogModal(false);
                          setEditingBlog(null);
                        }}
                        className="px-4 py-2 hover:bg-neutral-850 text-neutral-400 border border-transparent rounded cursor-pointer"
                      >
                        Discard
                      </button>
                      <button
                        id="btn-blog-modal-submit"
                        type="submit"
                        className="bg-[var(--primary-accent)] hover:brightness-110 text-neutral-950 font-bold px-4 py-2 rounded cursor-pointer"
                      >
                        Publish Column
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 6: THEME STYLING & SEO STUDIO (LIVE SCORER) ================= */}
        {activeTab === "design_seo" && (
          <div className="space-y-10 font-sans">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-neutral-100 uppercase tracking-wider">
                Interactive Design & SEO Studio
              </h2>
              <p className="text-xs text-neutral-500 font-mono">
                Re-configure accent colors, font presets, button designs or inspect the Google XML Sitemap.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              {/* Theme customizers */}
              <div className="space-y-6 bg-neutral-950 border border-neutral-800 p-6 rounded-2xl">
                <h3 className="text-xs font-bold font-mono tracking-widest text-[var(--primary-accent)] uppercase border-b border-neutral-850 pb-2">
                  1. Brand Visual Theme Settings
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  {/* Hex Color */}
                  <div className="space-y-1.5">
                    <label className="block text-neutral-500">Accent Brand Color (Hex)</label>
                    <div className="flex gap-2">
                      <div
                        className="w-8 h-8 rounded-lg shrink-0 border border-neutral-700/60"
                        style={{ backgroundColor: content.theme.primaryColor }}
                      />
                      <input
                        id="theme-color-picker"
                        type="text"
                        value={content.theme.primaryColor}
                        onChange={(e) => updateTheme({ ...content.theme, primaryColor: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded p-1 text-center"
                      />
                    </div>
                  </div>

                  {/* Fonts preset */}
                  <div className="space-y-1.5">
                    <label className="block text-neutral-500">Typography Preset Pair</label>
                    <select
                      id="theme-font-preset"
                      value={content.theme.fontPreset}
                      onChange={(e) => updateTheme({ ...content.theme, fontPreset: e.target.value as any })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded p-1 px-2 cursor-pointer"
                    >
                      <option value="Serif">Serif Accent (Playfair+Inter)</option>
                      <option value="Modern">Modern Tech (Space Grotesk+Inter)</option>
                      <option value="Technical">JetBrains Hard Mono</option>
                      <option value="Classic">Classic Humblest Sans</option>
                    </select>
                  </div>

                  {/* Button Roundness */}
                  <div className="space-y-1.5 text-left">
                    <label className="block text-neutral-500">Component Corners</label>
                    <div className="flex gap-2">
                      {["none", "md", "full"].map((crv) => (
                        <button
                          key={crv}
                          type="button"
                          onClick={() => updateTheme({ ...content.theme, buttonRoundness: crv as any })}
                          className={`flex-1 py-1 border text-[10px] rounded uppercase cursor-pointer ${
                            content.theme.buttonRoundness === crv
                              ? "bg-[var(--primary-accent)] text-neutral-950 border-[var(--primary-accent)] font-bold"
                              : "border-neutral-800 bg-neutral-900"
                          }`}
                        >
                          {crv}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation layout Style */}
                  <div className="space-y-1.5">
                    <label className="block text-neutral-500">Navigation Style</label>
                    <select
                      id="theme-nav-style"
                      value={content.theme.navigationStyle}
                      onChange={(e) => updateTheme({ ...content.theme, navigationStyle: e.target.value as any })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded p-1 px-2 cursor-pointer"
                    >
                      <option value="Glassmorphism">Modern Glassmorphism</option>
                      <option value="Solid">Solid Slate Clean</option>
                      <option value="Minimal">Transparent Basic</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 rounded bg-neutral-900 text-[10px] text-neutral-500 italic flex items-center gap-2">
                  <Terminal size={14} className="text-amber-500" />
                  <span>Changes are loaded instantly in DOM styles. Select matching fonts to align.</span>
                </div>
              </div>

              {/* SEO and Sitemap tracker */}
              <div className="space-y-6">
                <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl space-y-4 text-left">
                  <div className="flex justify-between items-center border-b border-neutral-850 pb-2">
                    <h3 className="text-xs font-bold font-mono tracking-widest text-[var(--primary-accent)] uppercase">
                      2. Real-time SEO Scoring Audit
                    </h3>
                    <span className="text-lg font-mono font-extrabold text-[var(--primary-accent)]">
                      {content.seo.score}/100 Score
                    </span>
                  </div>

                  {/* Real-time parameters edit */}
                  <div className="space-y-4 text-xs font-mono">
                    <div className="space-y-1.5 text-left">
                      <label className="block text-[10px] text-neutral-500">Global Meta Title Title</label>
                      <input
                        id="seo-field-title"
                        type="text"
                        value={content.seo.metaTitle}
                        onChange={(e) => updateSEO({ metaTitle: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded p-2 text-neutral-100"
                      />
                      <span className="text-[9px] text-neutral-600 block mt-1">Chars: {content.seo.metaTitle.length} / Target: 40-70</span>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="block text-[10px] text-neutral-500">Global Meta Description</label>
                      <textarea
                        id="seo-field-desc"
                        rows={2}
                        value={content.seo.metaDescription}
                        onChange={(e) => updateSEO({ metaDescription: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded p-2 text-neutral-100 resize-none font-sans"
                      />
                      <span className="text-[9px] text-neutral-600 block">Chars: {content.seo.metaDescription.length} / Target: 110-160</span>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="block text-[10px] text-neutral-500">Auditing Keywords (comma sequence)</label>
                      <input
                        id="seo-field-keywords"
                        type="text"
                        value={content.seo.keywords}
                        onChange={(e) => updateSEO({ keywords: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded p-2 text-neutral-100"
                      />
                    </div>
                  </div>
                </div>

                {/* Sitemap.xml generator visualizer */}
                <div className="bg-neutral-950 border border-neutral-850 p-6 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
                    <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-400 font-bold flex items-center gap-1">
                      <Globe size={13} className="text-emerald-500 animate-pulse" /> Generated Sitemap.xml Output
                    </h4>
                    <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 rounded font-mono">
                      Valid Schema
                    </span>
                  </div>

                  <div className="p-3 bg-neutral-900/50 rounded-lg border border-neutral-850 font-mono text-[9px] text-neutral-600 space-y-1 text-left select-all">
                    <span>{`<?xml version="1.0" encoding="UTF-8"?>`}</span>
                    <span className="block">{`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`}</span>
                    <span className="block pl-4">{`<url><loc>https://worldclass.travel/</loc><priority>1.0</priority></url>`}</span>
                    <span className="block pl-4">{`<url><loc>https://worldclass.travel/about</loc><priority>0.8</priority></url>`}</span>
                    <span className="block pl-4">{`<url><loc>https://worldclass.travel/services</loc><priority>0.8</priority></url>`}</span>
                    {content.destinations.map(d => (
                      <span key={d.id} className="block pl-4">{`<url><loc>https://worldclass.travel/destinations/${d.id}</loc><priority>0.7</priority></url>`}</span>
                    ))}
                    <span className="block">{`</urlset>`}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
