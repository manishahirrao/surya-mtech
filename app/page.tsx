import HeroSection from "@/components/home/HeroSection";
import AboutStrip from "@/components/home/AboutStrip";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ConsultationForm from "@/components/home/ConsultationForm";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import ClientLogos from "@/components/home/ClientLogos";
import Testimonials from "@/components/home/Testimonials";
import BrochureSection from "@/components/home/BrochureSection";
import { localBusinessSchema } from "@/lib/data/metadata";

export default function Home() {
  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      
      <HeroSection />
     
      <AboutStrip />
       
      <ServicesSection />
      <WhyChooseUs />
      
      
      <PortfolioPreview />
      <ClientLogos />
      <Testimonials />
      <BrochureSection />
      <ConsultationForm />
    </>
  );
}
