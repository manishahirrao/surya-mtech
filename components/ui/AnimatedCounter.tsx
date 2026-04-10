"use client";

import React, { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  label?: string;
  className?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  end,
  suffix = "",
  duration = 2000,
  label,
  className,
}) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const startValue = 0;

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (easeOutCubic)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.floor(startValue + (end - startValue) * easeOut);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className={cn("flex flex-col items-center", className)}
    >
      <div className="text-4xl md:text-5xl font-bold text-[#E8670A] font-[family-name:var(--font-space-grotesk)]">
        {count.toLocaleString()}
        {suffix}
      </div>
      {label && (
        <div className="text-sm md:text-base text-[#6B7280] mt-2 font-[family-name:var(--font-inter)]">
          {label}
        </div>
      )}
    </motion.div>
  );
};

export default AnimatedCounter;
