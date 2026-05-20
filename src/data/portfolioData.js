export const personalInfo = {
  name: "Reckson",
  tagline: "GHL Specialist / Expert",
  bio: "GHL Specialist who builds automation systems that turn \"we'll follow up\" into \"they already booked.\" Improved response time by 70% and lifted show-up rates by 18–25% using segmentation, workflows, and clean pipeline logic. Automations stay consistent even when humans do not.",
  email: "raffay004@gmail.com",
  phone: "+92-312-792-2605",
  github: "https://github.com/Ali-Raffay",
  linkedin: "https://www.linkedin.com/in/ali-raffay-8588b8399",
  location: "808/B Block E Phase 1, Wapda Town, Multan",
  resumeUrl: "/resume.pdf",
}

export const skills = [
  { name: "GHL Funnels", level: 92, category: "GHL & Automation" },
  { name: "GHL Automations", level: 95, category: "GHL & Automation" },
  { name: "Make", level: 85, category: "Integration Tools" },
  { name: "Zapier", level: 82, category: "Integration Tools" },
  { name: "Tech Support", level: 80, category: "Support & Design" },
  { name: "Adobe Illustrator", level: 75, category: "Support & Design" },
]

export const education = [
  {
    degree: "Bachelor's in Data Science",
    institution: "BZU Multan",
    year: "2020–2024",
    description: "Completed a four-year program focused on data analytics, machine learning, and statistical computing.",
  },
  {
    degree: "Intermediate FSc",
    institution: "Kips College Multan",
    year: "2018–2020",
    description: "Pre-engineering track with focus on mathematics and sciences.",
  },
]

export const experience = [
  {
    role: "VA and Automations Expert",
    company: "GHL Mastery",
    duration: "2025–2026",
    description: "Own end-to-end workflow delivery across client accounts: triggers, tagging, pipeline movement, and lifecycle messaging. Shipped 400+ production workflows, cutting revisions by 35% and reducing missed-trigger issues by 60%.",
  },
  {
    role: "Marketing Automations and System Build Expert",
    company: "Leadstacker",
    duration: "2023–2025",
    description: "Built funnels and nurture automations that improved lead-to-appointment conversion by 22% and increased reply rates by 15–30% through smarter timing and segmentation. Set up pipeline reporting that made performance visible without extra meetings.",
  },
]

export const projects = [
  {
    id: 1,
    title: "CMi Handyman Services — Lead Generation Funnel",
    shortDesc: "A high-converting, single-page service funnel for a professional handyman company serving the Carolinas & Georgia.",
    fullDesc: "This is a full-stack marketing and lead capture funnel built for CMi Handyman Services. The page opens with a strong hero section targeting homeowners in the Carolinas and Georgia, immediately establishing credibility with stats (500+ customers, 98% satisfaction, 2,000+ jobs completed). The funnel walks visitors through a structured journey — Services → Pricing → Trust/Why CMi → Service Area → Contact Form. Features include 10 categorized service showcases, simple time-block pricing packages, and a smart lead capture form that accepts photos for faster scheduling. Service area logic is built-in to handle different job types based on travel radius.",
    tech: ["GoHighLevel", "LeadConnector", "Webp Optimization", "CRM Routing", "Custom Domain"],
    live: "https://handyman.cleanmetro.com/",
    image: "/cmi-handyman.png",
    color: "#0f172a", // Navy blue theme to match the brand
  },
  {
    id: 2,
    title: "Blue Collar Board™ — Private Boardroom Invitation Funnel",
    shortDesc: "A high-authority, invite-only membership funnel for an exclusive peer advisory boardroom for business owners.",
    fullDesc: "Blue Collar Board™ is a premium, exclusive peer advisory concept positioned as a 'decision room'. The funnel is built around a single powerful idea: professionals who make decisions with real consequences need a private room to pressure-test those decisions. The multi-page architecture includes dedicated sections for Board Standards, Placement/Invitation, and Virtual vs Local board mechanics. It uses high-authority copy and a clean, executive design to qualify business owners and executives across all industries.",
    tech: ["GoHighLevel", "Multi-Page Architecture", "Cloudflare Protection", "Omnichannel Integration", "Lead Management"],
    live: "https://bluecollarboard.io/",
    image: "/blue-collar-board.png",
    color: "#1e293b", // Slate/Professional theme
  },
  {
    id: 3,
    title: "Appointment Booking & Lead Generation Automation System",
    shortDesc: "A high-level interactive funnel system that automates the entire lead generation and appointment booking pipeline.",
    fullDesc: "This project is a multi-stage automation system designed to generate more qualified leads and convert them into booked appointments without manual intervention. The system includes six interconnected automation layers: Lead Capture, AI-Powered Lead Qualification, Automated Booking Flow with SMS/Email reminders, Re-engagement Follow-up Sequences, full CRM Integration, and Comprehensive Analytics Reporting. The entire architecture is designed to reduce manual effort while maximizing lead-to-appointment conversion rates.",
    tech: ["Make / Zapier", "GoHighLevel / HubSpot", "Claude AI API", "Twilio / SendGrid", "GA4 Analytics"],
    image: "/automation-system.png",
    color: "#475569", // Slate/Technical theme
  },
  {
    id: 4,
    title: "End-to-End AI-Powered Lead Generation System",
    shortDesc: "A comprehensive lead generation solution integrating automated funnels, AI engagement, ad tracking, and data syncing.",
    fullDesc: "This system is a comprehensive lead generation solution, integrating automated marketing funnels, AI-driven inbound and outbound engagement, precise ad tracking, and seamless data syncing into Google Sheets. It combines GHL tech for funnel automation, AI setup for appointment booking/nurturing, and ad tech for attribution via Facebook Pixel. Data is centralized via Make/Integromat for real-time reporting.",
    tech: ["GoHighLevel", "AI Engagement", "Facebook Ads / Pixel", "Make / Integromat", "Google Sheets"],
    image: "/ai-lead-gen.jpg",
    color: "#334155", // Deep slate theme
  },
]

export const interests = [
  "Travelling",
  "Singing",
  "Sketching",
  "Swimming",
]

export const socialLinks = [
  { platform: "GitHub", url: personalInfo.github, icon: "github" },
  { platform: "LinkedIn", url: personalInfo.linkedin, icon: "linkedin" },
  { platform: "Email", url: `mailto:${personalInfo.email}`, icon: "mail" },
]
