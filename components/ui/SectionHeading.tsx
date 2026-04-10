"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/animations";

export interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  tag,
  title,
  subtitle,
  align = "center",
  className,
}) => {
  const alignmentStyles = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      className={cn(
        "flex flex-col gap-3 mb-12",
        alignmentStyles[align],
        className
      )}
    >
      {tag && (
        <div className="flex items-center gap-3">
          {align === "center" && <div className="h-px w-8 bg-[#E8670A]" />}
          <span className="text-sm font-semibold text-[#E8670A] uppercase tracking-wider">
            {tag}
          </span>
          {align === "center" && <div className="h-px w-8 bg-[#E8670A]" />}
        </div>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A2E] font-[family-name:var(--font-poppins)]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base md:text-lg text-[#6B7280] max-w-2xl font-[family-name:var(--font-inter)]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
