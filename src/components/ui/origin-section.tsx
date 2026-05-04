import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_LINES: { text: string; bold: boolean }[] = [
  { text: "A school built", bold: true },
  { text: "by people who got tired", bold: false },
  { text: "of the old one.", bold: false },
];

type Segment = { text: string; accent?: boolean };

const BODY_1: Segment[] = [
  { text: "Most institutions teach you " },
  { text: "what to think", accent: true },
  { text: ". We teach you " },
  { text: "how to move", accent: true },
  { text: ". Faster, sharper, with a portfolio that " },
  { text: "speaks before you do", accent: true },
  { text: "." },
];

const BODY_2: Segment[] = [
  { text: "Founded on a simple bet: that " },
  { text: "talent is everywhere", accent: true },
  { text: ", but the runway is rarely fair. " },
  { text: "We built the runway", accent: true },
  { text: "." },
];

const splitChars = (text: string) =>
  Array.from(text).map((char, i) => (
    <span
      key={i}
      className="origin-char inline-block cursor-default transition-[color,transform] duration-300 ease-out hover:-translate-y-1.5 hover:text-white"
      style={{ whiteSpace: char === " " ? "pre" : "normal" }}
    >
      {char === " " ? " " : char}
    </span>
  ));

const renderSegments = (segments: Segment[]) =>
  segments.map((seg, i) =>
    seg.accent ? (
      <span
        key={i}
        className="origin-accent-phrase relative inline-block cursor-pointer font-medium transition-colors duration-300"
        style={{ color: "#CC785C" }}
      >
        {seg.text}
      </span>
    ) : (
      <span key={i}>{seg.text}</span>
    )
  );

