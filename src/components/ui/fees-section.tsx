import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowUpRight, Building2, Rocket } from "lucide-react";
import { useRef } from "react";

import { HolographicCard } from "@/components/ui/holographic-card";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_LINES: { text: string; bold: boolean }[] = [
  { text: "We will help you", bold: true },
  { text: "fund your education.", bold: false },
];

const PATHS = [
  {
    id: "loan",
    no: "01",
    icon: Building2,
    eyebrow: "Government-funded",
    title: "We help EU & Home students apply.",
    body: "If you're eligible, we'll guide you through applying for a government tuition loan that covers the full cost of your fees. You repay it gradually through monthly payments after you graduate — never up front, never while you're still studying.",
    foot: "Subject to eligibility",
  },
  {
    id: "self",
    no: "02",
    icon: Rocket,
    eyebrow: "Self-funded · Level 3 & Level 4",
    title: "Built for ambitious learners.",
    body: "Our Level 3 and Level 4 courses are designed for students ready to invest in their own future. The UK government doesn't fund these programmes — so students cover their tuition directly. In return, you get faster pacing, smaller cohorts, and skin-in-the-game outcomes.",
    foot: "Open to international students",
  },
];

const splitChars = (text: string) =>
  Array.from(text).map((char, i) => (
    <span
      key={i}
      className="fees-char inline-block cursor-default transition-[color,transform] duration-300 ease-out hover:-translate-y-1.5 hover:text-white"
      style={{ whiteSpace: char === " " ? "pre" : "normal" }}
    >
      {char === " " ? " " : char}
    </span>
  ));

export const FeesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const trigger = sectionRef.current!;

      gsap.from(".fees-label", {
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

      gsap.to(".fees-bignum", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".fees-bignum", {
        scale: 1.04,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.fromTo(
        ".fees-char",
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

      gsap.fromTo(
        ".fees-card",
        { y: 80, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: "expo.out",
          stagger: 0.18,
          duration: 1.3,
          scrollTrigger: {
            trigger,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.from(".fees-accent", {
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

      gsap.from(".fees-divider", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: {
          trigger,
          start: "top 30%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".fees-footer", {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger,
          start: "top 30%",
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
      {/* Giant background "04" */}
      <div
        className="fees-bignum pointer-events-none absolute -right-[6vw] top-1/2 -translate-y-1/2 select-none font-extrabold leading-none"
        style={{
          color: "rgba(225,224,204,0.045)",
          fontSize: "min(50vw, 90vh)",
          letterSpacing: "-0.06em",
        }}
      >
        04
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 50%, rgba(204,120,92,0.10), transparent 60%)",
        }}
      />

      <div
        className="fees-label absolute left-4 top-6 z-20 sm:left-6 sm:top-8 md:left-10 md:top-10"
        style={{ color: "rgba(225,224,204,0.7)" }}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] sm:text-xs md:text-sm">
          <span style={{ color: "#CC785C" }}>04</span>
          <span className="mx-2 opacity-50">—</span>Fees & Funding
        </span>
      </div>

      <div
        className="fees-accent absolute left-4 top-[28%] z-10 h-[44%] w-px sm:left-6 md:left-10"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #CC785C 25%, #CC785C 75%, transparent)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex h-full w-full flex-col px-8 pl-12 pb-24 pt-20 sm:px-12 sm:pl-16 md:px-16 md:pl-20 lg:px-20 lg:pl-24 lg:pt-24 xl:pl-28">
        {/* Headline — compact */}
        <div className="max-w-5xl">
          <h2
            className="leading-[0.98] tracking-[-0.04em]"
            style={{
              color: "#E1E0CC",
              fontWeight: 500,
              fontSize: "clamp(1.75rem, 3.4vw, 3.5rem)",
            }}
          >
            {HEADLINE_LINES.map((line, idx) => (
              <span
                key={idx}
                className="block overflow-hidden pb-[0.14em] pt-[0.05em]"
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
        </div>

        {/* Two vertical cards side-by-side — content stacks top-to-bottom inside */}
        <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-8">
          {PATHS.map(({ id, no, icon: Icon, eyebrow, title, body, foot }) => (
            <HolographicCard
              key={id}
              className="fees-card group flex h-full cursor-pointer flex-col p-7 md:p-8 lg:p-9"
            >
              {/* Top row: icon + arrow */}
              <div className="flex items-start justify-between">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg transition-colors duration-500 group-hover:bg-[#CC785C]/25"
                  style={{
                    backgroundColor: "rgba(204, 120, 92, 0.12)",
                    color: "#CC785C",
                  }}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  style={{ color: "rgba(225,224,204,0.55)" }}
                />
              </div>

              {/* Number + eyebrow */}
              <div className="mt-7 flex items-baseline gap-3">
                <span
                  className="text-3xl font-extrabold leading-none tracking-tight md:text-4xl"
                  style={{ color: "#CC785C" }}
                >
                  {no}
                </span>
                <span
                  className="text-[10px] uppercase tracking-[0.35em] md:text-xs"
                  style={{ color: "rgba(225,224,204,0.65)" }}
                >
                  {eyebrow}
                </span>
              </div>

              {/* Title */}
              <h3
                className="mt-5 text-xl font-medium leading-[1.15] tracking-[-0.02em] sm:text-[22px] md:text-2xl lg:text-[26px]"
                style={{ color: "#E1E0CC" }}
              >
                {title}
              </h3>

              {/* Body */}
              <p
                className="mt-4 text-[14px] font-light leading-[1.6] sm:text-[15px]"
                style={{ color: "rgba(225,224,204,0.72)" }}
              >
                {body}
              </p>

              {/* Footer pinned to bottom */}
              <div
                className="mt-auto border-t pt-5"
                style={{ borderColor: "rgba(225,224,204,0.08)" }}
              >
                <span
                  className="text-[10px] uppercase tracking-[0.3em] md:text-xs"
                  style={{ color: "rgba(225,224,204,0.5)" }}
                >
                  {foot}
                </span>
              </div>
            </HolographicCard>
          ))}
        </div>
      </div>

      <div
        className="fees-divider absolute bottom-16 left-4 right-4 h-px sm:left-6 sm:right-6 md:left-10 md:right-10"
        style={{
          background:
            "linear-gradient(to right, rgba(225,224,204,0.35), rgba(225,224,204,0.05) 70%, transparent)",
        }}
      />

      <div
        className="fees-footer absolute bottom-6 left-4 right-4 z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] sm:left-6 sm:right-6 sm:text-xs md:left-10 md:right-10"
        style={{ color: "rgba(225,224,204,0.45)" }}
      >
        <span>
          DMS<span style={{ color: "#CC785C" }}>.</span> est. 2026
        </span>
        <span className="hidden items-center gap-2 sm:inline-flex">
          chapter 04 / talk to admissions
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
