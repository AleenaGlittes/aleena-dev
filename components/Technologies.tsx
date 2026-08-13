"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiExpo,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiOdoo,
  SiGit,
  SiGreensock,
  SiFramer,
} from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

interface StackItem {
  name: string;
  subtitle?: string;
  icon: IconType;
  color: string; // brand color, used for the icon only
}

interface StackCategory {
  label: string;
  accent: string; // tailwind text color class for the category label
  items: StackItem[];
}

// Edit freely — this whole section is driven off this array.
const STACK: StackCategory[] = [
  {
    label: "LANGUAGES",
    accent: "text-violet-400",
    items: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    ],
  },
  {
    label: "FRONTEND & MOBILE",
    accent: "text-sky-400",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "React Native", subtitle: "(Expo)", icon: SiExpo, color: "#FFFFFF" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", subtitle: "(NativeWind)", icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    label: "BACKEND & DATA",
    accent: "text-emerald-400",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "Odoo", subtitle: "(ERP)", icon: SiOdoo, color: "#714B67" },
    ],
  },
  {
    label: "TOOLS & MOTION",
    accent: "text-amber-400",
    items: [
      { name: "Git", icon: SiGit, color: "#F05033" },
      { name: "GSAP", subtitle: "(ScrollTrigger)", icon: SiGreensock, color: "#88CE02" },
      { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
    ],
  },
];

export default function TechStackSection() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // heading fades/rises in once
      gsap.from(".stack-heading > *", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.08,
      });

      // each category row reveals its icons with a stagger as it scrolls into view
      gsap.utils.toArray<HTMLElement>(".stack-category").forEach((category) => {
        const items = category.querySelectorAll(".stack-item");
        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.05,
          scrollTrigger: {
            trigger: category,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative bg-black text-white overflow-hidden py-24 px-6 md:px-12 lg:px-20"
    >
      {/* subtle grid-line background */}
      {/* <div
        className="absolute inset-0 opacity-[0.18] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        }}
      /> */}

      <div className="relative grid grid-cols-1 lg:grid-cols-[560px_1fr] gap-x-16 gap-y-20">
        {/* LEFT — sticky heading, given more room and weight */}
        <div className="stack-heading lg:sticky lg:top-28 h-fit">
          <p className="font-heading uppercase tracking-[6px] text-white/40 text-xs mb-8">Stack</p>
          <h2 className="font-heading font-normal text-6xl md:text-7xl lg:text-8xl leading-[1.05] max-w-[10ch]">
            What&apos;s actually in my builds.
          </h2>
          {/* <p className="mt-8 text-white/50 text-lg md:text-xl max-w-[36ch]">
            No padding, no filler — just what ships to production.
          </p> */}
        </div>

        {/* RIGHT — categorized icon grid, starts lower, near where the heading ends */}
        <div className="flex flex-col divide-y divide-white/10 lg:mt-96">
          {STACK.map((category) => (
            <div
              key={category.label}
              className="stack-category grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-6 sm:gap-10 py-10 md:py-12"
            >
              <p
                className={`font-heading text-xs font-semibold tracking-[3px] uppercase ${category.accent}`}
              >
                {category.label}
              </p>

              <div className="flex flex-wrap gap-x-8 gap-y-6">
                {category.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="stack-item flex flex-col items-center text-center gap-2 w-16"
                    >
                      <Icon size={26} color={item.color} />
                      <div>
                        <p className="font-heading text-xs font-medium text-white leading-tight">
                          {item.name}
                        </p>
                        {item.subtitle && (
                          <p className="font-heading text-[10px] text-white/40 leading-tight mt-0.5">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}