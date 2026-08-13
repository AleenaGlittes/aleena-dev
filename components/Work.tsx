"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cards = [
  { title: "Massio Marketing", category: "Branding • Marketing", image: "/works/massio.png" },
  { title: "Innobiz", category: "Software Company", image: "/works/innobiz.png" },
  { title: "Albix", category: "Web Application", image: "/works/albix.png" },
  { title: "Ecovia", category: "Next.js", image: "/works/ecovia.png" },
  { title: "Geo", category: "Dashboard", image: "/works/geoeagle.png" },
  { title: "Aleliza", category: "Interior Design", image: "/works/aleliza.png" },
];

const HEADING_TEXT = "WORK";

// each letter sticks to one corner of the screen (cycles if text is longer than 4 chars)
const CORNERS = [
  { x: "-38vw", y: "-38vh" }, // top-left
  { x: "38vw", y: "-38vh" },  // top-right
  { x: "-38vw", y: "38vh" },  // bottom-left
  { x: "38vw", y: "38vh" },   // bottom-right
];

export default function DiagonalCardSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const heading = headingRef.current;
    if (!section || !track || !heading) return;

    let tl: gsap.core.Timeline | null = null;
    let st: ScrollTrigger | null = null;
    let resizeTimeout: ReturnType<typeof setTimeout>;

    const build = () => {
      // tear down any previous instance before rebuilding with fresh measurements
      if (tl) tl.scrollTrigger?.kill();
      if (tl) tl.kill();

      const letters = gsap.utils.toArray<HTMLElement>(".work-letter", heading);

      // cards stay fully hidden until the WORK heading finishes its corner-stick + fade sequence
      gsap.set(track, { opacity: 0, x: 0 });
      gsap.set(letters, { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 });

      // measured ONCE per build (on mount, and again on resize) — plain numbers, no runtime functions
      const breakDistance = window.innerHeight * 1.1; // scroll budget for the letter sequence
      const cardsDistance = track.scrollWidth - window.innerWidth; // scroll budget for the card slide
      const totalDistance = breakDistance + cardsDistance;

      tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${totalDistance}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
        },
      });
      st = tl.scrollTrigger!;

      // BEAT 1: letters travel out and stick to their corners, still fully visible
      tl.to(
        letters,
        {
          x: (i: number) => CORNERS[i % CORNERS.length].x,
          y: (i: number) => CORNERS[i % CORNERS.length].y,
          scale: 0.9,
          ease: "power2.out",
          stagger: breakDistance * 0.02,
          duration: breakDistance * 0.55,
        },
        0
      );

      // BEAT 2 (implicit hold): nothing scheduled between 0.55 and 0.75 of breakDistance —
      // letters simply sit still in their corners while that scroll range passes.

      // BEAT 3: letters fade out from the corners
      tl.to(
        letters,
        {
          opacity: 0,
          scale: 0.7,
          ease: "power1.in",
          stagger: breakDistance * 0.015,
          duration: breakDistance * 0.25,
        },
        breakDistance * 0.75
      );

      // PHASE 2: card track fades in and slides left, starting exactly when the letters are gone
      tl.to(
        track,
        { opacity: 1, duration: Math.min(40, cardsDistance * 0.05) },
        breakDistance
      ).to(
        track,
        { x: -cardsDistance, ease: "none", duration: cardsDistance },
        breakDistance
      );
    };

    build();

    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(build, 200);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimeout);
      st?.kill();
      tl?.kill();
    };
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-black overflow-hidden"
      style={{ height: "100vh" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black pointer-events-none z-0" />

      {/* WORK heading — letters stick to the 4 corners, hold, then fade before cards appear */}
      <div
        ref={headingRef}
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
      >
        <h2 className="flex" style={{ letterSpacing: "0.2em" }}>
          {HEADING_TEXT.split("").map((char, i) => (
            <span
              key={i}
              className="work-letter inline-block text-white/70 font-light select-none"
              style={{ fontSize: "clamp(4rem, 12vw, 10rem)", lineHeight: 1 }}
            >
              {char}
            </span>
          ))}
        </h2>
      </div>

      <div
        ref={trackRef}
        className="relative h-full flex items-center will-change-transform z-10"
        style={{
          width: "max-content",
          paddingLeft: "50vw", // first card starts centered-ish, coming from the right as you scroll
          paddingRight: "20vw",
          gap: "5vw",
        }}
      >
        {cards.map((c, i) => (
          <div
            key={c.title}
            className="relative flex-shrink-0 rounded-[20px] md:rounded-[28px] overflow-hidden border border-white/10 bg-zinc-900 w-[85vw] sm:w-[70vw] md:w-[60vw] h-[40vh] sm:h-[50vh] md:h-[65vh]"
            style={{
              maxWidth: "820px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.image}
              alt={c.title}
              className="absolute inset-0 w-full h-full object-contain p-4 md:p-8 transition-transform duration-500 hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            {/* fallback colored background per-card so cards are visually distinct even without images */}
            <div
              className="absolute inset-0 -z-10"
              style={{
                background: `linear-gradient(135deg, hsl(${i * 60}, 40%, 18%), hsl(${i * 60 + 30}, 35%, 10%))`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute top-4 right-6 md:top-6 md:right-8 text-white/20 text-4xl md:text-6xl font-black select-none">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
              <p className="uppercase tracking-[3px] md:tracking-[4px] text-white/60 text-[10px] md:text-xs">{c.category}</p>
              <h3 className="mt-1 md:mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white">{c.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}