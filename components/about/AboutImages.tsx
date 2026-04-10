'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export function AboutImages() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Parallax effect - subtle y-axis movement
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section ref={containerRef} className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left side - Overlapping images with parallax */}
          <div className="relative h-[500px] md:h-[600px]">
            {/* Background image - larger, positioned back */}
            <motion.div
              style={{ y: y1 }}
              className="absolute top-0 left-0 w-[70%] h-[60%] rounded-2xl overflow-hidden shadow-2xl z-10"
            >
              <div className="relative w-full h-full bg-gradient-to-br from-orange-200 to-orange-100">
                {/* Placeholder for solar installation image */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  <span className="text-sm">Solar Installation Image</span>
                </div>
              </div>
            </motion.div>

            {/* Foreground image - smaller, positioned front */}
            <motion.div
              style={{ y: y2 }}
              className="absolute bottom-0 right-0 w-[70%] h-[60%] rounded-2xl overflow-hidden shadow-2xl z-20"
            >
              <div className="relative w-full h-full bg-gradient-to-br from-blue-200 to-blue-100">
                {/* Placeholder for aerial view image */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  <span className="text-sm">Aerial View Image</span>
                </div>
              </div>
            </motion.div>

            {/* Decorative element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl z-0" />
          </div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Transforming Energy Landscapes Across Madhya Pradesh
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              With over a decade of experience and 180K+ installed capacity, 
              Suryamtech Engineering has established itself as a leader in solar 
              energy solutions across Central India.
            </p>
            <p className="text-gray-700 leading-relaxed">
              From residential rooftops to large-scale commercial installations, 
              our team of certified engineers and technicians delivers excellence 
              at every stage of your solar journey.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                <div className="text-3xl font-bold text-orange-600">500+</div>
                <div className="text-sm text-gray-600 mt-1">Happy Clients</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <div className="text-3xl font-bold text-blue-600">12K+</div>
                <div className="text-sm text-gray-600 mt-1">Systems Installed</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
