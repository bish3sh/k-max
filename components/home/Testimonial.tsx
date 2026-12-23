"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TestimonialCard, { TestimonialCardProps } from "../shared/TestimonialCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface TestimonialItem extends TestimonialCardProps {
  id: string;
}

interface TestimonialSectionProps {
  eyebrow?: string;
  heading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  testimonials?: TestimonialItem[];
}

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "My skin barrier felt calmer within the first week. Nothing heavy or overpowering—just clean, quiet hydration that lasts all day.",
    author: "Ananya S.",
    detail: "Dry & sensitive skin · Verified buyer",
    productName: "Cloud Milk Moisturizer",
    rating: 5,
  },
  {
    id: "t-2",
    quote:
      "A few drops of the scalp elixir before washing completely changed the texture and shine of my hair without weighing down my roots.",
    author: "Meera K.",
    detail: "Fine, wavy hair · Verified buyer",
    productName: "Botanical Scalp Elixir",
    rating: 5,
  },
  {
    id: "t-3",
    quote:
      "The body balm melts effortlessly after a shower and leaves a subtle, grounded scent. It has replaced three other jars on my shelf.",
    author: "Riya T.",
    detail: "Daily ritual · Verified buyer",
    productName: "Velvet Body Balm",
    rating: 5,
  },
  {
    id: "t-4",
    quote:
      "Gentle enough for every evening yet leaves my skin visibly brighter by morning. It feels like a quiet reset at the end of a long day.",
    author: "Kavya N.",
    detail: "Combination skin · Verified buyer",
    productName: "The Daily Cleanser",
    rating: 5,
  },
];

export default function TestimonialSection({
  eyebrow = "Words from our community",
  heading = "Quietly loved rituals.",
  ctaLabel = "Read all reviews",
  ctaHref = "/reviews",
  testimonials = DEFAULT_TESTIMONIALS,
}: TestimonialSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const ctaTextRef = useRef<HTMLSpanElement | null>(null);
  const ctaLineRef = useRef<HTMLSpanElement | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      gsap.from(".testimonial-card", {
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: sectionRef }
  );

  const handleCtaEnter = contextSafe(() => {
    if (ctaTextRef.current) {
      gsap.to(ctaTextRef.current, {
        scale: 1.06,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (ctaLineRef.current) {
      gsap.to(ctaLineRef.current, {
        scaleX: 0.65,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  const handleCtaLeave = contextSafe(() => {
    if (ctaTextRef.current) {
      gsap.to(ctaTextRef.current, {
        scale: 1,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (ctaLineRef.current) {
      gsap.to(ctaLineRef.current, {
        scaleX: 1,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="bg-background px-6 py-20 sm:px-10 sm:py-28 lg:px-19"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-[10px] tracking-[0.2em] text-[#8C7764] uppercase">
            {eyebrow}
          </p>
          <h2 className="font-serif text-4xl tracking-[-0.03em] text-secondary sm:text-5xl">
            {heading}
          </h2>
        </div>

        {/* <Link
          href={ctaHref}
          onMouseEnter={handleCtaEnter}
          onMouseLeave={handleCtaLeave}
          className="inline-flex w-fit flex-col items-center pb-1 text-base tracking-[0.15em] text-[#51483f] uppercase"
        >
          <span ref={ctaTextRef} className="inline-block pb-1">
            {ctaLabel}
          </span>
          <span
            ref={ctaLineRef}
            aria-hidden="true"
            className="block h-px w-full origin-center bg-[#8C7764]"
          />
        </Link> */}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {testimonials.slice(0, 4).map((item) => (
          <div key={item.id} className="testimonial-card">
            <TestimonialCard
              quote={item.quote}
              author={item.author}
              detail={item.detail}
              productName={item.productName}
              rating={item.rating}
            />
          </div>
        ))}
      </div>
    </section>
  );
}