import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import MetricsStrip from "@/components/MetricsStrip";
import ServicesGrid from "@/components/ServicesGrid";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import PricingTable from "@/components/PricingTable";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <HeroSection />
      <TrustBar />
      <ServicesGrid />
      <MetricsStrip />
      <CaseStudies />
      <Testimonials />
      <PricingTable />
      <FAQAccordion />
      <FinalCTA />
      <ContactForm />
      <Footer />
    </main>
  );
}
