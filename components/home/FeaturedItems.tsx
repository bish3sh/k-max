"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ProductCard, { ProductCardProps } from "../shared/ProductCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface FeaturedProduct extends ProductCardProps {
  id: string;
}

interface FeaturedItemsProps {
  eyebrow?: string;
  heading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  products?: FeaturedProduct[];
}

const DEFAULT_PRODUCTS: FeaturedProduct[] = [
  {
    id: "botanical-scalp-elixir",
    name: "Botanical Scalp Elixir",
    kind: "Nourishing root oil · 50 ml",
    price: "$38",
    imageSrc:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85",
    tag: "Bestseller",
    href: "/products/botanical-scalp-elixir",
  },
  {
    id: "silk-repair-hair-mask",
    name: "Silk Repair Hair Mask",
    kind: "Deep conditioning treatment · 200 ml",
    price: "$44",
    imageSrc:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1000&q=85",
    tag: "Hair ritual",
    href: "/products/silk-repair-hair-mask",
  },
  {
    id: "hydrating-hair-mist",
    name: "Hydrating Hair Mist",
    kind: "Lightweight shine spray · 120 ml",
    price: "$32",
    imageSrc:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1000&q=85",
    tag: "Daily essential",
    href: "/products/hydrating-hair-mist",
  },
];

export default function FeaturedItems({
  eyebrow = "Hair care, thoughtfully edited",
  heading = "Hair care favorites.",
  ctaLabel = "explore more",
  ctaHref = "/products",
  products = DEFAULT_PRODUCTS,
}: FeaturedItemsProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const ctaTextRef = useRef<HTMLSpanElement | null>(null);
  const ctaLineRef = useRef<HTMLSpanElement | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const cards = gsap.utils.toArray<HTMLElement>(".featured-card", section);
      const mm = gsap.matchMedia();

      // Desktop (>= 1024px): Pinned sequential entrance from left
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            pin: section,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, index) => {
          tl.from(
            card,
            {
              x: () => -(card.getBoundingClientRect().left + card.offsetWidth + 40),
              opacity: 0,
              duration: 1,
              ease: "power2.out",
            },
            index * 1
          );
        });
      });

      // Mobile & Tablet (< 1024px): Unpinned responsive entrance from left
      mm.add("(max-width: 1023px)", () => {
        cards.forEach((card) => {
          gsap.from(card, {
            x: -48,
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: wrapperRef }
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
    <div ref={wrapperRef}>
      <section
        ref={sectionRef}
        id="hair"
        className="flex w-full flex-col justify-center overflow-x-hidden bg-background px-6 py-16 sm:px-10 sm:py-20 lg:min-h-screen lg:px-19 lg:py-16"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.2em] text-foreground uppercase">
              {eyebrow}
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.03em] text-secondary sm:text-4xl lg:text-5xl">
              {heading}
            </h2>
          </div>

          <Link
            href={ctaHref}
            onMouseEnter={handleCtaEnter}
            onMouseLeave={handleCtaLeave}
            className="inline-flex w-fit flex-col items-center pb-1 text-sm tracking-[0.15em] text-[#51483f] uppercase sm:text-base"
          >
            <span ref={ctaTextRef} className="inline-block pb-1">
              {ctaLabel}
            </span>
            <span
              ref={ctaLineRef}
              aria-hidden="true"
              className="block h-px w-full origin-center bg-[#8C7764]"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <div key={product.id} className="featured-card">
              <ProductCard
                name={product.name}
                kind={product.kind}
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
      </section>
    </div>
  );
}