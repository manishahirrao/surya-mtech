"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ProgressBarProps {
  label: string;
  percentage: number;
  color?: string;
  duration?: number;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  percentage,
  color = "#E8670A",
  duration = 1.2,
  className,
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className={cn("w-full", className)}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-[#1A1A2E] font-[family-name:var(--font-inter)]">
          {label}
        </span>
        <span className="text-sm font-semibold text-[#E8670A] font-[family-name:var(--font-space-grotesk)]">
          {percentage}%
        </span>
      </div>
      <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{
            duration,
            ease: [0.4, 0, 0.2, 1], // Custom easing
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
