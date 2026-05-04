import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ContactCard } from "@/components/ui/contact-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_LINES: { text: string; bold: boolean }[] = [
  { text: "Let's", bold: true },
  { text: "talk.", bold: false },
];

const splitChars = (text: string) =>
  Array.from(text).map((char, i) => (
    <span
      key={i}
      className="contact-char inline-block cursor-default transition-[color,transform] duration-300 ease-out hover:-translate-y-1.5 hover:text-white"
      style={{ whiteSpace: char === " " ? "pre" : "normal" }}
    >
      {char === " " ? " " : char}
    </span>
  ));

export const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message received", {
      description: "We'll respond within one business day.",
    });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  useGSAP(
    () => {
      const trigger = sectionRef.current!;

      gsap.from(".contact-label", {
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

      gsap.to(".contact-bignum", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".contact-bignum", {
        scale: 1.04,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.fromTo(
        ".contact-char",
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

      gsap.from(".contact-card-wrap", {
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

      gsap.from(".contact-accent", {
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

      gsap.from(".contact-divider", {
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

      gsap.from(".contact-footer", {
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
      className="relative min-h-screen w-full overflow-hidden rounded-t-2xl border-t border-white/10 shadow-[0_-30px_60px_rgba(0,0,0,0.6)] md:rounded-t-[2rem]"
      style={{ backgroundColor: "#0B0A08" }}
    >
      {/* Giant background "06" */}
      <div
        className="contact-bignum pointer-events-none absolute -right-[6vw] top-1/2 -translate-y-1/2 select-none font-extrabold leading-none"
        style={{
          color: "rgba(225,224,204,0.045)",
          fontSize: "min(50vw, 90vh)",
          letterSpacing: "-0.06em",
        }}
      >
        06
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 50%, rgba(204,120,92,0.10), transparent 60%)",
        }}
      />

      <div
        className="contact-label absolute left-4 top-6 z-20 sm:left-6 sm:top-8 md:left-10 md:top-10"
        style={{ color: "rgba(225,224,204,0.7)" }}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] sm:text-xs md:text-sm">
          <span style={{ color: "#CC785C" }}>06</span>
          <span className="mx-2 opacity-50">—</span>Get in touch
        </span>
      </div>

      <div
        className="contact-accent absolute left-4 top-[28%] z-10 h-[44%] w-px sm:left-6 md:left-10"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #CC785C 25%, #CC785C 75%, transparent)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen w-full flex-col px-8 pl-12 pb-24 pt-20 sm:px-12 sm:pl-16 md:px-16 md:pl-20 lg:px-20 lg:pl-24 lg:pt-24 xl:pl-28">
        {/* Headline */}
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

        {/* Contact card centered */}
        <div className="contact-card-wrap mt-10 flex flex-1 items-center justify-center">
          <div className="mx-auto w-full max-w-6xl">
            <ContactCard
              title="Get in touch"
              description="Questions about programmes, fees, or admissions? Drop us a line — we usually respond within one business day."
              contactInfo={[
                {
                  icon: MailIcon,
                  label: "Email",
                  value: "admissions@dms.school",
                },
                {
                  icon: PhoneIcon,
                  label: "Phone",
                  value: "+44 20 7946 0123",
                },
                {
                  icon: MapPinIcon,
                  label: "Studio",
                  value: "London, UK",
                  className: "col-span-2",
                },
              ]}
            >
              <form onSubmit={handleSubmit} className="w-full space-y-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-phone">Phone</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Optional"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="What would you like to ask?"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  style={{ backgroundColor: "#CC785C", color: "#FFFFFF" }}
                >
                  Send message
                </Button>
              </form>
            </ContactCard>
          </div>
        </div>
      </div>

      <div
        className="contact-divider absolute bottom-16 left-4 right-4 h-px sm:left-6 sm:right-6 md:left-10 md:right-10"
        style={{
          background:
            "linear-gradient(to right, rgba(225,224,204,0.35), rgba(225,224,204,0.05) 70%, transparent)",
        }}
      />

      <div
        className="contact-footer absolute bottom-6 left-4 right-4 z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] sm:left-6 sm:right-6 sm:text-xs md:left-10 md:right-10"
        style={{ color: "rgba(225,224,204,0.45)" }}
      >
        <span>
          DMS<span style={{ color: "#CC785C" }}>.</span> est. 2026
        </span>
        <span className="hidden items-center gap-2 sm:inline-flex">
          end of brochure / hello!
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
