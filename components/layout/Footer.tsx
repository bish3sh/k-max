"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

interface FooterNavItem {
  label: string;
  href: string;
}

interface FooterProps {
  logoSrc?: string;
  logoAlt?: string;
  tagline?: string;
  navItems?: FooterNavItem[];
  copyrightText?: string;
  designedByLabel?: string;
  designedByName?: string;
  designedByHref?: string;
  designedByLogoSrc?: string;
}

const DEFAULT_NAV_ITEMS: FooterNavItem[] = [
  { label: "Shop", href: "#shop" },
  { label: "Face", href: "#face" },
  { label: "Body", href: "#body" },
  { label: "Hair", href: "#hair" },
];

export default function Footer({
  logoSrc = "/logo-6.png",
  logoAlt = "KMAX Skincare",
  tagline = "Ingredients that nourish the skin and promote its natural radiance.",
  navItems = DEFAULT_NAV_ITEMS,
  copyrightText = "© Copyright 2026 | All Rights Reserved",
  designedByLabel = "Designed & developed by",
  designedByName = "WebX Nepal",
  designedByHref = "#",
  designedByLogoSrc = "web-logo.webp",
}: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { contextSafe } = useGSAP(
    () => {
      gsap.from(".footer-item", {
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".footer-nav-link", {
        y: 12,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-nav-list",
          start: "top 92%",
          once: true,
        },
      });
    },
    { scope: footerRef }
  );

  const handleNavEnter = contextSafe((anchor: HTMLAnchorElement) => {
    const label = anchor.querySelector<HTMLElement>(".footer-link-text");
    const line = anchor.querySelector<HTMLElement>(".footer-link-line");

    if (label) {
      gsap.to(label, {
        x: 3,
        opacity: 0.75,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (line) {
      gsap.to(line, {
        scaleX: 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  });

  const handleNavLeave = contextSafe((anchor: HTMLAnchorElement) => {
    const label = anchor.querySelector<HTMLElement>(".footer-link-text");
    const line = anchor.querySelector<HTMLElement>(".footer-link-line");

    if (label) {
      gsap.to(label, {
        x: 0,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (line) {
      gsap.to(line, {
        scaleX: 0,
        duration: 0.3,
        ease: "power2.inOut",
        overwrite: "auto",
      });
    }
  });

  const handleNavClick = contextSafe(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;

      if (href === "#top") {
        e.preventDefault();
        gsap.to(window, {
          scrollTo: { y: 0, autoKill: true },
          duration: 1.1,
          ease: "power3.inOut",
          overwrite: "auto",
        });
        return;
      }

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      e.preventDefault();
      gsap.to(window, {
        scrollTo: { y: target, offsetY: 96, autoKill: true },
        duration: 1.1,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    }
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  const handleBackToTop = contextSafe(() => {
    gsap.to(window, {
      scrollTo: { y: 0, autoKill: true },
      duration: 1.1,
      ease: "power3.inOut",
      overwrite: "auto",
    });
  });

  return (
    <footer
      ref={footerRef}
      className="relative z-10 w-full border-t border-secondary/15 bg-color3 px-6 pt-16 pb-8 text-secondary sm:px-10 sm:pt-20 lg:px-19"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Stay Up To Date */}
        <div className="footer-item lg:col-span-4">
          <h3 className="font-serif text-xl tracking-[0.06em] text-secondary uppercase sm:text-2xl">
            Stay up to date
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-secondary/80">
            Be the first to know about our latest releases, skincare
            rituals, and exclusive offers.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 max-w-sm">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="EMAIL"
              aria-label="Email address"
              required
              className="w-full border-b border-secondary/45 bg-transparent pb-2.5 text-xs tracking-[0.18em] text-secondary placeholder:text-secondary/55 focus:border-secondary focus:outline-none"
            />

            {/* <div className="mt-6">
              <Button
                type="submit"
                label="Subscribe"
                variant="outline"
                size="sm"
                className="normal-case tracking-[0.08em]"
              />
            </div> */}
          </form>

          {submitted && (
            <p className="mt-3 text-xs tracking-wide text-secondary">
              Thank you for subscribing.
            </p>
          )}
        </div>

        {/* Center Column: Brand Logo, Tagline & Social Icons */}
        <div className="footer-item flex flex-col items-center text-center lg:col-span-4">
          <Link
            href="#top"
            onClick={(e) => handleNavClick(e, "#top")}
            aria-label={logoAlt}
            className="inline-flex items-center justify-center"
          >
            <img
              src={logoSrc}
              alt={logoAlt}
              className="h-24 w-auto object-contain sm:h-28"
            />
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-relaxed text-secondary/85">
            {tagline}
          </p>

          <div className="mt-6 flex items-center justify-center gap-3.5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-secondary/40 text-secondary transition-colors duration-300 hover:bg-secondary hover:text-background"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.4H7.5v3.2h2.7V21h3.3z" />
              </svg>
            </a>

            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-secondary/40 text-secondary transition-colors duration-300 hover:bg-secondary hover:text-background"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-secondary/40 text-secondary transition-colors duration-300 hover:bg-secondary hover:text-background"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-none stroke-current"
                strokeWidth="1.9"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  className="fill-current stroke-none"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Column: Navigate Links & Smooth Back-to-Top */}
        <div className="footer-item flex flex-col lg:col-span-4 lg:items-end">
          <div className="w-full">
            <h3 className="border-b border-secondary/20 pb-3 font-serif text-xl tracking-[0.06em] text-secondary uppercase sm:text-2xl lg:text-right">
              Navigate
            </h3>

            <ul className="footer-nav-list mt-7 grid grid-cols-2 gap-x-8 gap-y-5 text-xs tracking-[0.2em] text-secondary uppercase sm:grid-cols-4 lg:text-right">
              {navItems.map((item) => (
                <li key={item.label} className="footer-nav-link">
                  <Link
                    href={item.href}
                    onMouseEnter={(e) => handleNavEnter(e.currentTarget)}
                    onMouseLeave={(e) => handleNavLeave(e.currentTarget)}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="inline-flex flex-col items-start lg:items-end"
                  >
                    <span className="footer-link-text inline-block pb-1">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{ transform: "scaleX(0)" }}
                      className="footer-link-line block h-px w-full origin-left bg-[#8C7764] lg:origin-right"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="group mt-10 inline-flex cursor-pointer items-center gap-3 self-start text-xs tracking-[0.2em] text-secondary uppercase lg:self-end"
          >
            <span>Top</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-secondary/60 transition-colors duration-300 group-hover:bg-secondary group-hover:text-background">
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Designed By with Logo Space */}
      <div className="footer-item mx-auto mt-14 w-full max-w-[1440px] pt-6">
        <div className="flex flex-col items-center justify-center gap-2 text-center text-xs text-secondary/80 sm:flex-row sm:gap-4">
          <span>{copyrightText}</span>

          <span aria-hidden="true" className="hidden text-secondary/40 sm:inline">
            |
          </span>

          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <span>{designedByLabel}</span>
            <a
              href={designedByHref}
              target={designedByHref.startsWith("http") ? "_blank" : undefined}
              rel={designedByHref.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 font-medium text-secondary underline underline-offset-4 transition-opacity hover:opacity-75"
            >
              {designedByLogoSrc ? (
                <img
                  src={designedByLogoSrc}
                  alt={designedByName}
                  className="h-5 w-auto object-contain"
                />
              ) : (
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm border border-dashed border-secondary/45 text-[9px] tracking-normal uppercase">
                  Logo
                </span>
              )}
              {/* <span>{designedByName}</span> */}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}