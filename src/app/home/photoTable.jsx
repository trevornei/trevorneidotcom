"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

// Photos scattered like prints tossed on a table. Positions are percentages
// of the viewport so the pile frames the centered hero on any screen size.
const PHOTOS = [
  { src: "/images/table/photo-1.jpg", alt: "Mountain ridge panorama", className: "left-[-6%] top-[9%] w-[46vw] md:w-[34vw]", rotate: -8 },
  { src: "/images/table/photo-2.jpg", alt: "Sunflowers at sunset", className: "right-[-4%] top-[10%] w-[34vw] md:w-[20vw]", rotate: 7 },
  { src: "/images/table/photo-5.jpg", alt: "Rows of paper lanterns", className: "left-[-8%] top-[44%] w-[40vw] md:w-[22vw]", rotate: 5 },
  { src: "/images/table/photo-4.jpg", alt: "Selfie together", className: "right-[-6%] top-[48%] w-[42vw] md:w-[24vw]", rotate: -5 },
  { src: "/images/table/photo-3.jpg", alt: "Rock climbing", className: "bottom-[-2%] left-[10%] w-[30vw] md:w-[17vw]", rotate: 10 },
  { src: "/images/table/photo-6.jpg", alt: "Shrine by the mountains", className: "bottom-[-6%] right-[18%] w-[44vw] md:w-[26vw]", rotate: -3 },
];

export default function PhotoTable() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".table-photo", {
        y: -80,
        scale: 1.15,
        opacity: 0,
        rotate: (i, el) => Number(el.dataset.rotate) + (i % 2 ? 14 : -14),
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {PHOTOS.map((p) => (
        <figure
          key={p.src}
          data-rotate={p.rotate}
          style={{ rotate: `${p.rotate}deg` }}
          className={`table-photo absolute bg-neutral-100 p-[1.5%] pb-[6%] shadow-[0_20px_40px_rgba(0,0,0,0.6)] ${p.className}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.src} alt={p.alt} className="block w-full" loading="eager" />
        </figure>
      ))}
      {/* Darken the middle of the table so the hero stays readable */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.7)_30%,rgba(0,0,0,0.15)_70%)]" />
    </div>
  );
}
