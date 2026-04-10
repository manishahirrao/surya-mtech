"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Badge from "@/components/ui/Badge";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  image: string;
  delay?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  title,
  category,
  image,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay, duration: 0.5 }}
      className="group relative"
    >
      <Link href={`/portfolio#${id}`}>
        <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
          {/* Image */}
          <div className="aspect-[4/3] bg-gradient-to-br from-solar-orange/10 to-deep-blue/10 relative overflow-hidden">
            {/* Placeholder for actual image */}
            <div className="absolute inset-0 flex items-center justify-center text-steel-gray">
              <div className="text-center">
                <div className="text-4xl mb-2">📸</div>
                <div className="text-sm">Project Image</div>
              </div>
            </div>
            
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-blue/90 via-midnight-blue/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Badge variant="orange" className="mb-3">
              {category}
            </Badge>
            <h3 className="text-xl font-bold text-white font-poppins mb-2 line-clamp-2">
              {title}
            </h3>
            
            {/* View More Link - appears on hover */}
            <div className="flex items-center gap-2 text-solar-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-medium">View Details</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
