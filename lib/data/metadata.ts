import { Metadata } from "next";

export interface PageMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonicalUrl: string;
}

const baseUrl = "https://suryamtechsolar.com";

export const homeMetadata: Metadata = {
  title: "Suryamtech Engineering - #1 Solar Rooftop Solutions in Bhopal, MP",
  description: "Trusted solar rooftop installation, engineering & maintenance services in Bhopal. 180K+ installed capacity, 12K+ systems, 500+ happy clients. Get free consultation today!",
  keywords: ["solar rooftop", "solar installation", "Bhopal", "Madhya Pradesh", "solar panels", "solar energy", "renewable energy", "solar EPC", "rooftop solar"],
  openGraph: {
    title: "Suryamtech Engineering - Solar Rooftop Solutions",
    description: "Premier solar rooftop service provider in Bhopal, MP. Expert installation, maintenance, and consultation services.",
    images: ["/images/og-home.jpg"],
    url: baseUrl,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suryamtech Engineering - Solar Rooftop Solutions",
    description: "Premier solar rooftop service provider in Bhopal, MP",
    images: ["/images/og-home.jpg"],
  },
  alternates: {
    canonical: baseUrl,
  },
};

export const aboutMetadata: Metadata = {
  title: "About Suryamtech Engineering - Our Mission, Vision & Solar Expertise",
  description: "Learn about Suryamtech Engineering's mission to provide sustainable solar energy solutions. 10+ years of experience, 500+ happy clients, and commitment to excellence.",
  keywords: ["about suryamtech", "solar company bhopal", "solar expertise", "renewable energy company", "solar mission vision"],
  openGraph: {
    title: "About Suryamtech Engineering",
    description: "Learn about our mission to provide sustainable solar energy solutions in Madhya Pradesh",
    images: ["/images/og-about.jpg"],
    url: `${baseUrl}/about`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Suryamtech Engineering",
    description: "Learn about our mission to provide sustainable solar energy solutions",
    images: ["/images/og-about.jpg"],
  },
  alternates: {
    canonical: `${baseUrl}/about`,
  },
};

export const servicesMetadata: Metadata = {
  title: "Solar Installation, Rooftop & Cleaning Services | Suryamtech Engineering",
  description: "Comprehensive solar services: EPC, rooftop installation, maintenance, government subsidy projects, panel cleaning, and consultation. Expert solar solutions in Bhopal, MP.",
  keywords: ["solar installation", "rooftop solar", "solar maintenance", "solar cleaning", "solar EPC", "government subsidy", "solar consultation", "commercial solar"],
  openGraph: {
    title: "Solar Services | Suryamtech Engineering",
    description: "Comprehensive solar services including installation, maintenance, and consultation",
    images: ["/images/og-services.jpg"],
    url: `${baseUrl}/services`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solar Services | Suryamtech Engineering",
    description: "Comprehensive solar services including installation, maintenance, and consultation",
    images: ["/images/og-services.jpg"],
  },
  alternates: {
    canonical: `${baseUrl}/services`,
  },
};

export const portfolioMetadata: Metadata = {
  title: "Solar Projects Portfolio | Suryamtech Engineering - Bhopal",
  description: "Explore our portfolio of successful solar projects: residential, commercial, hybrid systems, and large-scale installations across Madhya Pradesh. 180K+ installed capacity.",
  keywords: ["solar projects", "solar portfolio", "solar installations bhopal", "commercial solar", "residential solar", "hybrid energy systems"],
  openGraph: {
    title: "Solar Projects Portfolio | Suryamtech Engineering",
    description: "Explore our portfolio of successful solar projects across Madhya Pradesh",
    images: ["/images/og-portfolio.jpg"],
    url: `${baseUrl}/portfolio`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solar Projects Portfolio | Suryamtech Engineering",
    description: "Explore our portfolio of successful solar projects",
    images: ["/images/og-portfolio.jpg"],
  },
  alternates: {
    canonical: `${baseUrl}/portfolio`,
  },
};

export const contactMetadata: Metadata = {
  title: "Contact Suryamtech Engineering - Free Solar Consultation, Bhopal",
  description: "Get in touch with Suryamtech Engineering for free solar consultation. Call +91 9644393777 or WhatsApp +91 9993642777. Visit us in Bhopal, Madhya Pradesh.",
  keywords: ["contact suryamtech", "solar consultation", "solar quote", "bhopal solar company", "free consultation"],
  openGraph: {
    title: "Contact Suryamtech Engineering",
    description: "Get in touch for free solar consultation and quotes",
    images: ["/images/og-contact.jpg"],
    url: `${baseUrl}/contact`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Suryamtech Engineering",
    description: "Get in touch for free solar consultation and quotes",
    images: ["/images/og-contact.jpg"],
  },
  alternates: {
    canonical: `${baseUrl}/contact`,
  },
};

// Structured data for LocalBusiness (Home page)
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Suryamtech Engineering",
  "image": `${baseUrl}/logo.png`,
  "description": "Premier solar rooftop service provider in Bhopal, Madhya Pradesh. Specializing in solar installation, engineering, and panel maintenance services.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "SHOP NO-22, NEW MARKET, Govindpura",
    "addressLocality": "Bhopal",
    "addressRegion": "Madhya Pradesh",
    "postalCode": "462023",
    "addressCountry": "IN"
  },
  "telephone": "+91-9644393777",
  "email": "suryamtechengg@gmail.com",
  "url": baseUrl,
  "priceRange": "₹₹",
  "openingHours": "Mo-Sa 09:00-18:00",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "23.2599",
    "longitude": "77.4126"
  },
  "sameAs": [
    // Add social media URLs here when available
  ]
};

// Breadcrumb schema generator
export const generateBreadcrumbSchema = (items: { name: string; url: string }[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${baseUrl}${item.url}`
    }))
  };
};

// Service schema generator
export const generateServiceSchema = (service: {
  name: string;
  description: string;
  url: string;
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.name,
    "description": service.description,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Suryamtech Engineering",
      "url": baseUrl
    },
    "areaServed": {
      "@type": "State",
      "name": "Madhya Pradesh"
    },
    "url": `${baseUrl}${service.url}`
  };
};
