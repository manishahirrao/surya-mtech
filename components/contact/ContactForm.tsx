"use client";

import React from "react";
import ConsultationForm from "@/components/home/ConsultationForm";

const ContactForm: React.FC = () => {
  return <ConsultationForm includeMessage={true} redirectUrl="/thank-you" />;
};

export default ContactForm;
