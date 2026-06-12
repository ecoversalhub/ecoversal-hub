import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Ingredients } from "@/components/Ingredients";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function App() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <Navigation />
      <Hero />
      <BeforeAfter />
      <Ingredients />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
