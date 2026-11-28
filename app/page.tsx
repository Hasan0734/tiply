import Hero from "@/components/Hero";
import PopularCreators from "@/components/PopularCreators";
import HowItWorks from "@/components/HowItWorks";
import FeaturesSection from "@/components/FeaturesSection";
import FinalCTASection from "@/components/FinalCTASection";


export default function Home() {
  return (
    <main className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-20 space-y-24 sm:space-y-32">
      <Hero />
      <PopularCreators />
      <HowItWorks />
      <FeaturesSection />
      <FinalCTASection />
    </main>
  );
}
