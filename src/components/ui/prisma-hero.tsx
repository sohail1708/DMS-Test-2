import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatedText } from "@/components/ui/animated-underline-text-one";

/* ---------------- ScrambleWord ----------------
 * Each character cycles through random glyphs once on mount, then
 * locks. Hover triggers only the elevate/scale effect — no re-scramble. */
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%&*<>?".split("");

const ScrambleWord = ({
  word,
  bold,
  delay,
}: {
  word: string;
  bold: boolean;
  delay: number;
}) => {
  const [display, setDisplay] = useState(() =>
    word
      .split("")
      .map((c) =>
        c === " "
          ? " "
          : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
      )
      .join("")
  );

  useEffect(() => {
    let frame = 0;
    let intervalId: ReturnType<typeof setInterval> | undefined;
    const startDelay = delay * 1000 + 200;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        const out = word
          .split("")
          .map((c, i) => {
            if (c === " ") return " ";
            const progress = frame - i * 2;
            if (progress < 5) {
              return SCRAMBLE_CHARS[
                Math.floor(Math.random() * SCRAMBLE_CHARS.length)
              ];
            }
            return c;
          })
          .join("");
        setDisplay(out);
        frame++;
        if (frame > word.length * 2 + 8) {
          setDisplay(word);
          if (intervalId) clearInterval(intervalId);
        }
      }, 40);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [word, delay]);

  return (
    <motion.span
      initial={{ y: 60, opacity: 0, filter: "blur(10px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -14,
        scale: 1.12,
        color: "#FFFFFF",
        textShadow: "0 0 28px rgba(225,224,204,0.75)",
        transition: { type: "spring", stiffness: 320, damping: 14 },
      }}
      className={`inline-block cursor-pointer select-none ${
        bold ? "font-extrabold" : "font-light italic"
      }`}
      style={{ marginRight: "0.25em" }}
    >
      {display}
    </motion.span>
  );
};

/* ---------------- WordsPullUp ---------------- */
interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}

export const WordsPullUp = ({ text, className = "", showAsterisk = false, style }: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block relative"
            style={{ marginRight: isLast ? 0 : "0.25em" }}
          >
            {word}
            {showAsterisk && isLast && (
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
            )}
          </motion.span>
        );
      })}
    </div>
  );
};

/* ---------------- WordsPullUpMultiStyle ---------------- */
interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
  style?: React.CSSProperties;
}

export const WordsPullUpMultiStyle = ({ segments, className = "", style }: WordsPullUpMultiStyleProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const words: { word: string; className?: string }[] = [];
  segments.forEach((seg) => {
    seg.text.split(" ").forEach((w) => {
      if (w) words.push({ word: w, className: seg.className });
    });
  });

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`} style={style}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-block ${w.className ?? ""}`}
          style={{ marginRight: "0.25em" }}
        >
          {w.word}
        </motion.span>
      ))}
    </div>
  );
};

/* ---------------- Hero ---------------- */
const navItems = ["Our story", "Collective", "Workshops", "Programs", "Inquiries"];

const PrismaHero = () => {
  return (
    <section className="h-screen w-full">
      <div className="relative h-full w-full overflow-hidden rounded-2xl md:rounded-[2rem]">

        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
        />

        {/* Noise overlay */}
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.7] mix-blend-overlay" />

        {/* Gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

        {/* Logo — top left */}
        <div
          className="absolute left-4 top-4 z-20 select-none text-2xl font-extrabold tracking-tight sm:left-6 sm:top-6 sm:text-3xl md:left-10 md:top-8 md:text-4xl"
          style={{ color: "#E1E0CC" }}
        >
          DMS<span style={{ color: "#FF6A00" }}>.</span>
        </div>

        {/* Navbar */}
        <nav className="absolute left-1/2 top-0 z-20 -translate-x-1/2">
          <div className="flex items-center gap-3 rounded-b-2xl bg-black px-4 py-2 sm:gap-6 md:gap-12 md:rounded-b-3xl md:px-8 lg:gap-14">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[10px] transition-colors sm:text-xs md:text-sm"
                style={{ color: "rgba(225, 224, 204, 0.8)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#E1E0CC")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(225, 224, 204, 0.8)")}
              >
                {item}
              </a>
            ))}
          </div>
        </nav>

        {/* Tagline — upper half of the page */}
        <div className="absolute left-0 right-0 top-[18%] flex flex-col items-center gap-8 px-4 sm:px-6 md:gap-10 md:px-10">
          {/* School name with animated underline scribble */}
          <div style={{ color: "#E1E0CC" }}>
            <AnimatedText
              text="The Digital Marketing School"
              textClassName="text-xl font-light italic tracking-tight sm:text-2xl md:text-3xl lg:text-4xl"
              underlineClassName="text-[#CC785C]"
              underlineDuration={2}
            />
          </div>
          <h2
            className="flex max-w-[92vw] flex-wrap items-baseline justify-center text-center leading-[1.05] tracking-[-0.04em] text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ color: "#E1E0CC" }}
          >
            {[
              { word: "A", bold: true },
              { word: "new", bold: true },
              { word: "school", bold: true },
              { word: "for", bold: false },
              { word: "a", bold: false },
              { word: "new", bold: false },
              { word: "mind", bold: false },
            ].map((w, i) => (
              <ScrambleWord
                key={i}
                word={w.word}
                bold={w.bold}
                delay={0.3 + i * 0.1}
              />
            ))}
          </h2>
        </div>

        {/* CTA — sits just below the figure on the cliff */}
        <div className="absolute left-0 right-0 top-[72%] flex justify-center px-4 sm:px-6 md:px-10">
          <motion.button
            initial={{ y: 20, opacity: 0, ["--x" as string]: "100%" }}
            animate={{ y: 0, opacity: 1, ["--x" as string]: "-100%" }}
            transition={{
              duration: 0.8,
              delay: 0.7,
              ease: [0.16, 1, 0.3, 1],
              ["--x" as string]: {
                type: "spring",
                stiffness: 18,
                damping: 14,
                mass: 1.6,
                delay: 1.6,
                repeat: Infinity,
                repeatType: "loop",
                repeatDelay: 1.2,
              },
            }}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full py-1 pl-5 pr-1 text-sm font-medium text-white transition-all hover:gap-3 sm:text-base"
            style={{ backgroundColor: "#CC785C" }}
          >
            {/* Shine sweep — reads --x animated by framer on the button */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(110deg, transparent 0%, transparent calc(var(--x) - 18%), rgba(255,255,255,0.55) var(--x), transparent calc(var(--x) + 18%), transparent 100%)",
              }}
            />

            <span className="relative z-10">Explore our Courses</span>
            <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform group-hover:scale-110 sm:h-10 sm:w-10">
              <ArrowRight className="h-4 w-4" style={{ color: "#E1E0CC" }} />
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export {PrismaHero}
