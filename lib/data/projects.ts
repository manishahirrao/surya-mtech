export type ProjectCategory = "All" | "Hybrid Project" | "Commercial" | "Residential" | "Solar Panels";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  description?: string;
  location?: string;
  capacity?: string;
  completionDate?: string;
}

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Commercial Solar Installation - Manufacturing Facility",
    category: "Commercial",
    image: "/images/portfolio/project-1.jpg",
    description: "50kW rooftop solar installation for a manufacturing facility, reducing electricity costs by 60%",
    location: "Bhopal, MP",
    capacity: "50kW",
    completionDate: "2024-03",
  },
  {
    id: "project-2",
    title: "Residential Rooftop Solar System",
    category: "Residential",
    image: "/images/portfolio/project-2.jpg",
    description: "5kW residential solar system with net metering and government subsidy",
    location: "Bhopal, MP",
    capacity: "5kW",
    completionDate: "2024-02",
  },
  {
    id: "project-3",
    title: "Hybrid Solar + Wind Energy System",
    category: "Hybrid Project",
    image: "/images/portfolio/project-3.jpg",
    description: "Integrated solar and wind energy system with battery storage for 24/7 power",
    location: "Indore, MP",
    capacity: "100kW",
    completionDate: "2024-01",
  },
  {
    id: "project-4",
    title: "Solar Panel Array - Industrial Complex",
    category: "Solar Panels",
    image: "/images/portfolio/project-4.jpg",
    description: "Large-scale solar panel installation for industrial complex with 200kW capacity",
    location: "Bhopal, MP",
    capacity: "200kW",
    completionDate: "2023-12",
  },
  {
    id: "project-5",
    title: "Commercial Office Building Solar Installation",
    category: "Commercial",
    image: "/images/portfolio/project-5.jpg",
    description: "75kW solar installation for a multi-story office building",
    location: "Bhopal, MP",
    capacity: "75kW",
    completionDate: "2023-11",
  },
  {
    id: "project-6",
    title: "Residential Community Solar Project",
    category: "Residential",
    image: "/images/portfolio/project-6.jpg",
    description: "Community solar project serving 20 residential units",
    location: "Bhopal, MP",
    capacity: "100kW",
    completionDate: "2023-10",
  },
  {
    id: "project-7",
    title: "Hybrid Energy System - Agricultural Farm",
    category: "Hybrid Project",
    image: "/images/portfolio/project-7.jpg",
    description: "Solar and wind hybrid system for agricultural irrigation and farm operations",
    location: "Sehore, MP",
    capacity: "30kW",
    completionDate: "2023-09",
  },
  {
    id: "project-8",
    title: "High-Efficiency Solar Panel Installation",
    category: "Solar Panels",
    image: "/images/portfolio/project-8.jpg",
    description: "Premium monocrystalline solar panel installation with maximum efficiency",
    location: "Bhopal, MP",
    capacity: "40kW",
    completionDate: "2023-08",
  },
];

// Get projects by category
export const getProjectsByCategory = (category: ProjectCategory): Project[] => {
  if (category === "All") {
    return projects;
  }
  return projects.filter((project) => project.category === category);
};

// Get featured projects for home page (first 4)
export const getFeaturedProjects = (): Project[] => {
  return projects.slice(0, 4);
};

// Get project by ID
export const getProjectById = (id: string): Project | undefined => {
  return projects.find((project) => project.id === id);
};

// Get all unique categories
export const getCategories = (): ProjectCategory[] => {
  return ["All", "Hybrid Project", "Commercial", "Residential", "Solar Panels"];
};
