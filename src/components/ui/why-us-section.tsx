import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";

import { CardStack, type CardStackItem } from "@/components/ui/card-stack";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_LINES: { text: string; bold: boolean }[] = [
  { text: "Why study", bold: true },
  { text: "with us.", bold: false },
];

const POINTS: CardStackItem[] = [
  {
    id: "student-first",
    title: "Student-first",
    description:
      "Every decision starts with you — curriculum, support, scheduling, all built around your trajectory.",
    imageSrc:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "your-clock",
    title: "On your clock",
    description:
      "Async-first lectures, live when it matters. Study from anywhere, ship when you're ready.",
    imageSrc:
      "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "no-ghosting",
    title: "We don't ghost",
    description:
      "Real humans, real fast. Reach a tutor inside an hour during programme hours.",
    imageSrc:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "job-shaped",
    title: "Job-shaped",
    description:
      "Skills employers actually pay for. Live briefs, real portfolios, hiring partners on speed-dial.",
    imageSrc:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "ai-back",
    title: "AI has your back",
    description:
      "We notice when you drift. Engagement signals route a human to you before things slip.",
    imageSrc:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "knows-you",
    title: "Knows your name",
    description:
      "Lecturers who actually know you. 1:1 attention is the default, not the upgrade.",
    imageSrc:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1200&auto=format&fit=crop&q=80",
  },
];

const splitChars = (text: string) =>
  Array.from(text).map((char, i) => (
    <span
      key={i}
      className="why-char inline-block cursor-default transition-[color,transform] duration-300 ease-out hover:-translate-y-1.5 hover:text-white"
      style={{ whiteSpace: char === " " ? "pre" : "normal" }}
    >
      {char === " " ? " " : char}
    </span>
  ));

export const WhyUsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const trigger = sectionRef.current!;

      gsap.from(".why-label", {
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

      gsap.to(".why-bignum", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".why-bignum", {
        scale: 1.04,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.fromTo(
        ".why-char",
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

      gsap.from(".why-cards-wrapper", {
        y: 80,
        opacity: 0,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: {
          trigger,
          start: "top 55%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".why-accent", {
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

      gsap.from(".why-divider", {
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

      gsap.from(".why-footer", {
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
      {/* Giant background "03" */}
      <div
        className="why-bignum pointer-events-none absolute -left-[6vw] top-1/2 -translate-y-1/2 select-none font-extrabold leading-none"
        style={{
          color: "rgba(225,224,204,0.045)",
          fontSize: "min(50vw, 90vh)",
          letterSpacing: "-0.06em",
        }}
      >
        03
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 60%, rgba(204,120,92,0.10), transparent 60%)",
        }}
      />

      <div
        className="why-label absolute left-4 top-6 z-20 sm:left-6 sm:top-8 md:left-10 md:top-10"
        style={{ color: "rgba(225,224,204,0.7)" }}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] sm:text-xs md:text-sm">
          <span style={{ color: "#CC785C" }}>03</span>
          <span className="mx-2 opacity-50">—</span>Why us
        </span>
      </div>

      <div
        className="why-accent absolute left-4 top-[28%] z-10 h-[44%] w-px sm:left-6 md:left-10"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #CC785C 25%, #CC785C 75%, transparent)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex h-full w-full flex-col px-8 pl-12 pb-24 pt-24 sm:px-12 sm:pl-16 md:px-16 md:pl-20 lg:px-20 lg:pl-24 lg:pt-28 xl:pl-28">
        {/* Headline — compact so the cards become the focal point */}
        <div className="max-w-4xl">
          <h2
            className="leading-[0.98] tracking-[-0.04em]"
            style={{
              color: "#E1E0CC",
              fontWeight: 500,
              fontSize: "clamp(1.75rem, 3.6vw, 3.75rem)",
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

        {/* Fan stack — fills the remaining vertical space, cards centered */}
        <div className="why-cards-wrapper flex flex-1 items-center justify-center">
          <CardStack
            items={POINTS}
            initialIndex={0}
            cardWidth={540}
            cardHeight={380}
            overlap={0.5}
            spreadDeg={40}
            activeLiftPx={28}
            activeScale={1.05}
            autoAdvance
            intervalMs={3500}
            pauseOnHover
            showDots
            className="max-w-6xl"
          />
        </div>
      </div>

      <div
        className="why-divider absolute bottom-16 left-4 right-4 h-px sm:left-6 sm:right-6 md:left-10 md:right-10"
        style={{
          background:
            "linear-gradient(to right, rgba(225,224,204,0.35), rgba(225,224,204,0.05) 70%, transparent)",
        }}
      />

      <div
        className="why-footer absolute bottom-6 left-4 right-4 z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] sm:left-6 sm:right-6 sm:text-xs md:left-10 md:right-10"
        style={{ color: "rgba(225,224,204,0.45)" }}
      >
        <span>
          DMS<span style={{ color: "#CC785C" }}>.</span> est. 2026
        </span>
        <span className="hidden items-center gap-2 sm:inline-flex">
          chapter 03 / hover any panel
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
