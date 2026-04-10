'use client';

import { motion } from 'framer-motion';
import { Target, Eye } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

export function MissionVision() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <SectionHeading
          tag="Our Purpose"
          title="Mission & Vision"
          subtitle="Driving sustainable energy solutions for a better tomorrow"
          align="center"
        />

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl border border-orange-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To empower homes and businesses across Madhya Pradesh with reliable, 
              efficient, and affordable solar energy solutions. We are committed to 
              delivering exceptional engineering, installation, and maintenance services 
              that maximize energy savings while minimizing environmental impact.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              Through innovation, quality craftsmanship, and customer-centric approach, 
              we strive to make solar energy accessible to everyone, contributing to 
              India's renewable energy goals and a sustainable future.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To be the most trusted and innovative solar energy solutions provider 
              in Central India, recognized for our technical excellence, customer 
              satisfaction, and contribution to environmental sustainability.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              We envision a future where every home and business harnesses the power 
              of the sun, reducing dependence on conventional energy sources and 
              creating a cleaner, greener planet for generations to come.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
