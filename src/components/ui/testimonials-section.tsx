import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";

import {
  StaggerTestimonials,
  type Testimonial,
} from "@/components/ui/stagger-testimonials";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_LINES: { text: string; bold: boolean }[] = [
  { text: "Don't take", bold: true },
  { text: "our word for it.", bold: false },
];

const STUDENT_TESTIMONIALS: Testimonial[] = [
  {
    tempId: 0,
    testimonial:
      "Got my first agency role three weeks before graduation. The portfolio reviews were brutal — and that was the point.",
    by: "Maya P, Strategy · Cohort 01",
    imgSrc:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=400&fit=crop&q=80",
  },
  {
    tempId: 1,
    testimonial:
      "Went from zero ads experience to running paid campaigns for a Fortune 500 client. The placement support is real.",
    by: "James K, Performance · Cohort 01",
    imgSrc:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop&q=80",
  },
  {
    tempId: 2,
    testimonial:
      "Came in skeptical about a non-traditional school. Now I'm the one hiring DMS graduates at my agency.",
    by: "Priya S, Class of 2025",
    imgSrc:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop&q=80",
  },
  {
    tempId: 3,
    testimonial:
      "DMS taught me how to think like a marketer, not just click buttons in Google Ads.",
    by: "Marcus L, Brand · Cohort 01",
    imgSrc:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=300&h=400&fit=crop&q=80",
  },
  {
    tempId: 4,
    testimonial:
      "The 1:1 mentorship cracked open my creative work. I never had this kind of attention at uni.",
    by: "Anna R, Content · Cohort 01",
    imgSrc:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=400&fit=crop&q=80",
  },
  {
    tempId: 5,
    testimonial:
      "Three months in I'd already shipped a campaign that hit 2M impressions for a real client.",
    by: "Tom B, Performance · Cohort 01",
    imgSrc:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=300&h=400&fit=crop&q=80",
  },
  {
    tempId: 6,
    testimonial:
      "What I learned in six months at DMS would've taken two years at any other programme.",
    by: "Sara H, Strategy · Cohort 01",
    imgSrc:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop&q=80",
  },
  {
    tempId: 7,
    testimonial:
      "The faculty actually work in industry. They tell you what's BS and what actually moves the needle.",
    by: "Liam K, Content · Cohort 01",
    imgSrc:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=400&fit=crop&q=80",
  },
];

const splitChars = (text: string) =>
  Array.from(text).map((char, i) => (
    <span
      key={i}
      className="voices-char inline-block cursor-default transition-[color,transform] duration-300 ease-out hover:-translate-y-1.5 hover:text-white"
      style={{ whiteSpace: char === " " ? "pre" : "normal" }}
    >
      {char === " " ? " " : char}
    </span>
  ));

export const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const trigger = sectionRef.current!;

      gsap.from(".voices-label", {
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

      gsap.to(".voices-bignum", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".voices-bignum", {
        scale: 1.04,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.fromTo(
        ".voices-char",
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

      gsap.from(".voices-stage", {
        y: 60,
        opacity: 0,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: {
          trigger,
          start: "top 55%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".voices-accent", {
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

      gsap.from(".voices-divider", {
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

      gsap.from(".voices-footer", {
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
      {/* Giant background "05" */}
      <div
        className="voices-bignum pointer-events-none absolute -left-[6vw] top-1/2 -translate-y-1/2 select-none font-extrabold leading-none"
        style={{
          color: "rgba(225,224,204,0.045)",
          fontSize: "min(50vw, 90vh)",
          letterSpacing: "-0.06em",
        }}
      >
        05
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(204,120,92,0.10), transparent 60%)",
        }}
      />

      <div
        className="voices-label absolute left-4 top-6 z-20 sm:left-6 sm:top-8 md:left-10 md:top-10"
        style={{ color: "rgba(225,224,204,0.7)" }}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] sm:text-xs md:text-sm">
          <span style={{ color: "#CC785C" }}>05</span>
          <span className="mx-2 opacity-50">—</span>Voices
        </span>
      </div>

      <div
        className="voices-accent absolute left-4 top-[28%] z-10 h-[44%] w-px sm:left-6 md:left-10"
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

        {/* Stagger testimonials — centered in remaining vertical space */}
        <div className="voices-stage flex flex-1 items-center justify-center">
          <StaggerTestimonials
            items={STUDENT_TESTIMONIALS}
            height={540}
            className="bg-transparent"
          />
        </div>
      </div>

      <div
        className="voices-divider absolute bottom-16 left-4 right-4 h-px sm:left-6 sm:right-6 md:left-10 md:right-10"
        style={{
          background:
            "linear-gradient(to right, rgba(225,224,204,0.35), rgba(225,224,204,0.05) 70%, transparent)",
        }}
      />

      <div
        className="voices-footer absolute bottom-6 left-4 right-4 z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] sm:left-6 sm:right-6 sm:text-xs md:left-10 md:right-10"
        style={{ color: "rgba(225,224,204,0.45)" }}
      >
        <span>
          DMS<span style={{ color: "#CC785C" }}>.</span> est. 2026
        </span>
        <span className="hidden items-center gap-2 sm:inline-flex">
          chapter 05 / cohort 01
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
