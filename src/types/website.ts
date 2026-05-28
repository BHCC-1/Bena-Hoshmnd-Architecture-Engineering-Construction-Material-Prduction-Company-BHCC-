/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// We must use standard enum declarations instead of const enum
export enum DestinationCategory {
  BEACH = "Beaches & Coastal",
  MOUNTAIN = "Alpine & Adventure",
  CITY = "Metropolitan & Culture",
  HISTORICAL = "Heritage & Historical",
  HONEYMOON = "Romantic & Honeymoon",
}

export enum BlogPostStatus {
  DRAFT = "Draft",
  PUBLISHED = "Published",
}

export interface Destination {
  id: string;
  title: string;
  city: string;
  country: string;
  description: string;
  longDescription: string;
  price: number;
  durationDays: number;
  rating: number;
  category: DestinationCategory;
  imageUrl: string;
  featured: boolean;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "Transportation" | "Accommodation" | "Guiding" | "Visa" | "Specialty";
  pricePlaceholder: string;
  detailedPoints: string[];
}

export interface BlogComment {
  id: string;
  author: string;
  email: string;
  content: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  authorName: string;
  authorAvatar: string;
  date: string;
  category: string;
  tags: string[];
  readTime: string;
  imageUrl: string;
  status: BlogPostStatus;
  comments: BlogComment[];
}

export interface Inquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  destinationId: string;
  travelDate: string;
  guestsCount: number;
  notes: string;
  status: "Pending" | "Contacted" | "Approved" | "Cancelled";
  submittedAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  rating: number;
  feedback: string;
  location: string;
  email?: string;
  phone?: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  logoUrl: string;
}

export interface SiteThemeConfig {
  primaryColor: string; // Hex color code
  fontPreset: "Serif" | "Modern" | "Technical" | "Classic";
  buttonRoundness: "none" | "md" | "full";
  navigationStyle: "Glassmorphism" | "Solid" | "Minimal";
  footerStyle: "Directory" | "Basic";
}

export interface SEOConfiguration {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogImage: string;
  sitemapGenerated: boolean;
  score: number;
}

export interface SocialMediaLinks {
  whatsapp: string;
  facebook: string;
  instagram: string;
  youtube: string;
  linkedin: string;
  tiktok: string;
}

export interface ContactDetails {
  address: string;
  phone: string;
  email: string;
  businessHours: string;
  mapPlaceholderUrl: string;
}

export interface MediaItem {
  id: string;
  title: string;
  url: string;
  category: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface HomepageHero {
  title: string;
  subtitle: string;
  backgroundImage: string;
  videoUrl: string;
  ctaText: string;
}

// Complete CMS content package
export interface CMSContent {
  hero: HomepageHero;
  theme: SiteThemeConfig;
  seo: SEOConfiguration;
  social: SocialMediaLinks;
  contact: ContactDetails;
  destinations: Destination[];
  services: ServiceItem[];
  posts: BlogPost[];
  inquiries: Inquiry[];
  subscribers: NewsletterSubscriber[];
  faqs: FAQItem[];
  testimonials: Testimonial[];
  partners: PartnerLogo[];
  team: TeamMember[];
  timeline: Milestone[];
  maintenanceMode: boolean;
  comingSoonMode: boolean;
}
