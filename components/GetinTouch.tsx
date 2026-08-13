"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const BRAND_COLOR = "#de7b41";

interface ContactColumn {
  label: string;
  value: string;
  href?: string;
}

const COLUMNS: ContactColumn[] = [
  {
    label: "EMAIL",
    value: "aleenavincent4u@gmail.com",
    href: "mailto:aleenavincent4u@gmail.com",
  },
  {
    label: "ELSEWHERE",
    value: "LinkedIn",
    href: "https://www.linkedin.com/in/aleena-vincent-a50922263/",
  },
  {
    label: "BASED IN",
    value: "Kerala, India",
  },
];

export default function SayHelloSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sh-text", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      style={{ backgroundColor: BRAND_COLOR }}
      className="relative w-full text-white px-6 sm:px-10 lg:px-16 pt-20 pb-8"
    >
      {/* Say hello heading */}
      <a
        href="mailto:aleenavincent4u@gmail.com"
        className="sh-text group inline-flex items-center gap-4 sm:gap-6"
      >
        <h2
          className="
            font-extrabold
            leading-[0.9]
            tracking-tight
            text-[64px]
            sm:text-[88px]
            md:text-[104px]
            lg:text-[120px]
          "
        >
          Say hello
        </h2>
        <ArrowUpRight
          className="
            h-10 w-10
            sm:h-14 sm:w-14
            md:h-16 md:w-16
            transition-transform duration-300
            group-hover:translate-x-1 group-hover:-translate-y-1
          "
          strokeWidth={2.25}
        />
      </a>

      {/* Divider */}
      <div className="sh-text mt-14 sm:mt-16 border-t border-white/25" />

      {/* Info columns */}
      <div className="sh-text mt-10 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
        {COLUMNS.map((col) => (
          <div key={col.label}>
            <p className="text-[11px] tracking-[3px] text-white/70 uppercase mb-2">
              {col.label}
            </p>
            {col.href ? (
              <a
                href={col.href}
                target={col.href.startsWith("http") ? "_blank" : undefined}
                rel={col.href.startsWith("http") ? "noreferrer" : undefined}
                className="text-base sm:text-lg font-medium hover:underline underline-offset-4"
              >
                {col.value}
              </a>
            ) : (
              <p className="text-base sm:text-lg font-medium">{col.value}</p>
            )}
          </div>
        ))}
      </div>

      {/* Footer row */}
      <div className="mt-16 flex items-center justify-between text-[11px] tracking-[2px] text-white/70 uppercase">
        <p>© {new Date().getFullYear()} Aleena Vincent</p>
        {/* <p className="hidden sm:block">Designed and built in Kerala</p> */}
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="
          absolute bottom-6 right-6 sm:bottom-8 sm:right-8
          flex h-12 w-12 items-center justify-center
          rounded-full bg-[#0b1220] text-white
          transition duration-300 hover:scale-105
        "
      >
        <ArrowUp className="h-5 w-5" strokeWidth={2.25} />
      </button>
    </section>
  );
}