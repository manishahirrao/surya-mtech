"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { getWhatsAppLink } from "@/lib/utils";

const CTABanner: React.FC = () => {
  const phoneNumber = "+919993642777";
  const whatsappMessage = "Hi! I'd like to schedule a free solar consultation.";

  return (
    <section className="py-20 bg-gradient-to-r from-solar-orange via-orange-500 to-yellow-400 relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-poppins mb-4">
            Ready to Go Solar?
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Schedule a Free Consultation Today
          </p>

          {/* Phone Number Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm px-8 py-4 rounded-full mb-8 border-2 border-white/30"
          >
            <Phone className="w-6 h-6 text-white" />
            <a 
              href={`tel:${phoneNumber}`}
              className="text-2xl md:text-3xl font-bold text-white font-space-grotesk hover:scale-105 transition-transform"
            >
              {phoneNumber}
            </a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              href={`tel:${phoneNumber}`}
              variant="secondary"
              size="lg"
              icon={<Phone className="w-5 h-5" />}
              className="bg-white text-solar-orange hover:bg-gray-100 min-w-[200px]"
            >
              Call Now
            </Button>
            <Button
              href={getWhatsAppLink(phoneNumber, whatsappMessage)}
              variant="whatsapp"
              size="lg"
              icon={<MessageCircle className="w-5 h-5" />}
              className="min-w-[200px]"
            >
              WhatsApp Us
            </Button>
          </motion.div>

          {/* Trust Badge */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-white/80 text-sm"
          >
            ✓ Free Consultation • ✓ No Obligation • ✓ Expert Advice
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
