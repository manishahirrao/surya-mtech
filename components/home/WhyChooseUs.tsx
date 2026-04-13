"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Zap, Award, Wrench } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProgressBar from "@/components/ui/ProgressBar";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Shield,Users,Headphones } from "lucide-react";

const whyChooseUs = [
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Premium equipment from trusted manufacturers with comprehensive warranties and certifications.'
  },
  {
    icon: Award,
    title: 'Expert Team',
    description: 'Certified engineers and technicians with 10+ years of experience in solar installations.'
  },
  {
    icon: Users,
    title: 'Customer First',
    description: '500+ satisfied clients with personalized solutions tailored to your specific needs.'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated customer support and maintenance services for uninterrupted solar performance.'
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-orange-500 uppercase tracking-wider">
              Why Suryamtech
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Why Choose Us
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              We combine technical expertise, quality equipment, and customer-centric 
              approach to deliver exceptional solar solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-orange-500" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </section>
  );
};

export default WhyChooseUs;
