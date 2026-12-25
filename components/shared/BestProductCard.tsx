"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export interface BestProductCardProps {
  name: string;
  price: string;
  imageSrc: string;
  imageAlt?: string;
  tag?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function BestProductCard({
  name,
  price,
  imageSrc,
  imageAlt,
  tag,
  href,
  onClick,
  className = "",
}: BestProductCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const { contextSafe } = useGSAP({ scope: cardRef });

  const handleMouseEnter = contextSafe(() => {
    if (!imageRef.current) return;
    gsap.to(imageRef.current, {
      scale: 1.04,
      duration: 0.6,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  const handleMouseLeave = contextSafe(() => {
    if (!imageRef.current) return;
    gsap.to(imageRef.current, {
      scale: 1,
      duration: 0.6,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  const cardBody = (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={!href ? onClick : undefined}
      className={`group relative aspect-[3/4] w-full overflow-hidden bg-[#f8f5f2] text-[#302a25] ${
        href || onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* {tag && (
        <span className="absolute top-[5%] left-[5%] z-10 bg-main px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-secondary uppercase">
          {tag}
        </span>
      )} */}

      {!imgError && imageSrc ? (
        <img
          ref={imageRef}
          src={imageSrc}
          alt={imageAlt || name}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#f3ede7] text-xs tracking-widest text-[#8C7764] uppercase">
          No Image
        </div>
      )}

      <div className="absolute bottom-[0%] left-[0%] z-10 flex w-full flex-col items-center bg-gradient-to-t from-color2/95 via-color2/85 to-transparent px-5 pt-10 pb-6 text-center">
        <h3 className="text-sm font-medium tracking-wide text-foreground">
          {name}
        </h3>
        {/* <p className="mt-1 text-sm text-secondary">{price}</p> */}
      </div>
    </div>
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