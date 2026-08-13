"use client";

import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="relative min-h-[135vh] overflow-hidden bg-black text-white flex items-start">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0px, transparent 16px, #de7b41 17px)",
          }}
        />
        <div className="absolute top-20 right-0 md:right-20 w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-[#de7b41]/10 blur-[120px] md:blur-[180px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[220px] h-[220px] md:w-[400px] md:h-[400px] bg-[#de7b41]/10 blur-[100px] md:blur-[160px] rounded-full" />
      </div>
      <div className="container mx-auto px-6 lg:px-16 pt-40 pb-32 relative z-10">
        {/* Top Label */}
        <div className="mb-20 mt-10">
          <span className="text-lg md:text-xl font-semibold tracking-wide uppercase text-zinc-400">
            About
          </span>
        </div>

        <div className="max-w-5xl">
          <h3 className="font-light leading-[1.05] tracking-tight text-[2.8rem] sm:text-4xl md:text-5xl lg:text-[4rem]">
            Building things that work, fast.
            <br />
            <span>2+ years of turning </span>
            <span>complex problems into </span>
            <span>clean scalable products.</span>
          </h3>

          <button className="group relative mt-16 flex h-14 w-14 items-center justify-center rounded-full border border-zinc-600 transition-all duration-300 hover:w-36 hover:bg-white hover:text-black">
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-6" />

            <span className="absolute left-10 opacity-0 transition-all duration-300 group-hover:opacity-100 text-sm font-medium">
              Explore
            </span>
          </button>
        </div>
      </div>

      {/* Background Typography */}
      <div className="pointer-events-none absolute right-6 bottom-12 md:right-10 md:bottom-12 text-right select-none">
        <h3 className="text-[3.5rem] sm:text-[5rem] lg:text-[7rem] font-normal leading-none text-white">
          BUILD
        </h3>

        <h3 className="text-[3.5rem] sm:text-[5rem] lg:text-[7rem] font-normal leading-none text-[#de7b41]">
          CREATE
        </h3>

        <h3 className="text-[3.5rem] sm:text-[5rem] lg:text-[7rem] font-normal leading-none text-zinc-600">
          SCALE
        </h3>
      </div>
    </section>
  );
}