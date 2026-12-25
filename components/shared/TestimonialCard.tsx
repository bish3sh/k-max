"use client";

import { useRef } from "react";
import { Star } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export interface TestimonialCardProps {
  quote: string;
  author: string;
  detail?: string;
  productName?: string;
  rating?: number;
  className?: string;
}

export default function TestimonialCard({
  quote,
  author,
  detail,
  productName,
  rating = 5,
  className = "",
}: TestimonialCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);

  const { contextSafe } = useGSAP({ scope: cardRef });

  const handleMouseEnter = contextSafe(() => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        borderColor: "rgba(140, 119, 100, 0.55)",
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (lineRef.current) {
      gsap.to(lineRef.current, {
        scaleX: 1,
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  const handleMouseLeave = contextSafe(() => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        borderColor: "rgba(48, 42, 37, 0.12)",
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (lineRef.current) {
      gsap.to(lineRef.current, {
        scaleX: 0.35,
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  return (
    <article
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`flex h-full flex-col justify-between border border-[#302a25]/12 bg-secondary/15 p-8 text-[#302a25] sm:p-10 ${className}`}
    >
      <div>
        <div
          aria-label={`${rating} out of 5 stars`}
          className="mb-6 flex items-center gap-1 text-[#8C7764]"
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={`h-3.5 w-3.5 ${
                index < rating ? "fill-[#8C7764] text-[#8C7764]" : "text-[#D9CEC5]"
              }`}
              strokeWidth={1.5}
            />
          ))}
        </div>

        <blockquote className="font-serif text-md leading-relaxed text-[#302a25] sm:text-md">
          “{quote}”
        </blockquote>
      </div>

      <div className="mt-8 pt-6">
        <span
          ref={lineRef}
          aria-hidden="true"
          className="mb-5 block h-px w-full origin-left scale-x-[0.35] bg-[#8C7764]"
        />

        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium tracking-wide text-[#302a25]">
            {author}
          </p>
          {detail && (
            <p className="text-xs text-[#75685b]">{detail}</p>
          )}
          {productName && (
            <p className="mt-2 text-[10px] tracking-[0.16em] text-[#8C7764] uppercase">
              {productName}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}