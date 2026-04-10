'use client';

import { motion } from 'framer-motion';
import { Leaf, Users, TrendingUp } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const values = [
  {
    icon: Leaf,
    title: 'Environmental Sensitivity',
    description: 'We prioritize eco-friendly practices and sustainable solutions that minimize carbon footprint and protect our planet for future generations.',
    color: 'green'
  },
  {
    icon: Users,
    title: 'Personalized Solutions',
    description: 'Every client is unique. We design customized solar systems tailored to your specific energy needs, budget, and property requirements.',
    color: 'orange'
  },
  {
    icon: TrendingUp,
    title: 'Performance Measures',
    description: 'We deliver measurable results with guaranteed performance metrics, ongoing monitoring, and transparent reporting of your solar system efficiency.',
    color: 'blue'
  }
];

export function ValuesSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <SectionHeading
          tag="What We Stand For"
          title="Our Core Values"
          subtitle="The principles that guide everything we do"
          align="center"
        />

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {values.map((value, index) => {
            const Icon = value.icon;
            const colorClasses = {
              green: {
                bg: 'bg-green-500',
                border: 'border-green-100',
                gradient: 'from-green-50'
              },
              orange: {
                bg: 'bg-orange-500',
                border: 'border-orange-100',
                gradient: 'from-orange-50'
              },
              blue: {
                bg: 'bg-blue-600',
                border: 'border-blue-100',
                gradient: 'from-blue-50'
              }
            }[value.color] || {
              bg: 'bg-gray-500',
              border: 'border-gray-100',
              gradient: 'from-gray-50'
            };

            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-gradient-to-br ${colorClasses.gradient} to-white p-8 rounded-2xl border ${colorClasses.border} hover:shadow-xl transition-shadow duration-300`}
              >
                <div className={`w-16 h-16 ${colorClasses.bg} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
