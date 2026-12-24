"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "../shared/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Divider() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          gsap.set(bgRef.current, {
            visibility: self.isActive ? "visible" : "hidden",
          });
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="quote"
      className="relative w-full overflow-hidden px-6 py-20 text-center sm:px-10 sm:py-28 [clip-path:inset(0)]"
    >
      <div
        ref={bgRef}
        className="pointer-events-none fixed top-[0%] left-[0%] -z-10 h-screen w-screen invisible"
      >
        <img
          src="/images/divider.webp"
          alt="Serein background"
          className="h-full w-full object-cover"
        />
        <div className="absolute top-[0%] left-[0%] h-full w-full bg-secondary/60" />
      </div>

      <div className="relative z-10">
        <blockquote className="mx-auto max-w-3xl font-serif text-3xl leading-[1.25] tracking-[-0.025em] text-main sm:text-5xl">
          “Quiet rituals leave the longest impression on the skin.”
        </blockquote>
        <div className="mt-8">
          <Button label="Explore Shop" href="/shop" variant="outline2" />
        </div>
      </div>
    </section>
  );
}
