import Link from 'next/link';
import { CheckCircle, Home, Phone, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '@/lib/utils';

export const metadata = {
  title: 'Thank You | Suryamtech Engineering',
  description: 'Thank you for contacting Suryamtech Engineering. We will get back to you soon.',
  robots: 'noindex, nofollow',
};

export default function ThankYouPage() {
  const whatsappNumber = '+919993642777';
  const whatsappMessage = "Hi! I just submitted a consultation form.";

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
            {/* Success Icon */}
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Thank You for Reaching Out!
            </h1>

            {/* Message */}
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              We've received your inquiry and our solar experts will get back to you 
              within <strong>24 hours</strong>. We're excited to help you start your 
              solar journey!
            </p>

            {/* What's Next Section */}
            <div className="bg-gradient-to-br from-orange-50 to-blue-50 rounded-2xl p-8 mb-8 text-left">
              <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">
                What Happens Next?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Confirmation Email
                    </h3>
                    <p className="text-gray-600 text-sm">
                      You'll receive a confirmation email shortly with your inquiry details
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Expert Consultation
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Our solar expert will contact you to discuss your requirements
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Free Site Assessment
                    </h3>
                    <p className="text-gray-600 text-sm">
                      We'll schedule a free site visit to evaluate your solar potential
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <p className="text-gray-700 font-semibold mb-4">
                Need immediate assistance?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+919993642777"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call Us Now
                </a>
                <a
                  href={getWhatsAppLink(whatsappNumber, whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Divider */}
            <div className="my-8 border-t border-gray-200" />

            {/* Return Home */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold transition-colors"
            >
              <Home className="w-5 h-5" />
              Return to Home
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 text-sm">
              Reference Number: <span className="font-mono font-semibold">#{Date.now().toString().slice(-8)}</span>
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Please save this reference number for your records
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
