"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Zap, Award, Wrench } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProgressBar from "@/components/ui/ProgressBar";
import { staggerContainer, staggerItem } from "@/lib/animations";

const features = [
  {
    icon: Globe,
    title: "Global Expertise",
    description: "International standards with local understanding, delivering world-class solar solutions.",
  },
  {
    icon: Zap,
    title: "Energy Solutions",
    description: "Comprehensive renewable energy systems tailored to your specific needs and goals.",
  },
  {
    icon: Award,
    title: "Robust Experience",
    description: "Over a decade of proven excellence with 180K+ installed capacity across 12K+ systems.",
  },
  {
    icon: Wrench,
    title: "Easy Installation",
    description: "Streamlined installation process with minimal disruption and maximum efficiency.",
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-midnight-blue/95 to-deep-blue/95 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('/images/hero/solar-panels-bg.jpg')",
          }}
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="Why Choose Us"
          title="Empowering Tomorrow, Today - With Suryamtech"
          subtitle="Commitment to Sustainable Energy Solutions"
          align="center"
          className="text-white [&_h2]:text-white [&_p]:text-gray-300"
        />

        {/* Features Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-solar-orange to-yellow-400 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white font-poppins mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Progress Bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto space-y-6"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-xl font-bold text-white font-poppins mb-6">
              Our Expertise
            </h3>
            <div className="space-y-6">
              <ProgressBar
                label="Wind Turbines"
                percentage={70}
                color="#E8670A"
                className="[&_span]:text-white [&_div]:bg-white/20"
              />
              <ProgressBar
                label="Hybrid Energy"
                percentage={80}
                color="#E8670A"
                className="[&_span]:text-white [&_div]:bg-white/20"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
