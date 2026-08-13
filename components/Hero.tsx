"use client";

import Image from "next/image";

export default function Hero() {
    const handleScroll = () => {
        const workSection = document.getElementById("work");
        if (workSection) {
            workSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative min-h-screen overflow-hidden bg-black">
            <div className="absolute inset-0 bg-black" />

            <div className="container relative z-10 mx-auto flex min-h-screen flex-col-reverse items-center justify-center px-6 py-12 lg:flex-row lg:py-0">

                {/* Text Section */}
                <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left lg:translate-x-20">
                    <h2 className="text-2xl font-normal text-white sm:text-4xl md:text-5xl lg:text-7xl">
                        HI, I AM
                    </h2>

                    <h1 className="mt-2 text-5xl font-bold text-[#de7b41] sm:text-7xl md:text-8xl lg:text-9xl">
                        ALEENA
                    </h1>

                    <div className="mt-4 sm:mt-6">
                        <p className="font-heading text-base font-normal uppercase tracking-[4px] text-transparent [-webkit-text-stroke:1px_#ffffff] sm:text-2xl sm:tracking-[6px] md:text-3xl md:tracking-[8px] lg:text-5xl lg:[-webkit-text-stroke:2px_#ffffff]">
                            SOFTWARE DEVELOPER
                        </p>
                    </div>

                    <button
                        onClick={handleScroll}
                        className="mt-6 sm:mt-8 rounded-full border border-[#de7b41] px-8 py-4 text-white transition-all hover:bg-[#de7b41] cursor-pointer"
                    >
                        VIEW PROJECTS
                    </button>
                </div>

                {/* Image Section */}
                <div className="relative mb-6 flex flex-1 justify-center lg:mb-0">
                    {/* Gradient glow behind the image, matching the name color */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] sm:h-[420px] sm:w-[420px] lg:h-[560px] lg:w-[560px]"
                        style={{
                            background:
                                "radial-gradient(circle, rgba(222,123,65,0.55) 0%, rgba(222,123,65,0.25) 45%, rgba(222,123,65,0) 75%)",
                        }}
                    />

                    <Image
                        src="/aleenavincent.png"
                        alt="Aleena"
                        width={600}
                        height={400}
                        priority
                        className="relative h-auto w-full max-w-[250px] sm:max-w-[380px] md:max-w-[480px] lg:max-w-[600px]"
                    />
                </div>

            </div>
        </section>
    );
}