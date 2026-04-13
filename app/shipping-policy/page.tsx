import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy | Suryamtech Engineering",
  description: "Shipping and Delivery Policy for Suryamtech Engineering - Learn about our equipment delivery and installation process.",
};

const ShippingPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <h1 className="text-4xl font-bold text-midnight-blue mb-4">
            Shipping & Delivery Policy
          </h1>
          <p className="text-gray-600 mb-8">
            Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                1. Service Delivery Overview
              </h2>
              <p className="text-gray-700">
                Suryamtech Engineering provides on-site solar installation services. Unlike traditional product shipping, our service involves delivering equipment directly to your location and completing the installation. This policy outlines our equipment delivery and installation process.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                2. Service Area
              </h2>
              <p className="text-gray-700 mb-4">
                We primarily serve the following areas:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li><strong>Primary Service Area:</strong> Bhopal and surrounding districts in Madhya Pradesh</li>
                <li><strong>Extended Service Area:</strong> Other locations in Madhya Pradesh (subject to feasibility assessment)</li>
                <li><strong>Special Projects:</strong> We may consider projects outside Madhya Pradesh on a case-by-case basis</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                3. Equipment Delivery Process
              </h2>
              <p className="text-gray-700 mb-4">
                Our equipment delivery follows these steps:
              </p>
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                <li><strong>Order Confirmation:</strong> After site assessment and agreement signing</li>
                <li><strong>Equipment Procurement:</strong> 7-14 days for standard equipment</li>
                <li><strong>Delivery Scheduling:</strong> We will coordinate a delivery date with you</li>
                <li><strong>On-Site Delivery:</strong> Equipment delivered directly to your installation site</li>
                <li><strong>Installation:</strong> Our team begins installation immediately or as scheduled</li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                4. Delivery Timeline
              </h2>
              <p className="text-gray-700 mb-4">
                Typical timelines for our service delivery:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li><strong>Site Assessment:</strong> Within 2-3 business days of request</li>
                <li><strong>Quotation & Agreement:</strong> 1-2 business days after assessment</li>
                <li><strong>Equipment Procurement:</strong> 7-14 days after agreement</li>
                <li><strong>Installation:</strong> 2-5 days depending on system size</li>
                <li><strong>Grid Connection:</strong> Subject to utility company approval (typically 7-30 days)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                5. Delivery Charges
              </h2>
              <p className="text-gray-700 mb-4">
                Equipment delivery and transportation costs are included in our service quotation. Additional charges may apply for:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Remote locations beyond our standard service area</li>
                <li>Difficult access sites requiring special equipment</li>
                <li>Rush delivery requests (subject to availability)</li>
                <li>Multiple delivery trips due to customer rescheduling</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                6. Delivery Requirements
              </h2>
              <p className="text-gray-700 mb-4">
                To ensure smooth delivery and installation, please ensure:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Clear access to the installation site</li>
                <li>Adequate space for equipment storage during installation</li>
                <li>Availability of someone at the site to receive equipment</li>
                <li>All necessary permissions and approvals are in place</li>
                <li>Power and water access for installation work</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                7. Inspection Upon Delivery
              </h2>
              <p className="text-gray-700">
                Our team will inspect all equipment upon delivery to ensure it is in perfect condition. If any damage is noticed during delivery, we will document it and arrange for replacement before installation begins. You are welcome to inspect the equipment with our team.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                8. Delays and Rescheduling
              </h2>
              <p className="text-gray-700 mb-4">
                Delivery may be delayed due to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Weather conditions affecting transportation or installation</li>
                <li>Equipment availability from manufacturers</li>
                <li>Regulatory approval delays</li>
                <li>Customer request for rescheduling</li>
              </ul>
              <p className="text-gray-700 mt-4">
                We will notify you immediately of any delays and work to minimize inconvenience.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                9. Contact for Delivery Queries
              </h2>
              <p className="text-gray-700">
                For questions about equipment delivery or installation scheduling:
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

export default ShippingPolicyPage;
