"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users } from "lucide-react";
import Button from "@/components/ui/Button";
import { fadeLeft, fadeRight } from "@/lib/animations";

const AboutStrip: React.FC = () => {
  return (
    <section className="py-20 bg-cloud-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeLeft}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-solar-orange/10 to-deep-blue/10 flex items-center justify-center">
                <div className="text-center text-steel-gray">
                  <div className="text-6xl mb-4">🏗️</div>
                  <div className="text-sm">Solar Installation Image</div>
                </div>
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-solar-orange/20 rounded-full blur-2xl -z-10" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeRight}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-solar-orange/10 rounded-full mb-6">
              <span className="text-sm font-semibold text-solar-orange uppercase tracking-wider">
                About Us
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-charcoal font-poppins mb-6">
              Who We Are: Suryamtech's Vision
            </h2>

            <div className="space-y-4 text-steel-gray mb-8">
              <p>
                Suryamtech Engineering is a premier solar rooftop service provider based in Bhopal, 
                Madhya Pradesh. We specialize in delivering comprehensive solar solutions that combine 
                cutting-edge technology with sustainable practices.
              </p>
              <p>
                Our mission is to make clean, renewable energy accessible to every home and business 
                in Central India. With over a decade of experience, we've successfully installed 180K+ 
                capacity across 12,000+ systems, serving 500+ satisfied clients.
              </p>
              <p>
                We believe in building long-term relationships with our clients through exceptional 
                service, transparent pricing, and unwavering commitment to quality. Every project we 
                undertake is a step towards a greener, more sustainable future.
              </p>
            </div>

            {/* Stats Pills */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl shadow-sm border border-silver-line">
                <div className="w-10 h-10 bg-solar-orange/10 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-solar-orange" />
                </div>
                <div>
                  <div className="text-xl font-bold text-charcoal font-space-grotesk">180K+</div>
                  <div className="text-xs text-steel-gray">Installed Capacity</div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl shadow-sm border border-silver-line">
                <div className="w-10 h-10 bg-deep-blue/10 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-deep-blue" />
                </div>
                <div>
                  <div className="text-xl font-bold text-charcoal font-space-grotesk">12K+</div>
                  <div className="text-xs text-steel-gray">WTGs Installed</div>
                </div>
              </div>
            </div>

            <Button
              href="/about"
              variant="primary"
              size="lg"
              icon={<ArrowRight className="w-5 h-5" />}
            >
              Learn More About Us
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutStrip;
