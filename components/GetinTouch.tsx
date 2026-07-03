"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SocialItem {
  label: string;
  href: string;
  image: string;
  desktopStyle: React.CSSProperties;
}

const SOCIALS: SocialItem[] = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/your-profile",
    image: "/works/innobiz.png",
    desktopStyle: {
      top: "6%",
      right: "6%",
      width: "18vw",
      height: "28vw",
      maxWidth: "340px",
      maxHeight: "520px",
    },
  },
  {
    label: "Instagram",
    href: "https://instagram.com/your-profile",
    image: "/works/inst.png",
    desktopStyle: {
      bottom: "5%",
      left: "6%",
      width: "14vw",
      height: "22vw",
      maxWidth: "320px",
      maxHeight: "420px",
    },
  },
  {
    label: "X",
    href: "https://x.com/your-profile",
    image: "/works/geoeagle.png",
    desktopStyle: {
      top: "20%",
      left: "58%",
      width: "10vw",
      height: "10vw",
      maxWidth: "180px",
      maxHeight: "180px",
    },
  },
  {
    label: "Email",
    href: "mailto:hello@example.com",
    image: "/works/prism.png",
    desktopStyle: {
      bottom: "8%",
      left: "28%",
      // top:"20%",
      width: "9vw",
      height: "9vw",
      maxWidth: "190px",
      maxHeight: "190px",
    },
  },
];

function FloatingImage({
  image,
  href,
  style,
}: {
  image: string;
  href: string;
  style: React.CSSProperties;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={style}
      className="gt-image absolute overflow-hidden cursor-pointer group"
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(max-width:1200px) 30vw, 20vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition duration-500" />
    </a>
  );
}

interface Props {
  index?: string;
}

export default function GetInTouchSection({
  index = "06",
}: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gt-text", {
        y: 70,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".gt-image", {
        y: 100,
        opacity: 0,
        scale: 0.9,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black text-white min-h-screen overflow-hidden"
    >


      {/* Center Content */}
      <div className="relative z-20 flex items-center justify-center min-h-screen px-6">

        <div className="">

          <p className="gt-text uppercase tracking-[6px] text-xs text-white/60">
            Get In Touch
          </p>

          <h2
            className="
              gt-text
              mt-8
              uppercase
              font-light
              leading-[0.82]
              text-[54px]
              sm:text-[82px]
              md:text-[90px]
              lg:text-[140px]
              xl:text-[180px]
            "
          >
            <span className="block">
              LET'S
            </span>

            <span className="block lg:ml-28">
              CONNECT
            </span>
          </h2>
        </div>

      </div>

      {/* Desktop Floating Images */}
      <div className="hidden lg:block">
        {SOCIALS.map((item) => (
          <FloatingImage
            key={item.label}
            image={item.image}
            href={item.href}
            style={item.desktopStyle}
          />
        ))}
      </div>

      {/* Mobile / Tablet Images */}
      <div className="lg:hidden relative z-20 px-6 pb-16">
        <div className="grid grid-cols-2 gap-5 max-w-md mx-auto">
          {SOCIALS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="relative overflow-hidden aspect-[4/5] group"
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                sizes="50vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-500" />

              <div className="absolute bottom-3 left-3">
                <p className="uppercase tracking-[3px] text-[10px] text-white">
                  {item.label}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 w-[900px] h-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03]" />

        <div className="absolute left-1/2 top-1/2 w-[650px] h-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.025]" />

        <div className="absolute left-1/2 top-1/2 w-[420px] h-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.02]" />
      </div>

      {/* Large blurred glow */}
      <div
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[550px]
          h-[550px]
          rounded-full
          bg-white/[0.02]
          blur-[160px]
          pointer-events-none
        "
      />

    </section>
  );
}