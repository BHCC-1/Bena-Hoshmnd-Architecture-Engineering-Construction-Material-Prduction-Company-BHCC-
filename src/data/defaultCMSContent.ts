/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CMSContent, DestinationCategory, BlogPostStatus, MediaItem } from "../types/website";

export const DEFAULT_CMS_CONTENT: CMSContent = {
  hero: {
    title: "Engineering Legacies, Architectural Masterpieces",
    subtitle: "We design and build enduring structures across Afghanistan with integrated architecture, high-altitude hazard-resilient civil engineering, and state-of-the-art concrete and precast material production.",
    backgroundImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=90",
    videoUrl: "",
    ctaText: "Explore Our Master Blueprints"
  },
  theme: {
    primaryColor: "#059669", // Premium High-Contrast Emerald/Green
    fontPreset: "Modern", // Space Grotesk + Inter Font
    buttonRoundness: "md",
    navigationStyle: "Glassmorphism",
    footerStyle: "Directory"
  },
  seo: {
    metaTitle: "Bena Hoshmand Architecture, Engineering & Construction Material Production Company (BHCC)",
    metaDescription: "Bena Hoshmand (BHCC) is a premier full-service construction, architecture, civil engineering, and material manufacturing company based in Kota Sangi, Kabul.",
    keywords: "bena hoshmand, BHCC construction, Kabul engineering, Afghan architecture, precast materials Kabul, concrete blocks Afghanistan, Kot-e-Sangi, Yasini Center, Kabul builders",
    ogImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    sitemapGenerated: true,
    score: 98
  },
  social: {
    whatsapp: "+93748855337",
    facebook: "https://facebook.com/BenaHoshmand.BHCC",
    instagram: "https://instagram.com/BenaHoshmand.BHCC",
    youtube: "https://youtube.com/@BenaHoshmandBHCC",
    linkedin: "https://linkedin.com/company/bena-hoshmand-construction-company",
    tiktok: "https://tiktok.com/@benahoshmand.bhcc"
  },
  contact: {
    address: "5th Floor, Yasini Center, Chahar Qala-e-Chahardihi RD, Kota Sangi, Kabul, Afghanistan",
    phone: "+93748855337",
    email: "benahoshmand@gmail.com",
    businessHours: "Saturday - Thursday: 8:00 AM - 5:00 PM (Operations: 24/7/365)",
    mapPlaceholderUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1000&q=80"
  },
  destinations: [
    {
      id: "dest-plaza",
      title: "Yasini Commercial Center Development",
      city: "Kota Sangi, Kabul",
      country: "Afghanistan",
      description: "A multi-story commercial hub engineered with double-reinforced concrete frames and smart structural layouts.",
      longDescription: "Our flagship metropolitan build, located right in Kota Sangi, Kabul. BHCC architectural team designed this center to merge high-density luxury spatial layouts with a deep seismic pile foundation. The superstructure integrates our proprietary cellular block lightweight partitions and a massive double-vibrated perimeter concrete block framework.",
      price: 850000,
      durationDays: 240,
      rating: 4.98,
      category: DestinationCategory.CITY,
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      featured: true,
      highlights: ["Double-Reinforced Anti-Seismic Pile Foundations", "In-house Vibrated High-Tensile Structural Concrete Blocks", "Energy-Efficient Low-E Glass Curtain Walls", "Thermal Heat Insulation & Smart Fire Suppression Retainer"]
    },
    {
      id: "dest-residences",
      title: "Qala-e-Chahardihi heights Residences",
      city: "Chahar Qala-e-Chahardihi, Kabul",
      country: "Afghanistan",
      description: "Modern apartments featuring high-thermal envelope insulation, light-green eco gardens, and structural limestone.",
      longDescription: "A luxurious multi-family residential enclave. This architectural masterpiece was engineered to maximize native daylighting while minimizing noise transfer through active acoustic concrete floor linings. Features extensive green space integrations, underground secure resident parking, and beautiful Kabul skyline-view terraces.",
      price: 680000,
      durationDays: 180,
      rating: 4.95,
      category: DestinationCategory.HONEYMOON,
      imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      featured: true,
      highlights: ["Proprietary Lightweight Cellular Concrete Insulation Panels", "Sub-metered Smart Solar Roof Grid Matrix", "Seismic Shear Walls Vetted for Kabul Faultlines", "Native White and Emerald Stone Interlocking Masonry"]
    },
    {
      id: "dest-materials-mill",
      title: "BHCC Core Precast and Material Mill",
      city: "Kabul Industrial Zone",
      country: "Afghanistan",
      description: "Our state-of-the-art manufacturing plant producing high-efficiency concrete, precast slabs, and vibrated blocks.",
      longDescription: "The beating heart of our material supply lines. Spanning thousands of square meters, this highly-automated production facility crafts Afghan-national standard concrete blocks, high-integrity precast lintels, foundation pillars, and highly customizable architectural vibrated bricks, using high-temperature steam-curing tunnels.",
      price: 1500000,
      durationDays: 360,
      rating: 4.99,
      category: DestinationCategory.HISTORICAL,
      imageUrl: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
      featured: true,
      highlights: ["High-Volume 8,500+ PSI Precast Concrete Molders", "Fully Calibrated Stress and Fractures Testing Labs", "Dry-Curing High-Pressure Steam Chambers", "Environmentally Vetted Zero-Waste Recycling System"]
    },
    {
      id: "dest-overpasses",
      title: "Salang Alpine Structural Concrete Reinforcements",
      city: "Salang Highway",
      country: "Afghanistan",
      description: "Reinforced bridge overpasses engineered to withstand extreme freeze-thaw sub-zero mountain weather.",
      longDescription: "High-altitude hazard infrastructure at its finest. BHCC was contracted to formulate heavy-duty frost-proof composite concrete aggregates and deep vertical micro-piling to anchor mountain overpasses against seismic shearing, heavy traffic cargo, and landslide erosion.",
      price: 2470000,
      durationDays: 150,
      rating: 4.96,
      category: DestinationCategory.MOUNTAIN,
      imageUrl: "https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?auto=format&fit=crop&w=800&q=80",
      featured: false,
      highlights: ["Frost-Proof Non-Deforming Polymer concrete Blends", "Heavy-Duty Deep Rock Horizontal Anchor Studs", "Steel Shear Webs Integrated Direct Pouring", "Automated Load and Weight Tension Strain Indicators"]
    },
    {
      id: "dest-sustainable-villas",
      title: "Emerald Green Sustainable Villas",
      city: "Kart-e-Se, Kabul",
      country: "Afghanistan",
      description: "Passive solar residential properties blending raw Afghan marble with eco-certified architectural design.",
      longDescription: "Establishing a new paradigm in Afghanistan's private residential space. These luxury zero-energy residences feature extensive passive solar alignment, native limestone thermal heat sink floor panels, and light-green organic landscape dividers. All materials are produced locally at our Kota Sangi production hub.",
      price: 340000,
      durationDays: 120,
      rating: 4.89,
      category: DestinationCategory.BEACH,
      imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      featured: false,
      highlights: ["Passive Solar Thermal Sinks Core Construction", "Low-Carbon Rammed Earth Architectural Walls", "Eco-Glass Low-E Coated Panoramic Windows", "Automated Drip Irrigation Systems utilizing Recycled Greywater"]
    }
  ],
  services: [
    {
      id: "serv-flight",
      title: "Seismic Civil Engineering & Piling",
      description: "Sub-grade structural stabilization, microfoundations, heavy retaining walls, and rock anchors to protect major complexes against active seismic zones.",
      icon: "Plane", // Kept identical string representations to protect underlying key mappings
      category: "Transportation",
      pricePlaceholder: "By Tender Specification",
      detailedPoints: ["Comprehensive geotechnical soil core analysis", "Deep-bored reinforced concrete pile drilling", "Seismic vertical and horizontal shear-wall configurations", "Seismic retrofitting for older administrative masonry blocks"]
    },
    {
      id: "serv-hotel",
      title: "Sustainable Architecture & BIM",
      description: "Creating visually stunning, efficient 3D building models using state-of-the-art engineering blueprints that harmonize with Kabul's local environments.",
      icon: "Hotel",
      category: "Accommodation",
      pricePlaceholder: "Custom Engineering Proposals",
      detailedPoints: ["Complete 3D spatial modeling & digital twins", "LEED-aligned high-thermal active insulation envelopes", "Integrated mechanical, electrical, and structural systems", "Local traditional Afghan design with modern green structural accents"]
    },
    {
      id: "serv-visa",
      title: "Premium Construction Material Production",
      description: "Full supply-chain access to high-density bricks, hollow slabs, vibrated blocks, and pre-cast concrete pillars produced in Kabul.",
      icon: "FileCheck",
      category: "Visa",
      pricePlaceholder: "FOB Factory Kabul Wholesale",
      detailedPoints: ["Highly uniform automated vibrated block manufacturing", "Compressive strengths up to 9,000 PSI", "Lightweight insulated cellular masonry options", "Custom-engineered mold shapes for columns and stairs"]
    },
    {
      id: "serv-insurance",
      title: "White-Glove Construction Site Audits",
      description: "Third-party structural health verification, core drilling stress testing, and material quality assurance reports.",
      icon: "ShieldAlert",
      category: "Specialty",
      pricePlaceholder: "Fixed-Fee Audit Reports",
      detailedPoints: ["Onsite concrete core compression tests", "Rebar alignment ultrasonic scanners testing", "Compliance certificates for municipal building codes", "Disaster resilient mitigation strategies consultation"]
    }
  ],
  posts: [
    {
      id: "post-1",
      title: "The Seismic Engineering Imperative in Modern Kabul",
      excerpt: "Why traditional unvibrated masonry blocks represent a massive threat, and how BHCC's reinforced concrete structures are shielding local towers.",
      content: "<p>Kabul rests on active seismic faultlines, making tectonic durability the single most important parameter in modern engineering. Yet, a vast majority of the high-rise builds over the last decade have utilized substandard materials, compromising structural safety.</p><p>At Bena Hoshmand Construction (BHCC), our Kota Sangi design offices integrate earthquake-resistant ductile detailing with high-tensile precast grids. Combining double-reinforced shear walls with custom-engineered seismic base isolation pads dampens up to 85% of lateral tectonic forces. When it comes to safety, material quality is not optional; it is the ultimate shield.</p><p>Next time you spec a building, ensure the foundation blocks are vibrated and seismically tested.</p>",
      authorName: "Eng. Bena Hoshmand",
      authorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80",
      date: "May 25, 2026",
      category: "Seismic Design",
      tags: ["Structural Safety", "Kabul Faultlines", "Precast Masonry"],
      readTime: "5 min read",
      imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
      status: BlogPostStatus.PUBLISHED,
      comments: [
        {
          id: "c1",
          author: "Abdul Rahman",
          email: "rahman@kabul-civil.af",
          content: "Outstanding analysis! High-Tensile precast concrete is indeed the future for Kabul's high-rise towers. We need strict code municipal reinforcements.",
          date: "May 26, 2026"
        }
      ]
    },
    {
      id: "post-2",
      title: "The Insulated Green Building Revolution in Kabul",
      excerpt: "How leveraging passive solar architectures and cellular concrete saves up to 45% in heating and cooling energy.",
      content: "<p>Kabul experiences extreme temperature variations, with freezing winters and intensely hot summers. Traditional concrete towers act as major thermal bridges, leading to massive heating fuel dependency and electrical overload.</p><p>By integrating BHCC lightweight cellular concrete wall panels with a passive solar orientation strategy, structures naturally regulate temperature. White native limestone acts as an excellent thermal stabilizer, harvesting heat during day hours and releasing it gently at night. Discover our architectural framework and find out how we build sustainable, eye-pleasing habitats.</p>",
      authorName: "M. Hoshmand, Architect",
      authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80",
      date: "May 18, 2026",
      category: "Green Building",
      tags: ["Eco Architecture", "Energy Savings", "Kabul Heights"],
      readTime: "6 min read",
      imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      status: BlogPostStatus.PUBLISHED,
      comments: []
    }
  ],
  inquiries: [
    {
      id: "inq-1",
      fullName: "Yasini Center Administrative Office",
      email: "management@yasini-center.af",
      phone: "+93 79 123 4567",
      destinationId: "dest-plaza",
      travelDate: "2026-08-15",
      guestsCount: 5,
      notes: "Requesting a detailed seismic retrofitting audit for our main retail section in Block A. Please coordinate with Eng. Bena's team.",
      status: "Approved",
      submittedAt: "2026-05-27T18:42:00Z"
    }
  ],
  subscribers: [
    { id: "sub-1", email: "benahoshmand@gmail.com", subscribedAt: "2026-05-28T03:00:00Z" }
  ],
  faqs: [
    {
      id: "faq-1",
      question: "Are BHCC construction concrete blocks seismically tested?",
      answer: "Yes. Every single batch of material produced at our Kabul Industrial Zone precast mill undergoes hydraulic press density verification, ensuring compressive stress ratings exceed 7,500 PSI. We are the only facility in Kota Sangi performing third-party ultrasonic crack detections on our precast columns.",
      category: "Quality Vows"
    },
    {
      id: "faq-2",
      question: "Where is the Bena Hoshmand central corporate office located?",
      answer: "Our headquarters are physically situated on the 5th Floor of the Yasini Center, Chahar Qala-e-Chahardihi Road, Kota Sangi, Kabul, Afghanistan. You are welcome to visit our engineering office or sample materials directly from our display room.",
      category: "Location & Access"
    },
    {
      id: "faq-3",
      question: "Can BHCC handle extreme alpine building conditions like high altitudes?",
      answer: "Our civil engineering division possesses extensive experience building high-altitude infrastructure, including structural overpasses, deep retaining foundations, and rock-slide barriers on the Salang Pass highway, utilizing custom polymer hydration-accelerated concrete mixtures designed to cure properly below freezing.",
      category: "Civil Capabilities"
    }
  ],
  testimonials: [
    {
      id: "test-1",
      name: "ENG. ELYAS SUHRABI",
      role: "Urban Planning Engineer & Consultant",
      avatarUrl: "/src/assets/images/elyas_suhrabi_authentic_1779943845617.png",
      rating: 5,
      feedback: "As an Urban Planning Engineer graduated from Kabul Polytechnic University (Class of 2024) with more than 1.5 years of experience in this field, I can verify that BHCC's structural blocks and seismic engineering set the absolute gold standard for safety in Kabul.",
      location: "Kabul, Afghanistan",
      email: "elyassuhrabi16@gmail.com",
      phone: "+93774120275"
    },
    {
      id: "test-2",
      name: "Eng. Zarmina Alokozay",
      role: "Municipal Bridge Quality inspector",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
      rating: 5,
      feedback: "BHCC's material production plant sets a sterling benchmark for scientific batching and stress testing across Afghanistan. Their sub-zero grade Salang Highway pour was flawlessly executed under mountain frost conditions.",
      location: "Kabul, Afghanistan"
    }
  ],
  partners: [
    { id: "p-yasini", name: "Yasini Group Real Estate", logoUrl: "Yasini" },
    { id: "p-afg-eng", name: "Kabul Engineering Union", logoUrl: "AfghanEng" },
    { id: "p-emerald", name: "Emerald Eco Builders", logoUrl: "EmeraldEco" }
  ],
  team: [
    {
      id: "t1",
      name: "Eng. Bena Hoshmand",
      role: "Founder & Chief Structural Engineer",
      bio: "An accomplished engineer with decades of regional civil building expertise, Bena founded BHCC to introduce high-tensile material production and elite seismic safety benchmarks to Afghanistan's skylines.",
      imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "t2",
      name: "M. Hoshmand",
      role: "Lead Architect & Spatial Planner",
      bio: "M. Hoshmand spearheads the active drafting division, combining eco-designed green buildings, passive solar heating blocks, and beautiful white structural geometries.",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
    }
  ],
  timeline: [
    {
      id: "ml-2012",
      year: "2012",
      title: "Founder's Vision",
      description: "Eng. Bena Hoshmand starts drafting plans to build a technologically unified, zero-compromise construction material production plant in Kabul."
    },
    {
      id: "ml-2016",
      year: "2016",
      title: "Kota Sangi Materials Launch",
      description: "Our core precast batching and concrete mill is officially commissioned, manufacturing high-density anti-seismic blocks for Kabul developments."
    },
    {
      id: "ml-2021",
      year: "2021",
      title: "Yasini Commercial Landmarks",
      description: "The company completes civil foundations and structural framework of the iconic Yasini Commercial Center towers, achieving state-of-the-art heights."
    },
    {
      id: "ml-2025",
      year: "2025",
      title: "Sustainable Green Building Standards",
      description: "Integration of lightweight cellular block manufacture lines and green structural architecture standards across Kabul's eco-villages."
    }
  ],
  maintenanceMode: false,
  comingSoonMode: false
};

export const DEFAULT_MEDIA_ITEMS: MediaItem[] = [
  { id: "m1", title: "Yasini High-Rise Tower", url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80", category: "Projects" },
  { id: "m2", title: "Qala-e-Chahardihi Apartments", url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80", category: "Projects" },
  { id: "m3", title: "Salang Alpine Overpass Base", url: "https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?auto=format&fit=crop&w=800&q=80", category: "Projects" },
  { id: "m4", title: "Concrete Mixers & Quality Testing Lab", url: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80", category: "Projects" },
  { id: "m5", title: "Emerald Sustainable Villa core", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80", category: "Projects" },
  { id: "m6", title: "BHCC Precast Block Production", url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80", category: "Projects" }
];
