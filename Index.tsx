import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import QuickActions from "@/components/sections/QuickActions";
import ServicesSection from "@/components/sections/ServicesSection";
import StatsSection from "@/components/sections/StatsSection";
import HowItWorks from "@/components/sections/HowItWorks";
import FleetSection from "@/components/sections/FleetSection";
import GovernmentSection from "@/components/sections/GovernmentSection";
import CoverageSection from "@/components/sections/CoverageSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import AboutSection from "@/components/sections/AboutSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import FooterSection from "@/components/sections/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <QuickActions />
      <ServicesSection />
      <StatsSection />
      <HowItWorks />
      <FleetSection />
      <GovernmentSection />
      <CoverageSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <AboutSection />
      <FAQSection />
      <CTASection />
      <FooterSection />
    </div>
  );
};

export default Index;
