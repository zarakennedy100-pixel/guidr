import { StickyNav } from "@/components/StickyNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { InsightSection } from "@/components/sections/InsightSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { WaitlistSection } from "@/components/sections/WaitlistSection";

export default function LandingPage() {
  return (
    <>
      <StickyNav />
      <main>
        <HeroSection />
        <ProblemSection />
        <InsightSection />
        <HowItWorksSection />
        <WaitlistSection />
      </main>
    </>
  );
}
