import { MissionVision } from '@/components/about/MissionVision';
import { ValuesSection } from '@/components/about/ValuesSection';
import { AboutImages } from '@/components/about/AboutImages';
import CTABanner from '@/components/home/CTABanner';
import { CheckCircle, Play, MapPin, Mail, Phone } from 'lucide-react';
import { aboutMetadata } from '@/lib/data/metadata';

export const metadata = aboutMetadata;

const benefits = [
  'Ongoing product innovation and technology upgrades',
  'Comprehensive warranty and after-sales support',
  'Performance monitoring and optimization services'
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Page Header Banner */}
      <section className="relative bg-gradient-to-r from-orange-600 to-orange-500 py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="flex items-center gap-2 text-sm text-orange-100 mb-4">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <span>/</span>
            <span className="text-white">About Us</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            About Suryamtech Engineering
          </h1>
          <p className="text-xl text-orange-100 mt-4 max-w-2xl">
            Leading solar energy solutions provider in Bhopal, Madhya Pradesh
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <MissionVision />

      {/* Our Values */}
      <ValuesSection />

      {/* Company Images */}
      <AboutImages />

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Offering Benefits Through Ongoing Product Innovation
            </h2>
            <p className="text-gray-700 text-lg mb-8">
              We continuously invest in research, training, and technology to ensure 
              our clients receive the most advanced and efficient solar solutions available.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 hover:border-orange-300 transition-colors"
                >
                  <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
                  <p className="text-left text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-br from-orange-100 to-blue-100 rounded-3xl overflow-hidden shadow-2xl aspect-video group cursor-pointer">
              {/* Placeholder for video thumbnail */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Play className="w-10 h-10 text-orange-500 ml-1" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Watch Our Story
                  </h3>
                  <p className="text-gray-700">
                    See how we're transforming energy landscapes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {/* Address */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Visit Us</h3>
                <p className="text-gray-300 text-sm">
                  SHOP NO-22, NEW MARKET<br />
                  Govindpura, Bhopal, MP 462023
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Email Us</h3>
                <a
                  href="mailto:suryamtechengg@gmail.com"
                  className="text-gray-300 text-sm hover:text-orange-400 transition-colors"
                >
                  suryamtechengg@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Call Us</h3>
                <a
                  href="tel:+919644393777"
                  className="text-gray-300 text-sm hover:text-orange-400 transition-colors block"
                >
                  +91 9644393777
                </a>
                <a
                  href="tel:+919993642777"
                  className="text-gray-300 text-sm hover:text-orange-400 transition-colors block"
                >
                  +91 9993642777
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner />

      {/* Structured Data - BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://suryamtechsolar.com'
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'About Us',
                item: 'https://suryamtechsolar.com/about'
              }
            ]
          })
        }}
      />
    </main>
  );
}
