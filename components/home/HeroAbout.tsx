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
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

const DEFAULT_PARAGRAPHS = [
  "Serein is about conscious simplicity — effective formulas, thoughtful ingredients, and soft textures designed for real everyday life.",
  "We believe skincare should support your skin, not overwhelm it, combining modern science with a calm, minimal approach.",
];

export default function HeroAbout({
  heading = "New philosophy of selfcare: healthy skin & hair",
  paragraphs = DEFAULT_PARAGRAPHS,
  buttonLabel = "About Us",
  buttonHref = "/about",
  onButtonClick,
  imageSrc = "/images/hero-about-2.webp",
  imageAlt = "Serein skincare jar",
  className = "",
}: HeroAboutProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".about-image", {
        opacity: 0,
        scale: 0.96,
        duration: 0.9,
        ease: "power3.out",
      }).from(
        ".about-stagger",
        {
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: "power2.out",
        },
        "-=0.55"
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
    id="about"
      ref={sectionRef}
      className={`w-full bg-background mt-20 py-0 text-[#302a25] md:py-0 ${className}`}
    >
      <div className="mx-auto grid max-w-full grid-cols-1 items-center gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-19">
        <div className="about-image relative aspect-[4/3] w-full overflow-hidden">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-contain object-center"
          />
        </div>

        <div className="flex max-w-xl flex-col items-start">
          <h2 className="font-serif text-4xl tracking-[-0.03em] text-secondary sm:text-5xl">
            {heading}
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#5c554e] md:text-base">
            {paragraphs.map((text, index) => (
              <p key={index} className="about-stagger">
                {text}
              </p>
            ))}
          </div>

          {buttonLabel && (
            <div className="about-stagger mt-8">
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