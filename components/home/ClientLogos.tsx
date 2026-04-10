"use client";

import React from "react";
import { motion } from "framer-motion";
import { clients } from "@/lib/data/clients";

const ClientLogos: React.FC = () => {
  // Duplicate clients array for seamless infinite scroll
  const duplicatedClients = [...clients, ...clients];

  return (
    <section className="py-16 bg-cloud-white border-y border-silver-line overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-charcoal font-poppins mb-2">
          Trusted by Leading Organizations
        </h2>
        <p className="text-center text-steel-gray">
          Proud to serve 500+ clients across Madhya Pradesh
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-cloud-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-cloud-white to-transparent z-10" />

        {/* Scrolling Logos */}
        <div className="flex overflow-hidden">
          <motion.div
            className="flex gap-12 items-center"
            animate={{
              x: [0, -1920], // Adjust based on total width
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {duplicatedClients.map((client, index) => (
              <div
                key={`${client.id}-${index}`}
                className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
              >
                {/* Placeholder for client logo */}
                <div className="text-center">
                  <div className="w-32 h-16 bg-white rounded-lg shadow-sm border border-silver-line flex items-center justify-center">
                    <span className="text-xs text-steel-gray font-medium px-2 text-center line-clamp-2">
                      {client.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Stats Below */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-solar-orange font-space-grotesk">500+</div>
            <div className="text-sm text-steel-gray mt-1">Happy Clients</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-solar-orange font-space-grotesk">180K+</div>
            <div className="text-sm text-steel-gray mt-1">Installed Capacity</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-solar-orange font-space-grotesk">12K+</div>
            <div className="text-sm text-steel-gray mt-1">Systems Installed</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-solar-orange font-space-grotesk">10+</div>
            <div className="text-sm text-steel-gray mt-1">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
