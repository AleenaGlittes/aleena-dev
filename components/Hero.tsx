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
            <div className="absolute inset-0 bg-[#131014]" />

            <div className="container relative z-10 mx-auto flex min-h-screen flex-col-reverse items-center justify-center px-6 lg:flex-row">

                {/* Text Section */}
                <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left lg:translate-x-20">
                    <h2 className="text-3xl font-normal text-white sm:text-5xl lg:text-7xl">
                        HI, I AM
                    </h2>

                    <h1 className="mt-2 text-6xl font-bold text-[#de7b41] sm:text-7xl lg:text-9xl">
                        ALEENA
                    </h1>

                    <div className="mt-6">
                        <p className="font-heading text-3xl font-normal uppercase tracking-[8px] text-transparent [-webkit-text-stroke:2px_#ffffff] lg:text-5xl">
                            SOFTWARE DEVELOPER
                        </p>
                    </div>

                    <button
                        onClick={handleScroll}
                        className="mt-8 rounded-full border border-[#de7b41] px-8 py-4 text-white transition-all hover:bg-[#de7b41] cursor-pointer"
                    >
                        VIEW PROJECTS
                    </button>
                </div>

                {/* Image Section */}
                <div className="mb-10 flex flex-1 justify-center lg:mb-0">
                    <Image
                        src="/aleenav.png"
                        alt="Aleena"
                        width={600}
                        height={400}
                        priority
                        className="h-auto w-full max-w-[300px] sm:max-w-[450px] lg:max-w-[600px]"
                    />
                </div>

            </div>
        </section>
    );
}