'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import { getWhatsAppLink } from '@/lib/utils';

export function ContactInfo() {
  const whatsappNumber = '+919993642777';
  const whatsappMessage = "Hi! I'd like to inquire about your solar services.";

  return (
    <div className="space-y-6">
      {/* Contact Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <MapPin className="w-6 h-6 text-orange-500" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Visit Our Office</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              SHOP NO-22, NEW MARKET<br />
              Govindpura, Bhopal<br />
              Madhya Pradesh 462023
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Phone className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
            <a
              href="tel:+919644393777"
              className="text-gray-600 hover:text-blue-600 transition-colors block text-sm mb-1"
            >
              +91 9644393777
            </a>
            <a
              href="tel:+919993642777"
              className="text-gray-600 hover:text-blue-600 transition-colors block text-sm"
            >
              +91 9993642777
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <MessageCircle className="w-6 h-6 text-green-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 mb-2">WhatsApp</h3>
            <p className="text-gray-600 text-sm mb-3">
              Chat with us instantly on WhatsApp
            </p>
            <a
              href={getWhatsAppLink(whatsappNumber, whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Mail className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
            <a
              href="mailto:suryamtechengg@gmail.com"
              className="text-gray-600 hover:text-purple-600 transition-colors text-sm"
            >
              suryamtechengg@gmail.com
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6 text-orange-500" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Business Hours</h3>
            <p className="text-gray-600 text-sm">
              Monday - Saturday: 9:00 AM - 6:00 PM<br />
              Sunday: Closed
            </p>
          </div>
        </div>
      </motion.div>

      {/* Map Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden aspect-video"
      >
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          <div className="text-center">
            <MapPin className="w-12 h-12 mx-auto mb-2" />
            <p className="text-sm">Google Maps Embed</p>
            <p className="text-xs">Govindpura, Bhopal, MP</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
