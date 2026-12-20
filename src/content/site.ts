import type { SiteSettings } from "@/types/content";

/**
 * Site settings (CMS: "Site settings" singleton).
 * Contact details are PLACEHOLDERS — replace with the real values.
 */
export const siteSettings: SiteSettings = {
  name: "uFirst AI",
  // The live domain. Canonical tags, the sitemap, robots.txt and Open Graph
  // links are all built from this, so it must be a domain that actually loads.
  // (Previously "https://www.ufirst.ai", which does not resolve, so Google
  // was being told every page lived on a dead domain.)
  url: "https://ufirstai.com",
  tagline: "Reusable AI technology. Tailored systems for individual businesses.",
  description:
    "uFirst AI is an AI-powered business automation platform. One technology foundation, configured into tailored AI systems for individual businesses.",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Our Products", href: "/products" },
    { label: "Partners", href: "/partners" },
    { label: "Resources", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  primaryCta: { label: "Book a Consultation", href: "/contact" },
  contact: {
    address: { value: "Office address to be supplied", isPlaceholder: true },
    phone: { value: "Phone number to be supplied", isPlaceholder: true },
    email: { value: "info@ufirstai.com", isPlaceholder: false },
    whatsapp: { value: "+44 7454 935517", isPlaceholder: false },
    // Paste a Google Maps embed URL here once the office address is confirmed.
    mapEmbedUrl: undefined,
  },
  // Social icons in the footer. Paste each profile URL into `href` and the icon
  // appears automatically; entries without an href stay hidden (no dead links).
  social: [
    { platform: "LinkedIn", href: undefined },
    { platform: "Facebook", href: "https://www.facebook.com/profile.php?id=61595005135880" },
    { platform: "Instagram", href: "https://www.instagram.com/ufirst.ai.uk/" },
    { platform: "X", href: undefined },
    { platform: "YouTube", href: undefined },
  ],
  seo: {
    title: "AI Receptionist & AI Automation Agency | uFirst AI",
    description:
      "Custom AI receptionists, chatbots and automations that answer every call and enquiry 24/7. Built for UK and US businesses. Book a free consultation.",
  },
};
