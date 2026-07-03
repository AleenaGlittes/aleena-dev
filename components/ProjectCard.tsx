"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface WorkHeadingProps {
  text?: string;
}

export default function WorkHeading({ text = "WORK" }: WorkHeadingProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray<HTMLElement>(".work-letter", section);

      // scattered starting state: alternate up/down baseline + slight tilt + dim opacity
      letters.forEach((letter, i) => {
        const offsetY = i % 2 === 0 ? -70 : 70;
        const offsetRotate = i % 2 === 0 ? -5 : 5;
        gsap.set(letter, { y: offsetY, rotate: offsetRotate, opacity: 0.3 });
      });

      // as the section scrolls into view, letters converge onto one baseline
      gsap.to(letters, {
        y: 0,
        rotate: 0,
        opacity: 1,
        ease: "power2.out",
        stagger: 0.07,
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          end: "top 30%",
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [text]);

  return (
    <div
      ref={sectionRef}
      className="relative w-full bg-black py-32 md:py-40 overflow-hidden flex items-center justify-center"
    >
      <h2 className="flex" style={{ letterSpacing: "0.2em" }}>
        {text.split("").map((char, i) => (
          <span
            key={i}
            className="work-letter inline-block text-white/60 font-light select-none"
            style={{ fontSize: "clamp(4rem, 12vw, 10rem)", lineHeight: 1 }}
          >
            {char}
          </span>
        ))}
      </h2>
    </div>
  );
}