export const OriginSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const trigger = sectionRef.current!;

      // Section label slide-in
      gsap.from(".origin-label", {
        x: -60,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      // Giant "01" parallax + slow breathing
      gsap.to(".origin-bignum", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".origin-bignum", {
        scale: 1.04,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Headline characters — SCRUBBED to the slide-up.
      // As the Origin card rises into view, each glyph rises with it.
      gsap.fromTo(
        ".origin-char",
        { yPercent: 110, opacity: 0, rotate: 5 },
        {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          ease: "power2.out",
          stagger: { each: 0.012, from: "start" },
          scrollTrigger: {
            trigger,
            start: "top 95%",
            end: "top 25%",
            scrub: 0.8,
          },
        }
      );

      // Body paragraphs — scrubbed fade up, lagging just behind the headline
      gsap.fromTo(
        ".origin-body",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger,
            start: "top 70%",
            end: "top 20%",
            scrub: 0.8,
          },
        }
      );

      // Accent phrases pop in just after their paragraph
      gsap.fromTo(
        ".origin-accent-phrase",
        { color: "rgba(225,224,204,0.78)" },
        {
          color: "#CC785C",
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger,
            start: "top 55%",
            end: "top 25%",
            scrub: 1,
          },
        }
      );

      // Portrait — scrubbed slide-in from the right
      gsap.fromTo(
        ".origin-portrait",
        { x: 120, opacity: 0, scale: 0.92 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger,
            start: "top 85%",
            end: "top 25%",
            scrub: 0.8,
          },
        }
      );

      // Continuous gentle float on the portrait
      gsap.to(".origin-portrait", {
        y: -10,
        duration: 4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Bottom divider wipe
      gsap.from(".origin-divider", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: {
          trigger,
          start: "top 50%",
          toggleActions: "play none none reverse",
        },
      });

      // Vertical accent bar
      gsap.from(".origin-accent", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1.6,
        ease: "expo.out",
        scrollTrigger: {
          trigger,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      // Footer caption
      gsap.from(".origin-footer", {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger,
          start: "top 40%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden rounded-t-2xl border-t border-white/10 shadow-[0_-30px_60px_rgba(0,0,0,0.6)] md:rounded-t-[2rem]"
      style={{ backgroundColor: "#0B0A08" }}
    >
      {/* Giant background "01" */}
      <div
        className="origin-bignum pointer-events-none absolute -left-[6vw] top-1/2 -translate-y-1/2 select-none font-extrabold leading-none"
        style={{
          color: "rgba(225,224,204,0.045)",
          fontSize: "min(50vw, 90vh)",
          letterSpacing: "-0.06em",
        }}
      >
        01
      </div>

      {/* Soft warm glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 40%, rgba(204,120,92,0.10), transparent 60%)",
        }}
      />

      {/* Section label */}
      <div
        className="origin-label absolute left-4 top-6 z-20 sm:left-6 sm:top-8 md:left-10 md:top-10"
        style={{ color: "rgba(225,224,204,0.7)" }}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] sm:text-xs md:text-sm">
          <span style={{ color: "#CC785C" }}>01</span>
          <span className="mx-2 opacity-50">—</span>Origin
        </span>
      </div>

      {/* Vertical accent bar */}
      <div
        className="origin-accent absolute left-4 top-[28%] z-10 h-[44%] w-px sm:left-6 md:left-10"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #CC785C 25%, #CC785C 75%, transparent)",
        }}
      />

      {/* Floating portrait — top right */}
      <div className="pointer-events-none absolute right-[3%] top-[10%] z-10 hidden lg:block xl:right-[4%]">
        <div className="origin-portrait pointer-events-auto group relative aspect-[3/4] w-[360px] cursor-pointer overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out hover:scale-[1.03] xl:w-[440px] 2xl:w-[500px]">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=85&auto=format&fit=crop"
            alt="Portrait of a DMS cohort student"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div
            className="pointer-events-none absolute inset-0 mix-blend-soft-light"
            style={{
              background:
                "linear-gradient(135deg, rgba(204,120,92,0.18), transparent 50%)",
            }}
          />
          <div
            className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.3em] backdrop-blur-md"
            style={{ color: "rgba(225,224,204,0.85)" }}
          >
            <span
              className="h-1 w-1 rounded-full"
              style={{ backgroundColor: "#CC785C" }}
            />
            Cohort 01
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <p
              className="text-[9px] uppercase tracking-[0.3em]"
              style={{ color: "rgba(225,224,204,0.6)" }}
            >
              Class of 2026
            </p>
            <p
              className="mt-0.5 text-sm font-medium"
              style={{ color: "#E1E0CC" }}
            >
              Maya Patel — Strategy
            </p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex h-full w-full items-center px-8 pl-12 pt-24 sm:px-12 sm:pl-16 md:px-16 md:pl-20 lg:px-20 lg:pl-24 lg:pr-[420px] lg:pt-0 xl:pl-28 xl:pr-[500px] 2xl:pr-[560px]">
        <div className="w-full max-w-[1100px]">
          {/* Big headline — character-level reveal scrubbed to scroll */}
          <h2
            className="leading-[0.98] tracking-[-0.04em]"
            style={{
              color: "#E1E0CC",
              fontWeight: 500,
              fontSize: "clamp(3rem, 6vw, 7rem)",
            }}
          >
            {HEADLINE_LINES.map((line, idx) => (
              <span
                key={idx}
                className="block overflow-hidden pb-[0.18em] pt-[0.05em]"
              >
                <span
                  className={`inline-block ${
                    line.bold ? "font-extrabold" : "font-light italic"
                  }`}
                >
                  {splitChars(line.text)}
                </span>
              </span>
            ))}
          </h2>

          {/* Body — accent phrases scrub from cream to orange */}
          <div className="mt-10 grid max-w-2xl gap-6 md:mt-12 md:grid-cols-2 md:gap-8">
            <p
              className="origin-body text-sm font-light leading-[1.6] sm:text-base md:text-[17px]"
              style={{ color: "rgba(225,224,204,0.78)" }}
            >
              {renderSegments(BODY_1)}
            </p>
            <p
              className="origin-body text-sm font-light leading-[1.6] sm:text-base md:text-[17px]"
              style={{ color: "rgba(225,224,204,0.78)" }}
            >
              {renderSegments(BODY_2)}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div
        className="origin-divider absolute bottom-16 left-4 right-4 h-px sm:left-6 sm:right-6 md:left-10 md:right-10"
        style={{
          background:
            "linear-gradient(to right, rgba(225,224,204,0.35), rgba(225,224,204,0.05) 70%, transparent)",
        }}
      />

      {/* Footer */}
      <div
        className="origin-footer absolute bottom-6 left-4 right-4 z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] sm:left-6 sm:right-6 sm:text-xs md:left-10 md:right-10"
        style={{ color: "rgba(225,224,204,0.45)" }}
      >
        <span>
          DMS<span style={{ color: "#CC785C" }}>.</span> est. 2026
        </span>
        <span className="hidden items-center gap-2 sm:inline-flex">
          scroll for more
          <span
            aria-hidden
            className="inline-block h-px w-6"
            style={{ backgroundColor: "rgba(225,224,204,0.45)" }}
          />
        </span>
      </div>
    </section>
  );
};
