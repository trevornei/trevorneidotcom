"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import TABLE_PHOTOS from "./tablePhotos";

// Spots on the "table" where prints land. Positions are percentages of the
// viewport so the pile frames the centered hero on any screen size.
const SLOTS = [
  { className: "left-[-6%] top-[9%] w-[42vw] md:w-[26vw]", rotate: -8 },
  { className: "right-[-4%] top-[10%] w-[38vw] md:w-[22vw]", rotate: 7 },
  { className: "left-[-8%] top-[44%] w-[40vw] md:w-[22vw]", rotate: 5 },
  { className: "right-[-6%] top-[48%] w-[40vw] md:w-[23vw]", rotate: -5 },
  { className: "bottom-[-2%] left-[10%] w-[32vw] md:w-[19vw]", rotate: 10 },
  { className: "bottom-[-6%] right-[18%] w-[40vw] md:w-[24vw]", rotate: -3 },
];

// Returns `count` distinct photos chosen at random (Fisher–Yates shuffle).
export function pickRandomPhotos(photos, count) {
  const pool = [...photos];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

export default function PhotoTable() {
  const ref = useRef(null);
  // Picked on the client after mount so every page load gets a new set
  // (and the server-rendered HTML never disagrees with the browser).
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    setPhotos(pickRandomPhotos(TABLE_PHOTOS, SLOTS.length));
  }, []);

  useEffect(() => {
    if (!photos.length) return;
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
  }, [photos]);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {photos.map((src, i) => (
        <figure
          key={src}
          data-rotate={SLOTS[i].rotate}
          style={{ rotate: `${SLOTS[i].rotate}deg` }}
          className={`table-photo absolute bg-neutral-100 p-[1.5%] pb-[6%] shadow-[0_20px_40px_rgba(0,0,0,0.6)] ${SLOTS[i].className}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className="block max-h-[38vh] w-full object-cover" />
        </figure>
      ))}
      {/* Darken the middle of the table so the hero stays readable */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.7)_30%,rgba(0,0,0,0.15)_70%)]" />
    </div>
  );
}
