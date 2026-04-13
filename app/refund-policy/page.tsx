import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | Suryamtech Engineering",
  description: "Refund and Cancellation Policy for Suryamtech Engineering - Learn about our refund terms and conditions.",
};

const RefundPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <h1 className="text-4xl font-bold text-midnight-blue mb-4">
            Refund Policy
          </h1>
          <p className="text-gray-600 mb-8">
            Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                1. Cancellation Policy
              </h2>
              <p className="text-gray-700 mb-4">
                You may cancel your service agreement under the following conditions:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li><strong>Before Site Survey:</strong> Full refund of any advance payment, minus processing fees</li>
                <li><strong>After Site Survey, Before Installation:</strong> Refund of 80% of advance payment</li>
                <li><strong>After Installation Begins:</strong> No refund, but you may transfer the service to another property (subject to feasibility)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                2. Refund Eligibility
              </h2>
              <p className="text-gray-700 mb-4">
                Refunds are applicable in the following scenarios:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Service cancellation as per the cancellation policy above</li>
                <li>Technical infeasibility determined during site assessment</li>
                <li>Failure to obtain necessary regulatory approvals (not due to customer's fault)</li>
                <li>Duplicate payment or billing errors</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                3. Non-Refundable Items
              </h2>
              <p className="text-gray-700 mb-4">
                The following are non-refundable:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Consultation and site assessment fees</li>
                <li>Custom-ordered equipment specific to your installation</li>
                <li>Completed installation work and materials already installed</li>
                <li>Government processing fees and documentation charges</li>
                <li>Third-party service charges</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                4. Refund Process
              </h2>
              <p className="text-gray-700 mb-4">
                To request a refund:
              </p>
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                <li>Submit a written refund request to suryamtechengg@gmail.com</li>
                <li>Include your service agreement number and reason for refund</li>
                <li>Our team will review your request within 5-7 business days</li>
                <li>If approved, refunds will be processed within 15-20 business days</li>
                <li>Refunds will be credited to the original payment method</li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                5. Warranty Claims
              </h2>
              <p className="text-gray-700">
                Equipment defects covered under manufacturer warranty do not qualify for refunds. Instead, we will repair or replace the defective equipment as per warranty terms. Installation workmanship issues will be corrected at no additional cost during the warranty period.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                6. Force Majeure
              </h2>
              <p className="text-gray-700">
                In case of events beyond our control (natural disasters, government restrictions, etc.), we will work with you to reschedule the service. Refunds in such cases will be evaluated on a case-by-case basis.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                7. Dispute Resolution
              </h2>
              <p className="text-gray-700">
                If you are not satisfied with our refund decision, you may escalate the matter by contacting our management team. We are committed to resolving all disputes fairly and promptly.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-midnight-blue mb-4">
                8. Contact Us
              </h2>
              <p className="text-gray-700">
                For refund requests or questions about this policy, please contact:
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

export default RefundPolicyPage;
