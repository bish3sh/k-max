"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "../shared/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface HeroAboutProps {
  heading?: string;
  paragraphs?: string[];
  buttonLabel?: string;
  buttonHref?: string;
  onButtonClick?: () => void;
  videoSrc?: string;
  videoPoster?: string;
  className?: string;
}

const DEFAULT_PARAGRAPHS = [
  "KMAX is about conscious simplicity — effective formulas, thoughtful ingredients, and soft textures designed for real everyday life.",
  "We believe skincare should support your skin, not overwhelm it, combining modern science with a calm, minimal approach.",
];

export default function HeroAbout({
  heading = "New philosophy of selfcare: healthy skin & hair",
  paragraphs = DEFAULT_PARAGRAPHS,
  buttonLabel = "About Us",
  buttonHref = "/about",
  onButtonClick,
  videoSrc = "/videos/about.mp4",
  videoPoster = "/images/hero-about-2.webp",
  className = "",
}: HeroAboutProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const slotRef = useRef<HTMLDivElement | null>(null);
  const videoWrapperRef = useRef<HTMLDivElement | null>(null);
  const textColRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const slot = slotRef.current;
      const videoBox = videoWrapperRef.current;
      const textCol = textColRef.current;
      if (!section || !slot || !videoBox || !textCol) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Gradually fade out the right-hand text & button column
      tl.to(
        textCol,
        {
          opacity: 0,
          ease: "none",
          duration: 0.65,
        },
        0
      );

      // Expand the video wrapper smoothly from its left slot to fill the entire viewport
      tl.to(
        videoBox,
        {
          left: () => {
            const sectionRect = section.getBoundingClientRect();
            const slotRect = slot.getBoundingClientRect();
            return -(slotRect.left - sectionRect.left);
          },
          top: () => {
            const sectionRect = section.getBoundingClientRect();
            const slotRect = slot.getBoundingClientRect();
            return -(slotRect.top - sectionRect.top);
          },
          width: () => section.offsetWidth,
          height: () => section.offsetHeight,
          ease: "power2.inOut",
          duration: 1,
        },
        0
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative flex h-screen w-full items-center overflow-hidden bg-background ${className}`}
    >
      <div className="mx-auto grid w-full max-w-full grid-cols-1 items-center gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-19">
        {/* Left placeholder slot to preserve grid layout while video scales */}
        <div ref={slotRef} className="relative aspect-[4/3] w-full">
          <div
            ref={videoWrapperRef}
            className="absolute top-[0%] left-[0%] z-20 h-full w-full overflow-hidden"
          >
            <video
              src={videoSrc}
              poster={videoPoster}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Right text & button column */}
        <div
          ref={textColRef}
          className="relative z-10 flex max-w-xl flex-col items-start"
        >
          <h2 className="font-serif text-4xl tracking-[-0.03em] text-secondary sm:text-5xl">
            {heading}
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-secondary/90 md:text-base">
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          {buttonLabel && (
            <div className="mt-8">
              <Button
                label={buttonLabel}
                variant="outline"
                size="md"
                href={buttonHref}
                onClick={onButtonClick}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}