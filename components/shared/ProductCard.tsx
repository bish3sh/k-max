"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export interface ProductCardProps {
  name: string;
  kind?: string;
  price: string;
  imageSrc: string;
  imageAlt?: string;
  tag?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function ProductCard({
  name,
  kind,
  price,
  imageSrc,
  imageAlt,
  tag,
  href,
  onClick,
  className = "",
}: ProductCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const { contextSafe } = useGSAP({ scope: cardRef });

  const handleMouseEnter = contextSafe(() => {
    if (!imageRef.current) return;
    gsap.to(imageRef.current, {
      scale: 1.04,
      duration: 0.65,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  const handleMouseLeave = contextSafe(() => {
    if (!imageRef.current) return;
    gsap.to(imageRef.current, {
      scale: 1,
      duration: 0.65,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  const cardBody = (
    <article
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={!href ? onClick : undefined}
      className={`group ${href || onClick ? "cursor-pointer" : ""} ${className}`}
    >
      <div className="relative aspect-[0.95] overflow-hidden bg-[#D9CEC5] border border-color1">
        {!imgError && imageSrc ? (
          <div
            ref={imageRef}
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url('${imageSrc}')` }}
            role="img"
            aria-label={imageAlt || name}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#D9CEC5] text-[10px] tracking-[0.15em] text-[#51483f] uppercase">
            No Image
          </div>
        )}

        {imageSrc && !imgError && (
          <img
            src={imageSrc}
            alt=""
            aria-hidden="true"
            onError={() => setImgError(true)}
            className="hidden"
          />
        )}

        {tag && (
          <span className="absolute top-4 left-4 bg-[#D9CEC5] px-3 py-2 text-[9px] tracking-[0.12em] text-[#51483f] uppercase">
            {tag}
          </span>
        )}
      </div>

      <div className="flex justify-between gap-3 pt-4">
        <div>
          <h3 className="font-serif text-xl text-secondary">{name}</h3>
          {kind && <p className="mt-1 text-xs text-foreground">{kind}</p>}
        </div>
        <span className="shrink-0 text-sm font-semibold text-secondary">{price}</span>
      </div>
    </article>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className="block w-full">
        {cardBody}
      </Link>
    );
  }

  return cardBody;
}