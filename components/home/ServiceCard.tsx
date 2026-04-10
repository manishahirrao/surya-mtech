"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  href: string;
  delay?: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  description,
  href,
  delay = 0,
}) => {
  // Dynamically get the icon component
  const IconComponent = (LucideIcons as any)[icon] || LucideIcons.Sun;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group"
    >
      <Link href={href}>
        <div className="relative h-full bg-white rounded-2xl p-8 border-t-4 border-solar-orange shadow-md hover:shadow-xl transition-all duration-200">
          {/* Icon */}
          <div className="w-16 h-16 bg-gradient-to-br from-solar-orange to-yellow-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200">
            <IconComponent className="w-8 h-8 text-white" />
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-charcoal font-poppins mb-3 group-hover:text-solar-orange transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="text-steel-gray mb-4 line-clamp-3">
            {description}
          </p>

          {/* Learn More Link */}
          <div className="flex items-center gap-2 text-solar-orange font-medium text-sm group-hover:gap-3 transition-all">
            <span>Learn More</span>
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>

          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-solar-orange/5 rounded-bl-full -z-10" />
        </div>
      </Link>
    </motion.div>
  );
};

export default ServiceCard;
