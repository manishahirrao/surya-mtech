export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  href: string;
  features?: string[];
}

export const services: Service[] = [
  {
    id: "solar-epc",
    title: "Solar EPC",
    description: "End-to-end solar project engineering, procurement, and construction services for residential, commercial, and industrial installations.",
    icon: "Sun",
    href: "/services#solar-epc",
    features: [
      "Complete project management from design to commissioning",
      "Quality equipment procurement from trusted manufacturers",
      "Professional installation by certified technicians",
      "Post-installation support and warranty management",
    ],
  },
  {
    id: "rooftop-installation",
    title: "Rooftop Installation",
    description: "Expert rooftop solar panel installation services with structural analysis, optimal panel placement, and weatherproofing solutions.",
    icon: "Home",
    href: "/services#rooftop-installation",
    features: [
      "Structural load assessment and reinforcement",
      "Optimal panel orientation for maximum efficiency",
      "Waterproofing and weatherproofing solutions",
      "Grid connection and net metering setup",
    ],
  },
  {
    id: "maintenance-services",
    title: "Maintenance Services",
    description: "Comprehensive solar system maintenance including regular inspections, performance monitoring, and preventive maintenance.",
    icon: "Wrench",
    href: "/services#maintenance-services",
    features: [
      "Regular system health checks and inspections",
      "Performance monitoring and optimization",
      "Inverter servicing and repairs",
      "Annual maintenance contracts available",
    ],
  },
  {
    id: "government-subsidy",
    title: "Government Subsidy Projects",
    description: "Assistance with government solar subsidy schemes, documentation, and project execution for residential and institutional clients.",
    icon: "FileText",
    href: "/services#government-subsidy",
    features: [
      "Subsidy eligibility assessment and guidance",
      "Complete documentation and application support",
      "Liaison with government departments",
      "Compliance with subsidy scheme requirements",
    ],
  },
  {
    id: "solar-cleaning",
    title: "Solar Panel Cleaning",
    description: "Professional solar panel cleaning services to maintain optimal efficiency and extend the lifespan of your solar investment.",
    icon: "Sparkles",
    href: "/services#solar-cleaning",
    features: [
      "Eco-friendly cleaning solutions",
      "No water wastage cleaning methods",
      "Regular cleaning schedules available",
      "Efficiency improvement up to 25%",
    ],
  },
  {
    id: "solar-consultation",
    title: "Solar Consultation Services",
    description: "Expert consultation on solar energy solutions, system sizing, ROI analysis, and customized solar strategies for your needs.",
    icon: "MessageSquare",
    href: "/services#solar-consultation",
    features: [
      "Free site assessment and feasibility study",
      "Customized system design and sizing",
      "ROI and payback period analysis",
      "Energy consumption optimization strategies",
    ],
  },
  {
    id: "renewable-energy",
    title: "Renewable Energy Solutions",
    description: "Comprehensive renewable energy solutions including solar, wind, and hybrid systems for sustainable power generation.",
    icon: "Zap",
    href: "/services#renewable-energy",
    features: [
      "Solar and wind hybrid systems",
      "Battery storage integration",
      "Off-grid and on-grid solutions",
      "Energy management systems",
    ],
  },
  {
    id: "hybrid-systems",
    title: "Hybrid Energy Systems",
    description: "Advanced hybrid energy systems combining solar, wind, and battery storage for reliable 24/7 power supply.",
    icon: "Battery",
    href: "/services#hybrid-systems",
    features: [
      "Solar + wind + battery integration",
      "Intelligent energy management",
      "Backup power during grid outages",
      "Maximum energy independence",
    ],
  },
  {
    id: "commercial-solar",
    title: "Commercial Solar Services",
    description: "Large-scale commercial and industrial solar solutions designed to reduce operational costs and carbon footprint.",
    icon: "Building2",
    href: "/services#commercial-solar",
    features: [
      "Large-scale system design and installation",
      "Corporate sustainability solutions",
      "Energy cost reduction strategies",
      "Tax benefits and incentive optimization",
    ],
  },
];

// Get top 3 services for home page
export const getFeaturedServices = (): Service[] => {
  return services.slice(0, 3);
};

// Get service by ID
export const getServiceById = (id: string): Service | undefined => {
  return services.find((service) => service.id === id);
};
