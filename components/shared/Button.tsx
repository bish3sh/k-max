"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type ButtonVariant = "solid" | "reverse" | "outline" | "outline2" | "subtle" | "glass";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  label: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  icon?: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
}

const variants: Record<
  ButtonVariant,
  { base: string; fill: string; hoverText: string; restingText: string }
> = {
  solid: {
    base: "bg-secondary text-background border border-secondary",
    fill: "bg-background",
    hoverText: "#8C7764",
    restingText: "#FFFFFF",
  },
  reverse: {
    base: "bg-background text-primary border border-primary",
    fill: "bg-color3",
    hoverText: "#000000",
    restingText: "#000000",
  },
  outline: {
    base: "bg-transparent text-secondary border-2 border-secondary",
    fill: "bg-secondary",
    hoverText: "#FFFFFF",
    restingText: "#8C7764",
  },
  outline2: {
    base: "bg-transparent text-main border-2 border-main",
    fill: "bg-main",
    hoverText: "#8C7764",
    restingText: "currentColor",
  },
  subtle: {
    base: "bg-color3 text-foreground border border-foreground/15",
    fill: "bg-secondary",
    hoverText: "#FFFFFF",
    restingText: "#302a25",
  },
  glass: {
    base: "bg-white/10 backdrop-blur-md text-white border border-white/25",
    fill: "bg-white/25",
    hoverText: "#FFFFFF",
    restingText: "#FFFFFF",
  },
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-sm gap-1.5",
  md: "px-8 py-2 text-base gap-2",
  lg: "px-10 py-3.5 text-lg gap-2.5",
};

const Button: React.FC<ButtonProps> = ({
  label,
  variant = "solid",
  size = "md",
  href,
  icon,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const contentRef = useRef<HTMLSpanElement | null>(null);

  const styleConfig = variants[variant];

  const { contextSafe } = useGSAP(
    () => {
      if (fillRef.current) {
        gsap.set(fillRef.current, { left: "-100%" });
      }
    },
    { scope: containerRef }
  );

  const handleMouseEnter = contextSafe(() => {
    if (disabled) return;

    if (fillRef.current) {
      gsap.to(fillRef.current, {
        left: "0%",
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (contentRef.current) {
      gsap.to(contentRef.current, {
        color: styleConfig.hoverText,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  const handleMouseLeave = contextSafe(() => {
    if (fillRef.current) {
      gsap.to(fillRef.current, {
        left: "-100%",
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (contentRef.current) {
      gsap.to(contentRef.current, {
        color: styleConfig.restingText,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  const classes = `relative overflow-hidden inline-flex items-center justify-center uppercase tracking-[0.18em] font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizes[size]} ${styleConfig.base} ${className}`;

  const inner = (
    <>
      <span
        ref={fillRef}
        aria-hidden="true"
        className={`pointer-events-none absolute top-[0%] left-[-100%] h-full w-full ${styleConfig.fill}`}
      />
      <span
        ref={contentRef}
        className="relative z-10 inline-flex items-center justify-center gap-2"
      >
        <span>{label}</span>
        {icon && <span>{icon}</span>}
      </span>
    </>
  );

  if (href) {
    return (
      <div ref={containerRef} className="inline-block">
        <a
          href={href}
          onClick={onClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={classes}
        >
          {inner}
        </a>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="inline-block">
      <button
        type={type}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        disabled={disabled}
        className={classes}
      >
        {inner}
      </button>
    </div>
  );
};

export default Button;