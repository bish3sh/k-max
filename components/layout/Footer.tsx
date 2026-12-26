"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";
import Button from "../shared/Button";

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
  { label: "Home", href: "#top" },
  { label: "Our Story", href: "/about" },
  { label: "Product", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Review", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export default function Footer({
  logoSrc = "/logo-6.png",
  logoAlt = "KMAX Skincare",
  tagline = "Organic ingredients that nourish the skin and promote its natural radiance.",
  navItems = DEFAULT_NAV_ITEMS,
  copyrightText = "© Copyright 2026 | All Rights Reserved",
  designedByLabel = "Designed & developed by",
  designedByName = "WebX Nepal",
  designedByHref = "#",
  designedByLogoSrc ="web-logo.webp",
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
    },
    { scope: footerRef }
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
            Be the first to know about our latest botanical releases, skincare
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

            <div className="mt-6">
              <Button
                type="submit"
                label="Subscribe"
                variant="outline"
                size="sm"
                className="normal-case tracking-[0.08em]"
              />
            </div>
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
            onClick={(e) => {
              e.preventDefault();
              handleBackToTop();
            }}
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
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-secondary/40 text-secondary transition-colors hover:bg-secondary hover:text-background"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.4H7.5v3.2h2.7V21h3.3z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-secondary/40 text-secondary transition-colors hover:bg-secondary hover:text-background"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
              </svg>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-secondary/40 text-secondary transition-colors hover:bg-secondary hover:text-background"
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

            <ul className="mt-7 grid grid-cols-2 gap-x-8 gap-y-5 text-xs tracking-[0.2em] text-secondary uppercase sm:grid-cols-3 lg:text-right">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-opacity hover:opacity-65"
                  >
                    {item.label}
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
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-secondary/60 transition-colors group-hover:bg-secondary group-hover:text-background">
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