"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, LucideIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// lucide-react removed brand/logo icons (Twitter, LinkedIn, Instagram, etc.)
// since they're trademarked — these are simple inline SVGs styled to behave
// the same way as a lucide icon (accepts className for sizing/color via
// currentColor + w-*/h-* utilities).
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.9 2H22l-7.6 8.7L23.3 22h-7.1l-5.6-6.9L4.2 22H1l8.1-9.3L.9 2H8.2l5 6.3L18.9 2zm-1.2 18h1.9L6.4 3.9H4.4L17.7 20z" />
    </svg>
  );
}

interface SocialItem {
  label: string;
  href: string;
  icon: LucideIcon | ((props: { className?: string }) => React.ReactElement);
  desktopStyle: React.CSSProperties;
}

const SOCIALS: SocialItem[] = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/your-profile",
    icon: LinkedInIcon,
    desktopStyle: {
      top: "10%",
      right: "10%",
    },
  },
  {
    label: "Instagram",
    href: "https://instagram.com/your-profile",
    icon: InstagramIcon,
    desktopStyle: {
      bottom: "10%",
      left: "10%",
    },
  },
  {
    label: "X",
    href: "https://x.com/your-profile",
    icon: XIcon,
    desktopStyle: {
      top: "22%",
      left: "58%",
    },
  },
  {
    label: "Email",
    href: "mailto:hello@example.com",
    icon: Mail,
    desktopStyle: {
      bottom: "12%",
      left: "30%",
    },
  },
];

function FloatingIcon({
  icon: Icon,
  label,
  href,
  style,
}: {
  icon: LucideIcon | ((props: { className?: string }) => React.ReactElement);
  label: string;
  href: string;
  style: React.CSSProperties;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={style}
      aria-label={label}
      className="gt-image absolute flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm transition duration-500 hover:scale-110 hover:border-white/40 hover:bg-white/10 lg:h-20 lg:w-20"
    >
      <Icon className="h-6 w-6 text-white/80 transition group-hover:text-white lg:h-8 lg:w-8" />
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
              mt-6
              uppercase
              font-light
              leading-[0.9]
              text-[36px]
              sm:text-[48px]
              md:text-[56px]
              lg:text-[72px]
              xl:text-[84px]
            "
          >
            <span className="block">
              LET&apos;S
            </span>

            <span className="block lg:ml-16">
              CONNECT
            </span>
          </h2>
        </div>

      </div>

      {/* Desktop Floating Icons */}
      <div className="hidden lg:block">
        {SOCIALS.map((item) => (
          <FloatingIcon
            key={item.label}
            icon={item.icon}
            label={item.label}
            href={item.href}
            style={item.desktopStyle}
          />
        ))}
      </div>

      {/* Mobile / Tablet Icons */}
      <div className="lg:hidden relative z-20 px-6 pb-16">
        <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
          {SOCIALS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/5 transition duration-500 group-hover:border-white/40 group-hover:bg-white/10">
                  <Icon className="h-5 w-5 text-white/80 group-hover:text-white" />
                </div>
                <p className="uppercase tracking-[2px] text-[9px] text-white/60">
                  {item.label}
                </p>
              </a>
            );
          })}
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