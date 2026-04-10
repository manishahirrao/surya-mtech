"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { isValidPhoneNumber } from "@/lib/utils";
import { fadeUp } from "@/lib/animations";

interface FormData {
  fullName: string;
  whatsappNumber: string;
  secondaryContact: string;
  city: string;
  monthlyBill: string;
  message?: string;
}

interface ConsultationFormProps {
  includeMessage?: boolean;
  redirectUrl?: string;
}

const billRanges = [
  "Less than ₹1000",
  "₹1000-2000",
  "₹3000-4000",
  "₹4000-5000",
  "₹5000-8000",
  "₹8000-10000",
  "₹10000+",
];

const ConsultationForm: React.FC<ConsultationFormProps> = ({
  includeMessage = false,
  redirectUrl = "/thank-you",
}) => {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    whatsappNumber: "",
    secondaryContact: "",
    city: "",
    monthlyBill: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name";
    }

    if (!formData.whatsappNumber.trim()) {
      newErrors.whatsappNumber = "Please enter your WhatsApp number";
    } else if (!isValidPhoneNumber(formData.whatsappNumber)) {
      newErrors.whatsappNumber = "Please enter a valid 10-digit phone number";
    }

    if (!formData.monthlyBill) {
      newErrors.monthlyBill = "Please select your monthly electricity bill range";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate form submission (replace with actual API call)
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // In production, integrate with Formspree or EmailJS here
      console.log("Form submitted:", formData);
      
      setSubmitSuccess(true);
      
      // Redirect after 2 seconds
      setTimeout(() => {
        window.location.href = redirectUrl;
      }, 2000);
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Something went wrong. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="w-20 h-20 bg-solar-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-solar-green" />
        </div>
        <h3 className="text-2xl font-bold text-charcoal font-poppins mb-2">
          Thank You!
        </h3>
        <p className="text-steel-gray">
          Your consultation request has been submitted. Redirecting...
        </p>
      </motion.div>
    );
  }

  return (
    <section className="py-20 bg-cloud-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="Get Started"
          title="Schedule a Free Consultation"
          subtitle="Fill out the form below and our solar experts will contact you within 24 hours."
          align="center"
        />

        <motion.form
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-8 border border-silver-line"
        >
          <div className="space-y-6">
            {/* Full Name */}
            <Input
              label="Full Name"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              error={errors.fullName}
              placeholder="Enter your full name"
              required
            />

            {/* WhatsApp Number */}
            <Input
              label="WhatsApp Number"
              name="whatsappNumber"
              type="tel"
              value={formData.whatsappNumber}
              onChange={handleChange}
              error={errors.whatsappNumber}
              placeholder="10-digit mobile number"
              required
            />

            {/* Secondary Contact */}
            <Input
              label="Secondary Contact"
              name="secondaryContact"
              type="tel"
              value={formData.secondaryContact}
              onChange={handleChange}
              placeholder="Alternate contact number (optional)"
            />

            {/* City */}
            <Input
              label="City"
              name="city"
              type="text"
              value={formData.city}
              onChange={handleChange}
              placeholder="Your city"
            />

            {/* Monthly Electricity Bill */}
            <div>
              <label
                htmlFor="monthlyBill"
                className="block text-sm font-medium text-charcoal mb-2"
              >
                Monthly Electricity Bill
                <span className="text-solar-orange ml-1">*</span>
              </label>
              <select
                id="monthlyBill"
                name="monthlyBill"
                value={formData.monthlyBill}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 text-base text-charcoal bg-white border border-silver-line rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-solar-orange focus:border-transparent"
              >
                <option value="">Select your bill range</option>
                {billRanges.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
              {errors.monthlyBill && (
                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {errors.monthlyBill}
                </p>
              )}
            </div>

            {/* Message (optional, for contact page) */}
            {includeMessage && (
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-charcoal mb-2"
                >
                  Message / Query
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your solar requirements..."
                  className="w-full px-4 py-3 text-base text-charcoal bg-white border border-silver-line rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-solar-orange focus:border-transparent resize-none"
                />
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
              icon={!isSubmitting ? <Send className="w-5 h-5" /> : undefined}
              className="w-full"
            >
              {isSubmitting ? "Submitting..." : "Submit Consultation Request"}
            </Button>

            {/* Privacy Note */}
            <p className="text-xs text-steel-gray text-center">
              By submitting this form, you agree to our{" "}
              <a href="/privacy" className="text-solar-orange hover:underline">
                Privacy Policy
              </a>
              . We respect your privacy and will never share your information.
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default ConsultationForm;
