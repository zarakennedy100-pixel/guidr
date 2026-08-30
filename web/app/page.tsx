import { Footer } from "@/components/Footer";
import { StickyNav } from "@/components/StickyNav";
import { EarlyPartnersSection } from "@/components/sections/EarlyPartnersSection";
import { EnterpriseUseCasesSection } from "@/components/sections/EnterpriseUseCasesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { WhatGuidrIsSection } from "@/components/sections/WhatGuidrIsSection";
import { WaitlistSection } from "@/components/sections/WaitlistSection";

export default function LandingPage() {
  return (
    <>
      <StickyNav />
      <main>
        <HeroSection />
        <ProblemSection />
        <WhatGuidrIsSection />
        <EnterpriseUseCasesSection />
        <HowItWorksSection />
        <EarlyPartnersSection />
        <WaitlistSection />
      </main>
      <Footer />
    </>
  );
}
