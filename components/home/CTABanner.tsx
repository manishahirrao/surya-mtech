"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";

const CTABanner: React.FC = () => {
  const phoneNumber = "+919993642777";
  const whatsappMessage = "Hi! I'd like to schedule a free solar consultation.";

  return (
    <section className="py-16 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Make the Switch to Solar?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Get a free consultation and start saving on your electricity bills today
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${phoneNumber}`}
              className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call {phoneNumber}
            </a>
            <a
              href={getWhatsAppLink(phoneNumber, whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
