"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import BestProductCard, { BestProductCardProps } from "../shared/BestProductCard";

gsap.registerPlugin(useGSAP, Draggable);

export interface BestsellerItem extends BestProductCardProps {
  id: string;
}

interface BestsellerSectionProps {
  heading?: string;
  viewMoreLabel?: string;
  viewMoreHref?: string;
  onViewMoreClick?: () => void;
  products?: BestsellerItem[];
}

const DEFAULT_PRODUCTS: BestsellerItem[] = [
  {
    id: "1",
    tag: "ILLUMINATE",
    name: "Illuminating cleansing gel",
    price: "Rs. 3,500",
    imageSrc: "/images/best-1.webp",
    href: "/products/illuminating-cleansing-gel",
  },
  {
    id: "2",
    tag: "UNIFY",
    name: "Unifying serum spray",
    price: "Rs. 3,400",
    imageSrc: "/images/best-2.webp",
    href: "/products/unifying-serum-spray",
  },
  {
    id: "3",
    tag: "NATURAL GLOW",
    name: "Super glow set",
    price: "Rs. 8,200",
    imageSrc: "/images/best-3.webp",
    href: "/products/super-glow-set",
  },
  {
    id: "4",
    tag: "PROTECT",
    name: "Radiance day oil",
    price: "Rs. 6,900",
    imageSrc: "/images/best-4.webp",
    href: "/products/radiance-day-oil",
  },
  {
    id: "5",
    tag: "HYDRATE",
    name: "Botanical moisture cream",
    price: "Rs. 4,800",
    imageSrc: "/images/best-5.webp",
    href: "/products/botanical-moisture-cream",
  },
  {
    id: "6",
    tag: "RESTORE",
    name: "Overnight repair elixir",
    price: "€74,00",
    imageSrc: "/images/best-6.webp",
    href: "/products/overnight-repair-elixir",
  },
];

const getVisibleCount = () => {
  if (typeof window === "undefined") return 4;
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 1024) return 2;
  return 4;
};

