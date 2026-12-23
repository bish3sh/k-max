"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ProductCard, { ProductCardProps } from "../shared/ProductCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface BodyProduct extends ProductCardProps {
  id: string;
}

interface BodyProductsProps {
  eyebrow?: string;
  heading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  products?: BodyProduct[];
}

const DEFAULT_PRODUCTS: BodyProduct[] = [
  {
    id: "velvet-body-balm",
    name: "Velvet Body Balm",
    kind: "Rich shea & oat butter · 200 ml",
    price: "$42",
    imageSrc:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1000&q=85",
    tag: "Bestseller",
    href: "/products/velvet-body-balm",
  },
  {
    id: "neroli-body-wash",
    name: "Neroli Silk Body Wash",
    kind: "Gentle botanical cleanser · 250 ml",
    price: "$30",
    imageSrc:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1000&q=85",
    tag: "Daily ritual",
    href: "/products/neroli-silk-body-wash",
  },
  {
    id: "golden-body-oil",
    name: "Golden Nourishing Body Oil",
    kind: "Fast-absorbing dry oil · 100 ml",
    price: "$46",
    imageSrc:
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1000&q=85",
    tag: "Hydrating",
    href: "/products/golden-nourishing-body-oil",
  },
];

export default function BodyProducts({
  eyebrow = "Body care, thoughtfully edited",
  heading = "Body care favorites.",
  ctaLabel = "explore more",
  ctaHref = "/products",
  products = DEFAULT_PRODUCTS,
}: BodyProductsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const ctaTextRef = useRef<HTMLSpanElement | null>(null);
  const ctaLineRef = useRef<HTMLSpanElement | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      gsap.from(".body-card", {
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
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
      id="body"
      className="bg-background mb-30 px-6 py-0 sm:px-10 sm:py-0 lg:px-19"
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

        <Link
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
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.slice(0, 3).map((product) => (
          <div key={product.id} className="body-card">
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
  );
}