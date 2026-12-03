import DreamSection from "@/components/DreamSection";
import FaqSection from "@/components/FaqSection";
import WorkSection from "@/components/WorkSection";
import FeedbackSection from "@/components/FeedbackSection";
import Hero from "@/components/Hero";
import PricingSection from "@/components/PricingSection";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import StageMotion from "@/components/StageMotion";

export default function HomePage() {
  return (
    <>
      <StageMotion />
      <div className="stage">
        <SiteNav />
        <main>
          <Hero />
        <WorkSection />
        <DreamSection />
        <div className="section-stroke" style={{ top: 3495 }} aria-hidden="true" />
        <FeedbackSection />
        <PricingSection />
        <FaqSection />
          <SiteFooter />
        </main>
      </div>
    </>
  );
}
