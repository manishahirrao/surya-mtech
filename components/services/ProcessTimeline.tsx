'use client';

import { motion } from 'framer-motion';
import { Phone, MapPin, Pencil, Hammer, CheckCircle } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const steps = [
  {
    number: 1,
    title: 'Consultation',
    description: 'Free initial consultation to understand your energy needs, budget, and site requirements.',
    icon: Phone,
    color: 'orange'
  },
  {
    number: 2,
    title: 'Site Survey',
    description: 'Comprehensive site assessment including structural analysis, shading study, and energy audit.',
    icon: MapPin,
    color: 'blue'
  },
  {
    number: 3,
    title: 'Design',
    description: 'Custom system design with optimal panel placement, inverter sizing, and ROI projections.',
    icon: Pencil,
    color: 'green'
  },
  {
    number: 4,
    title: 'Installation',
    description: 'Professional installation by certified technicians with quality materials and safety standards.',
    icon: Hammer,
    color: 'purple'
  },
  {
    number: 5,
    title: 'Handover',
    description: 'System commissioning, documentation, training, and ongoing support for optimal performance.',
    icon: CheckCircle,
    color: 'orange'
  }
];

export function ProcessTimeline() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <SectionHeading
          tag="Our Process"
          title="How We Work"
          subtitle="A streamlined 5-step process from consultation to handover"
          align="center"
        />

        <div className="relative mt-16">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-orange-200 via-blue-200 to-orange-200 -translate-y-1/2" />

          {/* Steps */}
          <div className="grid md:grid-cols-5 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const colorClasses = {
                orange: {
                  bg: 'bg-orange-500',
                  border: 'border-orange-200',
                  text: 'text-orange-600'
                },
                blue: {
                  bg: 'bg-blue-600',
                  border: 'border-blue-200',
                  text: 'text-blue-600'
                },
                green: {
                  bg: 'bg-green-500',
                  border: 'border-green-200',
                  text: 'text-green-600'
                },
                purple: {
                  bg: 'bg-purple-600',
                  border: 'border-purple-200',
                  text: 'text-purple-600'
                }
              }[step.color] || {
                bg: 'bg-gray-500',
                border: 'border-gray-200',
                text: 'text-gray-600'
              };

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center relative"
                >
                  {/* Number badge */}
                  <div className={`w-16 h-16 ${colorClasses.bg} rounded-full flex items-center justify-center mb-4 relative z-10 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Step number */}
                  <div className={`absolute top-0 right-0 w-8 h-8 ${colorClasses.bg} rounded-full flex items-center justify-center text-white font-bold text-sm z-20`}>
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className={`bg-white p-6 rounded-xl border-2 ${colorClasses.border} hover:shadow-xl transition-shadow duration-300`}>
                    <h3 className={`text-lg font-bold ${colorClasses.text} mb-2`}>
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
