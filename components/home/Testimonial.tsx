"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import TestimonialCard, { TestimonialCardProps } from "../shared/TestimonialCard";

gsap.registerPlugin(ScrollTrigger, Draggable, useGSAP);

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
  const mobileViewportRef = useRef<HTMLDivElement | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const ctaTextRef = useRef<HTMLSpanElement | null>(null);
  const ctaLineRef = useRef<HTMLSpanElement | null>(null);
  const currentIndexRef = useRef(0);

  const items = testimonials.slice(0, 4);
  const maxIndex = Math.max(0, items.length - 1);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
      currentIndexRef.current = maxIndex;
    }
  }, [currentIndex, maxIndex]);

  const getSlideWidth = () => mobileViewportRef.current?.offsetWidth ?? 0;

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Tablet & Desktop (>= 640px): 2-col -> 4-col grid stagger entrance
      mm.add("(min-width: 640px)", () => {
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
      });

      // Mobile (< 640px): Single-card swipable carousel
      mm.add("(max-width: 639px)", () => {
        const track = mobileTrackRef.current;
        if (!track) return;

        let startX = 0;

        const getBounds = () => ({
          minX: -(maxIndex * getSlideWidth()),
          maxX: 0,
        });

        gsap.set(track, { x: -(currentIndexRef.current * getSlideWidth()) });

        const [draggable] = Draggable.create(track, {
          type: "x",
          edgeResistance: 0.72,
          allowNativeTouchScrolling: true,
          bounds: getBounds(),
          onPress() {
            gsap.killTweensOf(track);
            startX = this.x;
          },
          onRelease() {
            const slideWidth = getSlideWidth();
            if (slideWidth <= 0) return;

            const deltaX = this.x - startX;
            const threshold = Math.min(45, slideWidth * 0.2);

            let targetIndex = Math.round(-this.x / slideWidth);

            if (deltaX < -threshold && targetIndex === currentIndexRef.current) {
              targetIndex = currentIndexRef.current + 1;
            } else if (
              deltaX > threshold &&
              targetIndex === currentIndexRef.current
            ) {
              targetIndex = currentIndexRef.current - 1;
            }

            goToSlide(targetIndex);
          },
        });

        const handleResize = () => {
          draggable?.applyBounds(getBounds());
          gsap.set(track, { x: -(currentIndexRef.current * getSlideWidth()) });
        };

        window.addEventListener("resize", handleResize);

        return () => {
          window.removeEventListener("resize", handleResize);
          draggable?.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [maxIndex] }
  );

  const goToSlide = contextSafe((nextIndex: number) => {
    const clamped = Math.max(0, Math.min(nextIndex, maxIndex));
    currentIndexRef.current = clamped;
    setCurrentIndex(clamped);

    const slideWidth = getSlideWidth();
    if (mobileTrackRef.current) {
      gsap.to(mobileTrackRef.current, {
        x: -(clamped * slideWidth),
        duration: 0.55,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  });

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
      className="bg-background px-6 py-16 sm:px-10 sm:py-24 lg:px-19 lg:py-28"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-[10px] tracking-[0.2em] text-[#8C7764] uppercase">
            {eyebrow}
          </p>
          <h2 className="font-serif text-3xl tracking-[-0.03em] text-secondary sm:text-4xl lg:text-5xl">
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

      {/* Mobile (< 640px): Single-Card Swipable Carousel */}
      <div className="sm:hidden">
        <div
          ref={mobileViewportRef}
          className="relative w-full overflow-hidden"
        >
          <div
            ref={mobileTrackRef}
            className="flex w-full touch-pan-y select-none"
          >
            {items.map((item) => (
              <div key={item.id} className="w-full shrink-0">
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
        </div>

        {/* Mobile Carousel Controls & Pagination Dots */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to testimonial ${idx + 1}`}
                onClick={() => goToSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? "w-6 bg-secondary"
                    : "w-1.5 bg-secondary/25"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => goToSlide(currentIndex - 1)}
              disabled={currentIndex === 0}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#302a25]/15 bg-white/90 text-[#302a25] disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => goToSlide(currentIndex + 1)}
              disabled={currentIndex >= maxIndex}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#302a25]/15 bg-white/90 text-[#302a25] disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      {/* Tablet & Desktop (>= 640px): 2-column -> 4-column Grid */}
      <div className="hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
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