import { servicesMetadata } from '@/lib/data/metadata';
import { services } from '@/lib/data/services';
import ServiceCard from '@/components/home/ServiceCard';
import { ProcessTimeline } from '@/components/services/ProcessTimeline';
import CTABanner from '@/components/home/CTABanner';
import { Shield, Award, Users, Headphones } from 'lucide-react';

export const metadata = servicesMetadata;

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

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      {/* Page Header Banner */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-500 py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="flex items-center gap-2 text-sm text-blue-100 mb-4">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <span>/</span>
            <span className="text-white">Services</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Solar Services
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Comprehensive solar energy solutions from consultation to maintenance
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-orange-500 uppercase tracking-wider">
              What We Offer
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Complete Solar Solutions
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              From residential rooftops to large commercial installations, we provide 
              end-to-end solar energy services tailored to your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.description}
                href={service.href}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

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

      {/* Process Timeline */}
      <ProcessTimeline />

      {/* Government Subsidy Information */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 md:p-12 rounded-3xl border border-green-200">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    Government Subsidy Projects
                  </h2>
                  <p className="text-gray-700">
                    Take advantage of government solar subsidies and reduce your installation costs
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-green-100">
                  <h3 className="font-bold text-gray-900 mb-2">Eligibility Criteria</h3>
                  <ul className="text-gray-700 text-sm space-y-1 list-disc list-inside">
                    <li>Residential consumers with sanctioned load</li>
                    <li>Own house or written consent from owner</li>
                    <li>Adequate shadow-free rooftop space</li>
                    <li>Valid electricity connection</li>
                  </ul>
                </div>

                <div className="bg-white p-4 rounded-xl border border-green-100">
                  <h3 className="font-bold text-gray-900 mb-2">Subsidy Benefits</h3>
                  <ul className="text-gray-700 text-sm space-y-1 list-disc list-inside">
                    <li>Up to 40% subsidy for systems up to 3kW</li>
                    <li>Up to 20% subsidy for systems above 3kW up to 10kW</li>
                    <li>Direct benefit transfer to consumer account</li>
                    <li>Net metering facility for grid-connected systems</li>
                  </ul>
                </div>

                <div className="bg-white p-4 rounded-xl border border-green-100">
                  <h3 className="font-bold text-gray-900 mb-2">Application Process</h3>
                  <p className="text-gray-700 text-sm mb-2">
                    We handle the complete subsidy application process:
                  </p>
                  <ul className="text-gray-700 text-sm space-y-1 list-disc list-inside">
                    <li>Eligibility assessment and documentation</li>
                    <li>Online application submission on National Portal</li>
                    <li>Liaison with DISCOM and government departments</li>
                    <li>Installation as per subsidy guidelines</li>
                    <li>Post-installation inspection and subsidy disbursement</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-green-200">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>Note:</strong> Subsidy schemes and rates are subject to government policies 
                  and may vary. Contact us for the latest information and personalized guidance.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
                >
                  Get Subsidy Assistance
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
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
                name: 'Services',
                item: 'https://suryamtechsolar.com/services'
              }
            ]
          })
        }}
      />

      {/* Structured Data - Service Schema for each service */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            services.map((service) => ({
              '@context': 'https://schema.org',
              '@type': 'Service',
              serviceType: service.title,
              description: service.description,
              provider: {
                '@type': 'LocalBusiness',
                name: 'Suryamtech Engineering',
                url: 'https://suryamtechsolar.com'
              },
              areaServed: {
                '@type': 'State',
                name: 'Madhya Pradesh'
              }
            }))
          )
        }}
      />
    </main>
  );
}
