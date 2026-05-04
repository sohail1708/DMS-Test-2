import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { PrismaHero } from "@/components/ui/prisma-hero";
import { OriginSection } from "@/components/ui/origin-section";
import { ProgrammesSection } from "@/components/ui/programmes-section";
import { WhyUsSection } from "@/components/ui/why-us-section";
import { FeesSection } from "@/components/ui/fees-section";
import { TestimonialsSection } from "@/components/ui/testimonials-section";
import { ContactSection } from "@/components/ui/contact-section";
import { FooterTaped } from "@/components/ui/footer-taped-design";
import { TopNav } from "@/components/ui/top-nav";
import { Toaster } from "@/components/ui/sonner";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const ref = useRef<HTMLDivElement>(null);

  // Lenis smooth scroll, synced with GSAP's ticker.
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.85,
      touchMultiplier: 1.6,
      smoothWheel: true,
      lerp: 0.08,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Each card section fades in from transparent → opaque as it slides up
  // over the previous section.
  useGSAP(
    () => {
      const fadeInStage = (selector: string) =>
        gsap.fromTo(
          selector,
          { opacity: 0 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: selector,
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          }
        );

      fadeInStage(".origin-stage");
      fadeInStage(".programmes-stage");
      fadeInStage(".why-stage");
      fadeInStage(".fees-stage");
      fadeInStage(".voices-stage-wrap");
      fadeInStage(".contact-stage");
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative">
      {/* Fixed top nav — sits above all sections */}
      <TopNav />

      {/* Hero — pinned at the very back */}
      <div className="hero-stage sticky top-0 z-0 h-screen w-full overflow-hidden">
        <PrismaHero />
      </div>

      {/* Origin */}
      <div className="origin-stage sticky top-0 z-10 h-screen w-full overflow-hidden">
        <OriginSection />
      </div>

      {/* Programmes */}
      <div className="programmes-stage sticky top-0 z-20 h-screen w-full overflow-hidden">
        <ProgrammesSection />
      </div>

      {/* Why us */}
      <div className="why-stage sticky top-0 z-30 h-screen w-full overflow-hidden">
        <WhyUsSection />
      </div>

      {/* Fees & funding */}
      <div className="fees-stage sticky top-0 z-40 h-screen w-full overflow-hidden">
        <FeesSection />
      </div>

      {/* Testimonials */}
      <div className="voices-stage-wrap sticky top-0 z-50 h-screen w-full overflow-hidden">
        <TestimonialsSection />
      </div>

      {/* Get in touch — last sticky-stack section */}
      <div className="contact-stage relative z-[60]">
        <ContactSection />
      </div>

      {/* Footer — sits in normal flow after the stack */}
      <div
        className="footer-stage relative z-[70]"
        style={{ backgroundColor: "#0B0A08" }}
      >
        <FooterTaped />
      </div>

      <Toaster richColors position="bottom-right" />
    </div>
  );
}

export default App;
