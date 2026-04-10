"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

interface Brochure {
  id: string;
  title: string;
  description: string;
  filename: string;
  thumbnail: string;
}

const brochures: Brochure[] = [
  {
    id: "brochure-1",
    title: "Our Major INC Projects",
    description: "Explore our portfolio of major industrial and commercial solar projects.",
    filename: "major-inc-projects.pdf",
    thumbnail: "/images/brochures/inc-projects-thumb.jpg",
  },
  {
    id: "brochure-2",
    title: "Go Solar & Save Your Electricity Bill",
    description: "Learn how solar energy can reduce your electricity costs by up to 70%.",
    filename: "go-solar-save-bill.pdf",
    thumbnail: "/images/brochures/save-bill-thumb.jpg",
  },
];

const BrochureSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-solar-orange/10 rounded-full mb-4">
            <FileText className="w-4 h-4 text-solar-orange" />
            <span className="text-sm font-semibold text-solar-orange uppercase tracking-wider">
              Download Resources
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal font-poppins mb-4">
            Free Solar Brochures
          </h2>
          <p className="text-lg text-steel-gray max-w-2xl mx-auto">
            Download our comprehensive guides to learn more about solar energy solutions and our projects.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {brochures.map((brochure, index) => (
            <motion.a
              key={brochure.id}
              href={`/brochures/${brochure.filename}`}
              download
              variants={staggerItem}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="bg-gradient-to-br from-cloud-white to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-silver-line">
                {/* Thumbnail */}
                <div className="aspect-[16/10] bg-gradient-to-br from-solar-orange/10 to-deep-blue/10 relative overflow-hidden">
                  {/* Placeholder for thumbnail */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <FileText className="w-16 h-16 text-solar-orange mx-auto mb-2" />
                      <div className="text-sm text-steel-gray">PDF Brochure</div>
                    </div>
                  </div>
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-solar-orange/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Download className="w-12 h-12 mx-auto mb-2 animate-bounce" />
                      <div className="font-semibold">Click to Download</div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-charcoal font-poppins mb-2 group-hover:text-solar-orange transition-colors">
                    {brochure.title}
                  </h3>
                  <p className="text-steel-gray text-sm mb-4">
                    {brochure.description}
                  </p>
                  
                  {/* Download Button */}
                  <div className="flex items-center gap-2 text-solar-orange font-medium text-sm group-hover:gap-3 transition-all">
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-steel-gray">
            Need more information? Contact us at{" "}
            <a
              href="mailto:suryamtechengg@gmail.com"
              className="text-solar-orange hover:underline font-medium"
            >
              suryamtechengg@gmail.com
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BrochureSection;