export default function BestsellerSection({
  heading = "Everyday favorites.",
  viewMoreLabel = "SHOP NOW",
  viewMoreHref = "/shop",
  products = DEFAULT_PRODUCTS,
}: BestsellerSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const ctaTextRef = useRef<HTMLSpanElement | null>(null);
  const ctaLineRef = useRef<HTMLSpanElement | null>(null);
  const currentIndexRef = useRef(0);

  const [visibleCount, setVisibleCount] = useState<number>(4);
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalItems = products.length;
  const maxIndex = Math.max(0, totalItems - visibleCount);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
      currentIndexRef.current = maxIndex;
    }
  }, [currentIndex, maxIndex]);

  const getStepWidth = () => {
    const viewport = viewportRef.current;
    if (!viewport) return 0;
    return viewport.offsetWidth / visibleCount;
  };

  const { contextSafe } = useGSAP(
    () => {
      const track = trackRef.current;
      const progress = progressRef.current;
      if (!track || !progress) return;

      const clamped = Math.min(currentIndexRef.current, maxIndex);
      const stepWidth = getStepWidth();
      const progressPercent =
        maxIndex > 0 ? (clamped / maxIndex) * 100 : 100;

      gsap.set(track, { x: -(clamped * stepWidth) });
      gsap.set(progress, { width: `${progressPercent}%` });

      const mm = gsap.matchMedia();

      mm.add("(max-width: 1023px)", () => {
        let startX = 0;

        const getBounds = () => ({
          minX: -(maxIndex * getStepWidth()),
          maxX: 0,
        });

        const [draggable] = Draggable.create(track, {
          type: "x",
          edgeResistance: 0.72,
          dragClickables: true,
          allowNativeTouchScrolling: true,
          bounds: getBounds(),
          onPress() {
            gsap.killTweensOf(track);
            startX = this.x;
          },
          onDrag() {
            const step = getStepWidth();
            const totalTravel = maxIndex * step;
            if (totalTravel <= 0) return;

            const rawProgress = Math.max(
              0,
              Math.min(100, (-this.x / totalTravel) * 100)
            );
            gsap.set(progress, { width: `${rawProgress}%` });
          },
          onRelease() {
            const step = getStepWidth();
            if (step <= 0) return;

            const deltaX = this.x - startX;
            const swipeThreshold = Math.min(50, step * 0.2);

            let targetIndex = Math.round(-this.x / step);

            if (
              deltaX < -swipeThreshold &&
              targetIndex === currentIndexRef.current
            ) {
              targetIndex = currentIndexRef.current + 1;
            } else if (
              deltaX > swipeThreshold &&
              targetIndex === currentIndexRef.current
            ) {
              targetIndex = currentIndexRef.current - 1;
            }

            goToIndex(targetIndex);
          },
        });

        const handleBoundsResize = () => {
          draggable?.applyBounds(getBounds());
        };

        window.addEventListener("resize", handleBoundsResize);

        return () => {
          window.removeEventListener("resize", handleBoundsResize);
          draggable?.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [visibleCount, maxIndex] }
  );

  const goToIndex = contextSafe((nextIndex: number) => {
    const clampedIndex = Math.max(0, Math.min(nextIndex, maxIndex));
    currentIndexRef.current = clampedIndex;
    setCurrentIndex(clampedIndex);

    const stepWidth = getStepWidth();
    const progressPercent =
      maxIndex > 0 ? (clampedIndex / maxIndex) * 100 : 100;

    if (trackRef.current) {
      gsap.to(trackRef.current, {
        x: -(clampedIndex * stepWidth),
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (progressRef.current) {
      gsap.to(progressRef.current, {
        width: `${progressPercent}%`,
        duration: 0.6,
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

  const handlePrev = () => {
    if (currentIndex > 0) {
      goToIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < maxIndex) {
      goToIndex(currentIndex + 1);
    }
  };

  const isAtStart = currentIndex === 0;
  const isAtEnd = currentIndex >= maxIndex;

  return (
    <section
      id="bestSeller"
      ref={sectionRef}
      className="w-full bg-background py-14 text-[#302a25] sm:py-20"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 px-6 pb-2 sm:mb-12 sm:flex-row sm:items-end sm:px-10 sm:pb-4 lg:px-19">
        <div>
          <p className="mb-3 text-[10px] tracking-[0.2em] text-foreground uppercase">
            The shelf, thoughtfully edited
          </p>
          <h2 className="font-serif text-3xl tracking-[-0.03em] text-secondary sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
        </div>

        <Link
          href={viewMoreHref}
          onMouseEnter={handleCtaEnter}
          onMouseLeave={handleCtaLeave}
          className="inline-flex w-fit flex-col items-center pb-1 text-sm tracking-[0.15em] text-[#51483f] uppercase sm:text-base"
        >
          <span ref={ctaTextRef} className="inline-block pb-1">
            {viewMoreLabel}
          </span>
          <span
            ref={ctaLineRef}
            aria-hidden="true"
            className="block h-px w-full origin-center bg-[#8C7764]"
          />
        </Link>
      </div>

      <div className="relative w-full overflow-hidden border-y border-[#302a25]/10">
        <button
          type="button"
          aria-label="Previous products"
          onClick={handlePrev}
          disabled={isAtStart}
          className="absolute top-[46%] left-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#302a25]/15 bg-white/90 text-[#302a25] shadow-sm hover:bg-white disabled:cursor-not-allowed disabled:border-[#302a25]/10 disabled:bg-white/55 disabled:text-[#302a25]/35 disabled:shadow-none sm:left-[1.5%] sm:h-10 sm:w-10"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          aria-label="Next products"
          onClick={handleNext}
          disabled={isAtEnd}
          className="absolute top-[46%] right-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#302a25]/15 bg-white/90 text-[#302a25] shadow-sm hover:bg-white disabled:cursor-not-allowed disabled:border-[#302a25]/10 disabled:bg-white/55 disabled:text-[#302a25]/35 disabled:shadow-none sm:right-[1.5%] sm:h-10 sm:w-10"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
        </button>

        <div ref={viewportRef} className="relative w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-full touch-pan-y select-none divide-x divide-[#302a25]/10 lg:select-auto"
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="w-full shrink-0 sm:w-1/2 lg:w-1/4"
              >
                <BestProductCard
                  name={product.name}
                  price={product.price}
                  imageSrc={product.imageSrc}
                  imageAlt={product.imageAlt}
                  tag={product.tag}
                  href={product.href}
                  onClick={product.onClick}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex w-full justify-center px-6 sm:mt-8">
        <div className="h-[2px] w-28 overflow-hidden bg-color3 sm:w-36">
          <div ref={progressRef} className="h-full w-0 bg-secondary" />
        </div>
      </div>
    </section>
  );
}