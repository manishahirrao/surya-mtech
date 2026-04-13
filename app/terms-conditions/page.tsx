import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Suryamtech Engineering",
  description: "Terms and Conditions for Suryamtech Engineering services - Read our terms of service and usage policies.",
};

const TermsConditionsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <h1 className="text-4xl font-bold text-midnight-blue mb-4">
            Terms & Conditions
          </h1>
          <p className="text-gray-600 mb-8">
            Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-700">
                By accessing and using the services of Suryamtech Engineering, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                2. Services
              </h2>
              <p className="text-gray-700 mb-4">
                Suryamtech Engineering provides solar rooftop installation, maintenance, and related services. Our services include:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Solar EPC (Engineering, Procurement, and Construction)</li>
                <li>Rooftop solar panel installation</li>
                <li>Solar system maintenance and cleaning</li>
                <li>Consultation and site assessment</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                3. Service Agreement
              </h2>
              <p className="text-gray-700 mb-4">
                Upon engaging our services, you agree to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Provide accurate information about your property and requirements</li>
                <li>Allow access to your property for installation and maintenance</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Make timely payments as per the agreed schedule</li>
                <li>Maintain the solar system as per our recommendations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                4. Pricing and Payment
              </h2>
              <p className="text-gray-700 mb-4">
                All prices are quoted in Indian Rupees (INR) and are subject to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Site assessment and final quotation approval</li>
                <li>Payment terms as specified in the service agreement</li>
                <li>Additional charges for modifications or extra services</li>
                <li>Applicable taxes and government subsidies</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                5. Installation and Timeline
              </h2>
              <p className="text-gray-700">
                We strive to complete installations within the agreed timeline. However, delays may occur due to weather conditions, regulatory approvals, or unforeseen circumstances. We will keep you informed of any changes to the schedule.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                6. Warranty and Maintenance
              </h2>
              <p className="text-gray-700 mb-4">
                Our solar systems come with manufacturer warranties on equipment. We provide:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Installation workmanship warranty</li>
                <li>Equipment warranties as per manufacturer terms</li>
                <li>Optional maintenance packages</li>
                <li>Technical support during warranty period</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                7. Limitation of Liability
              </h2>
              <p className="text-gray-700">
                Suryamtech Engineering shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our liability is limited to the amount paid for the specific service in question.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                8. Cancellation and Refund
              </h2>
              <p className="text-gray-700">
                Cancellation and refund policies are outlined in our separate Refund Policy. Please refer to that document for detailed information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                9. Governing Law
              </h2>
              <p className="text-gray-700">
                These Terms and Conditions are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Bhopal, Madhya Pradesh.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                10. Contact Information
              </h2>
              <p className="text-gray-700">
                For questions about these Terms and Conditions, please contact us:
              </p>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-700">
                  <strong>Suryamtech Engineering</strong><br />
                  SHOP NO-22, NEW MARKET, Govindpura<br />
                  Bhopal, Madhya Pradesh 462023<br />
                  Email: suryamtechengg@gmail.com<br />
                  Phone: +91 9644393777
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditionsPage;
