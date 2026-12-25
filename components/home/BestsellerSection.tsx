"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Button from "../shared/Button";
import BestProductCard, { BestProductCardProps } from "../shared/BestProductCard";

gsap.registerPlugin(useGSAP);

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

const VISIBLE_COUNT = 4;

export default function BestsellerSection({
  heading = "Best Sellers",
  viewMoreLabel = "View more",
  viewMoreHref = "/products",
  onViewMoreClick,
  products = DEFAULT_PRODUCTS,
}: BestsellerSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
    const ctaTextRef = useRef<HTMLSpanElement | null>(null);
  const ctaLineRef = useRef<HTMLSpanElement | null>(null);

  const totalItems = products.length;
  const maxIndex = Math.max(0, totalItems - VISIBLE_COUNT);
  const [currentIndex, setCurrentIndex] = useState(0);

  const { contextSafe } = useGSAP(
    () => {
      if (!trackRef.current || !progressRef.current) return;

      const initialStepPercent = (100 / VISIBLE_COUNT) * currentIndex;
      const initialProgressPercent =
        maxIndex > 0 ? (currentIndex / maxIndex) * 100 : 100;

      gsap.set(trackRef.current, { left: `-${initialStepPercent}%` });
      gsap.set(progressRef.current, { width: `${initialProgressPercent}%` });
    },
    { scope: sectionRef }
  );

  const goToIndex = contextSafe((nextIndex: number) => {
    const clampedIndex = Math.max(0, Math.min(nextIndex, maxIndex));
    setCurrentIndex(clampedIndex);

    const offsetPercent = (100 / VISIBLE_COUNT) * clampedIndex;
    const progressPercent =
      maxIndex > 0 ? (clampedIndex / maxIndex) * 100 : 100;

    if (trackRef.current) {
      gsap.to(trackRef.current, {
        left: `-${offsetPercent}%`,
        duration: 0.7,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (progressRef.current) {
      gsap.to(progressRef.current, {
        width: `${progressPercent}%`,
        duration: 0.7,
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
      className="w-full bg-background py-15 text-[#302a25]"
    >
      {/* <div className="flex w-full items-center justify-between px-6 pb-8 md:px-19">
        <h2 className="font-serif text-4xl tracking-[-0.03em] text-secondary sm:text-5xl">
          {heading}
        </h2>

        <Button
          label={viewMoreLabel}
          variant="outline"
          size="md"
          href={viewMoreHref}
          onClick={onViewMoreClick}
        />
      </div> */}

      <div className="mb-10 flex flex-col justify-between gap-4 px-6 pb-4 md:px-19 sm:mb-12 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-forground">The shelf, thoughtfully edited</p>
          <h2 className="font-serif text-4xl tracking-[-0.03em] text-secondary sm:text-5xl">Everyday favorites.</h2>
        </div>
        {/* <Link
          href="#featured"
          className="w-fit border-b border-[#8C7764] pb-1 text-md uppercase tracking-[0.15em] text-[#51483f]"
        >
          Shop now
        </Link> */}
        {/* <a
          href="#featured"
          className="w-fit border-b border-[#8C7764] pb-1 text-md uppercase tracking-[0.15em] text-[#51483f]"
        >
          Shop now
        </a> */}
        <Link
          href="/shop"
          onMouseEnter={handleCtaEnter}
          onMouseLeave={handleCtaLeave}
          className="inline-flex w-fit flex-col items-center pb-1 text-base tracking-[0.15em] text-[#51483f] uppercase"
        >
          <span ref={ctaTextRef} className="inline-block pb-1">
            SHOP NOW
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
          className="absolute top-[46%] left-[1.5%] z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#302a25]/15 bg-white/90 text-[#302a25] shadow-sm hover:bg-white disabled:cursor-not-allowed disabled:border-[#302a25]/10 disabled:bg-white/55 disabled:text-[#302a25]/35 disabled:shadow-none"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          aria-label="Next products"
          onClick={handleNext}
          disabled={isAtEnd}
          className="absolute top-[46%] right-[1.5%] z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#302a25]/15 bg-white/90 text-[#302a25] shadow-sm hover:bg-white disabled:cursor-not-allowed disabled:border-[#302a25]/10 disabled:bg-white/55 disabled:text-[#302a25]/35 disabled:shadow-none"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
        </button>

        <div className="relative w-full overflow-hidden">
          <div
            ref={trackRef}
            className="relative left-[0%] flex w-full divide-x divide-[#302a25]/10"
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

      <div className="mt-8 flex w-full justify-center px-6">
        <div className="h-[2px] w-36 overflow-hidden bg-color3">
          <div ref={progressRef} className="h-full w-0 bg-secondary" />
        </div>
      </div>
    </section>
  );
}