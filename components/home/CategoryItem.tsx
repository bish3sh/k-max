"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "../shared/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface CategoryItem {
  id: string;
  title: string;
  buttonLabel?: string;
  href: string;
  imageSrc: string;
  imageAlt?: string;
}

interface CategorySectionProps {
  categories?: CategoryItem[];
  className?: string;
}

const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    id: "face",
    title: "FACE CARE RITUALS",
    buttonLabel: "SHOP NOW",
    href: "/collections/face",
    imageSrc: "/images/face.webp",
    imageAlt: "Face care rituals",
  },
  {
    id: "body",
    title: "BODY CARE",
    buttonLabel: "SHOP NOW",
    href: "/collections/body-hair",
    imageSrc: "/images/body.webp",
    imageAlt: "Body and hair treatments",
  },
  {
    id: "gifts-sets",
    title: "HAIR TREATMENTS",
    buttonLabel: "SHOP NOW",
    href: "/collections/gifts-sets",
    imageSrc: "/images/hair.webp",
    imageAlt: "Gifts and sets",
  },
];

export default function CategorySection({
  categories = DEFAULT_CATEGORIES,
  className = "",
}: CategorySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      gsap.from(".category-card", {
        opacity: 0,
        scale: 0.97,
        duration: 0.85,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: sectionRef }
  );

  const handleMouseEnter = contextSafe((cardEl: HTMLAnchorElement | null) => {
    if (!cardEl) return;
    const img = cardEl.querySelector<HTMLImageElement>(".category-img");
    const cta = cardEl.querySelector<HTMLSpanElement>(".category-cta");

    if (img) {
      gsap.to(img, {
        scale: 1.05,
        duration: 0.75,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (cta) {
      gsap.to(cta, {
        backgroundColor: "#ffffff",
        color: "#302a25",
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  const handleMouseLeave = contextSafe((cardEl: HTMLAnchorElement | null) => {
    if (!cardEl) return;
    const img = cardEl.querySelector<HTMLImageElement>(".category-img");
    const cta = cardEl.querySelector<HTMLSpanElement>(".category-cta");

    if (img) {
      gsap.to(img, {
        scale: 1,
        duration: 0.75,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (cta) {
      gsap.to(cta, {
        backgroundColor: "rgba(255, 255, 255, 0)",
        color: "#ffffff",
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  return (
    <section
      ref={sectionRef}
      className={`mt-6 w-full bg-background px-6 py-16 sm:mt-10 sm:px-10 sm:py-20 lg:px-19 ${className}`}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-[10px] tracking-[0.2em] text-foreground uppercase">
            Targeted Solutions
          </p>
          <h2 className="font-serif text-3xl tracking-[-0.03em] text-secondary sm:text-4xl lg:text-5xl">
            Our Categories
          </h2>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            onMouseEnter={(e) => handleMouseEnter(e.currentTarget)}
            onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            className="category-card relative block aspect-[4/3] w-full overflow-hidden bg-[#e8e2dc] sm:aspect-[3/4]"
          >
            <img
              src={category.imageSrc}
              alt={category.imageAlt || category.title}
              className="category-img h-full w-full object-cover object-center"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

            <div className="absolute bottom-6 left-6 z-10 flex flex-col items-start gap-3 pr-6 sm:bottom-[7%] sm:left-[8%] sm:gap-4">
              <h3 className="text-xs font-normal tracking-[0.16em] text-white uppercase sm:text-sm">
                {category.title}
              </h3>

              <Button variant="outline2" label="shop now" size="sm" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}