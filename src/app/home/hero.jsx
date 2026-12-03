"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrambleTextPlugin from "gsap/ScrambleTextPlugin";
gsap.registerPlugin(ScrambleTextPlugin);

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Initial load ──
      gsap.from(".hero-header", {
        y: -60,
        opacity: 0,
        duration: 1.3,
        ease: "power3.out",
      });

      gsap.to("#scrmbl-name", {
        duration: 2.2,
        scrambleText: {
          text: "Trevor Nei",
          chars: "THEINTERNETISAFAD",
          speed: 100,
        },
      });

      gsap.to("#scrmbl-title", {
        duration: 2,
        delay: 0.4,
        scrambleText: {
          text: "Outdoorsman. Traveler. Tinkerer.",
          chars: "110111001001110111001001",
          delimiter: " ",
          speed: 30,
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative"
    >
      {/* ── HEADER ── */}
      <div className="hero-header flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-12">
        {/* Profile photo — replaces AI illustration */}
        <div className="h-32 w-32 shrink-0 overflow-hidden rounded-full border border-white/10 md:h-44 md:w-44">
          <Image
            src="/images/photos/hero.webp"
            alt="Trevor Nei"
            width={400}
            height={400}
            priority
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col items-center gap-y-2 text-center md:items-start md:text-left">
          <h1
            id="scrmbl-name"
            className="font-silkscreen text-5xl font-bold text-white md:text-6xl lg:text-7xl"
          >
            Trevor Nei
          </h1>
          <p id="scrmbl-title" className="font-mono text-base text-white/60 md:text-xl">
            Outdoorsman. Traveler. Tinkerer.
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/30">
            Missoula, MT
          </p>
          <div className="mt-3 flex items-center gap-x-6">
            <a href="https://www.github.com/trevornei" target="_blank" rel="noopener noreferrer">
              <Image
                src="/images/icons/github-mark-white.webp"
                alt="GitHub"
                width={24}
                height={24}
                className="opacity-50 transition-opacity hover:opacity-100"
              />
            </a>
            <a href="https://www.linkedin.com/in/trevornei-dev/" target="_blank" rel="noopener noreferrer">
              <Image
                src="/images/icons/LI-In-Bug.webp"
                alt="LinkedIn"
                width={24}
                height={24}
                className="opacity-50 transition-opacity hover:opacity-100"
              />
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
