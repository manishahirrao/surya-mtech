"use client";

import React from "react";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { staggerContainer, staggerItem } from "@/lib/animations";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  {
    value: 180,
    suffix: "K+",
    label: "Installed Capacity",
  },
  {
    value: 12,
    suffix: "K+",
    label: "Systems Installed",
  },
  {
    value: 500,
    suffix: "+",
    label: "Happy Clients",
  },
  {
    value: 10,
    suffix: "+",
    label: "Years Experience",
  },
];

const StatsBar: React.FC = () => {
  return (
    <section className="py-12 bg-white border-y border-silver-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="text-center"
            >
              <AnimatedCounter
                end={stat.value}
                suffix={stat.suffix}
                duration={2000}
                label={stat.label}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsBar;
