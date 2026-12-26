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
  videoSrc = "/videos/about.webm",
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

      const mm = gsap.matchMedia();

      // Desktop & Tablet Landscape: pinned full-viewport expansion
      mm.add("(min-width: 768px)", () => {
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

        tl.to(
          textCol,
          {
            opacity: 0,
            ease: "none",
            duration: 0.65,
          },
          0
        );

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
      });

      // Mobile (< 768px): clean scroll-triggered reveal without cramped pinning
      mm.add("(max-width: 767px)", () => {
        gsap.from(videoBox, {
          opacity: 0,
          scale: 0.96,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from(textCol.children, {
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: textCol,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative flex w-full items-center overflow-hidden bg-background py-16 sm:py-20 md:h-screen md:py-0 ${className}`}
    >
      <div className="mx-auto grid w-full max-w-full grid-cols-1 items-center gap-8 px-6 sm:px-10 md:grid-cols-2 md:gap-12 lg:gap-16 lg:px-19">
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
          <h2 className="font-serif text-3xl leading-tight tracking-[-0.03em] text-secondary sm:text-4xl lg:text-5xl">
            {heading}
          </h2>

          <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-secondary/90 sm:mt-6 sm:space-y-4 md:text-base">
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          {buttonLabel && (
            <div className="mt-6 sm:mt-8">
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