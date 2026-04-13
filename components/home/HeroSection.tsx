"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Button from "@/components/ui/Button";
import { fadeRight } from "@/lib/animations";

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] sm:min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-space-dark via-midnight-blue to-deep-blue">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-space-dark/95 via-midnight-blue/80 to-transparent z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('/images/hero/solar-panels-bg.jpg')",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeRight}
            className="text-white"
          >
           

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins mb-6 leading-tight"
            >
              Empowering Homes & Businesses with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-orange to-yellow-400">
                Solar Innovation
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-base md:text-xl text-gray-300 mb-6 sm:mb-8 leading-relaxed"
            >
              Trusted Solar Rooftop Installation, Engineering & Maintenance in Bhopal, MP. 
              Join 500+ satisfied customers in their journey to sustainable energy.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                Get Free Consultation
              </Button>
              <Button
                href="/portfolio"
                variant="outline"
                size="lg"
                icon={<Play className="w-5 h-5" />}
                className="border-white text-white hover:bg-white hover:text-midnight-blue"
              >
                View Our Projects
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 sm:mt-12 flex items-center gap-6 flex-wrap"
            >
              <div className="flex items-center gap-2">
                <div className="text-2xl sm:text-3xl font-bold text-solar-orange font-space-grotesk">500+</div>
                <div className="text-xs sm:text-sm text-gray-300">Happy<br />Clients</div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="flex items-center gap-2">
                <div className="text-2xl sm:text-3xl font-bold text-solar-orange font-space-grotesk">10+</div>
                <div className="text-xs sm:text-sm text-gray-300">Years<br />Experience</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-solar-orange/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-deep-blue/30 rounded-full blur-3xl" />
              
              {/* Main Image Placeholder */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-[4/3] bg-gradient-to-br from-solar-orange/20 to-deep-blue/20 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                  <div className="text-center text-white/50">
                    <div className="text-6xl mb-4">☀️</div>
                    <div className="text-sm">Solar Installation Image</div>
                  </div>
                </div>
              </div>

              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-solar-orange to-yellow-400 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">⚡</span>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-charcoal font-space-grotesk">180K+</div>
                    <div className="text-xs text-steel-gray">Installed Capacity</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/60"
        >
          <span className="text-xs uppercase tracking-wider">Scroll Down</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
