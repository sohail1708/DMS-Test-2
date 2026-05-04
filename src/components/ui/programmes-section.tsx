import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Brain, Megaphone, Shield } from "lucide-react";
import { useRef } from "react";
import { toast } from "sonner";

import { TravelCard } from "@/components/ui/card-7";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_LINES: { text: string; bold: boolean }[] = [
  { text: "Courses that", bold: true },
  { text: "don't waste your time", bold: false },
];

const COURSES: {
  id: string;
  title: string;
  location: string;
  overview: string;
  price: number;
  pricePeriod: string;
  imageUrl: string;
  imageAlt: string;
  logo: React.ReactNode;
}[] = [
  {
    id: "ai",
    title: "BSc in Artificial Intelligence",
    location: "3 Years · Full-time · Cohort 01",
    overview:
      "Master ML, neural networks, and the math underneath. Ship production AI from day one — not just notebooks.",
    price: 12500,
    pricePeriod: "Per Year",
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Circuit board representing artificial intelligence",
    logo: <Brain className="h-6 w-6 text-white/85" />,
  },
  {
    id: "dm",
    title: "BSc in Digital Marketing",
    location: "3 Years · Full-time · Cohort 01",
    overview:
      "Strategy, analytics, content, and performance. Run campaigns that move metrics — not just dashboards.",
    price: 11800,
    pricePeriod: "Per Year",
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Marketing analytics dashboard",
    logo: <Megaphone className="h-6 w-6 text-white/85" />,
  },
  {
    id: "cs",
    title: "BSc in Cyber Security",
    location: "3 Years · Full-time · Cohort 01",
    overview:
      "Offense, defense, forensics, and policy. Break things on purpose, then fix what others break.",
    price: 13200,
    pricePeriod: "Per Year",
    imageUrl:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Server racks representing cyber security",
    logo: <Shield className="h-6 w-6 text-white/85" />,
  },
];

const splitChars = (text: string) =>
  Array.from(text).map((char, i) => (
    <span
      key={i}
      className="prog-char inline-block cursor-default transition-[color,transform] duration-300 ease-out hover:-translate-y-1.5 hover:text-white"
      style={{ whiteSpace: char === " " ? "pre" : "normal" }}
    >
      {char === " " ? " " : char}
    </span>
  ));

export const ProgrammesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const handleApply = (courseTitle: string) => {
    toast.success("Application started", {
      description: `Reserving your seat for ${courseTitle}.`,
    });
  };

  useGSAP(
    () => {
      const trigger = sectionRef.current!;

      gsap.from(".prog-label", {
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

      gsap.to(".prog-bignum", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".prog-bignum", {
        scale: 1.04,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.fromTo(
        ".prog-char",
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
        ".programmes-card",
        { y: 90, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: "expo.out",
          stagger: 0.18,
          duration: 1.3,
          scrollTrigger: {
            trigger,
            start: "top 55%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.from(".prog-accent", {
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

      gsap.from(".prog-divider", {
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

      gsap.from(".prog-footer", {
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
      <div
        className="prog-bignum pointer-events-none absolute -right-[8vw] top-1/2 -translate-y-1/2 select-none font-extrabold leading-none"
        style={{
          color: "rgba(225,224,204,0.045)",
          fontSize: "min(50vw, 90vh)",
          letterSpacing: "-0.06em",
        }}
      >
        02
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 40%, rgba(204,120,92,0.10), transparent 60%)",
        }}
      />

      <div
        className="prog-label absolute left-4 top-6 z-20 sm:left-6 sm:top-8 md:left-10 md:top-10"
        style={{ color: "rgba(225,224,204,0.7)" }}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] sm:text-xs md:text-sm">
          <span style={{ color: "#CC785C" }}>02</span>
          <span className="mx-2 opacity-50">—</span>Programmes
        </span>
      </div>

      <div
        className="prog-accent absolute left-4 top-[28%] z-10 h-[44%] w-px sm:left-6 md:left-10"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #CC785C 25%, #CC785C 75%, transparent)",
        }}
      />

      <div className="relative z-10 flex h-full w-full flex-col justify-between px-8 pl-12 pb-24 pt-28 sm:px-12 sm:pl-16 md:px-16 md:pl-20 lg:px-20 lg:pl-24 lg:pt-32 xl:pl-28">
        <div className="max-w-5xl">
          <h2
            className="leading-[0.98] tracking-[-0.04em]"
            style={{
              color: "#E1E0CC",
              fontWeight: 500,
              fontSize: "clamp(2.5rem, 5.5vw, 6rem)",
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
        </div>

        {/* TravelCard-style course cards */}
        <div className="mt-10 flex flex-wrap items-stretch justify-center gap-6 lg:flex-nowrap lg:justify-between lg:gap-7">
          {COURSES.map((course) => (
            <div
              key={course.id}
              className="programmes-card flex h-[440px] w-full max-w-sm shrink-0 lg:h-[460px]"
            >
              <TravelCard
                imageUrl={course.imageUrl}
                imageAlt={course.imageAlt}
                logo={course.logo}
                title={course.title}
                location={course.location}
                overview={course.overview}
                price={course.price}
                pricePeriod={course.pricePeriod}
                onBookNow={() => handleApply(course.title)}
                aria-label={`Apply for ${course.title}`}
                className="h-full"
              />
            </div>
          ))}
        </div>
      </div>

      <div
        className="prog-divider absolute bottom-16 left-4 right-4 h-px sm:left-6 sm:right-6 md:left-10 md:right-10"
        style={{
          background:
            "linear-gradient(to right, rgba(225,224,204,0.35), rgba(225,224,204,0.05) 70%, transparent)",
        }}
      />

      <div
        className="prog-footer absolute bottom-6 left-4 right-4 z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] sm:left-6 sm:right-6 sm:text-xs md:left-10 md:right-10"
        style={{ color: "rgba(225,224,204,0.45)" }}
      >
        <span>
          DMS<span style={{ color: "#CC785C" }}>.</span> est. 2026
        </span>
        <span className="hidden items-center gap-2 sm:inline-flex">
          next chapter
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
