"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useGSAP(
    () => {
      gsap.from(".footer-item", {
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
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

  return (
    <footer
      ref={footerRef}
      className="relative z-10 w-full bg-secondary px-6 pt-16 pb-10 text-background sm:px-19 sm:pt-20"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="footer-item lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em]">
            Unlock 10% off
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-background/85">
            Get 10% off your first order, plus access to exclusive releases,
            updates, and routines.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 flex max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address here..."
              aria-label="Email address"
              className="w-full border border-background/40 bg-background px-4 py-3 text-sm text-[#302a25] placeholder:text-[#75685b] focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 border border-l-0 border-background/40 bg-color1 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-background transition-colors hover:bg-color2  cursor-pointer"
            >
              Sign up
            </button>
          </form>
          {submitted && (
            <p className="mt-2 text-xs text-background/90">
              You are on the list.
            </p>
          )}

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em]">
              Join the community
            </p>
            <div className="mt-3 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/20 text-background transition-colors hover:bg-background hover:text-secondary"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-none stroke-current"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/20 text-background transition-colors hover:bg-background hover:text-secondary"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.4H7.5v3.2h2.7V21h3.3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:justify-items-end">
          <div className="footer-item">
            <p className="text-xs font-semibold uppercase tracking-[0.14em]">
              Shop KMAX
            </p>
            <ul className="mt-4 space-y-3 text-sm text-background/85">
              <li><a href="/shop" className="hover:underline">Best Sellers</a></li>
              <li><a href="/shop?category=cleansers" className="hover:underline">Face Products</a></li>
              <li><a href="/shop?category=serums" className="hover:underline">Body Creams</a></li>
              <li><a href="/shop?category=moisturizers" className="hover:underline">Moisturizers</a></li>
              <li><a href="/shop?category=body" className="hover:underline">Body Care</a></li>
              <li><a href="/shop?category=sets" className="hover:underline">Sets</a></li>
            </ul>
          </div>

          <div className="footer-item">
            <p className="text-xs font-semibold uppercase tracking-[0.14em]">
              Learn
            </p>
            <ul className="mt-4 space-y-3 text-sm text-background/85">
              <li><a href="/about" className="hover:underline">Our Story</a></li>
              <li><a href="/#quote" className="hover:underline">Philosophy</a></li>
              <li><a href="/ingredients" className="hover:underline">About Us</a></li>
              {/* <li><a href="/rewards" className="hover:underline">Rewards</a></li>
              <li><a href="/routine-finder" className="hover:underline">Routine Quiz</a></li>
              <li><a href="/journal" className="hover:underline">Journal</a></li> */}
            </ul>
          </div>

          <div className="footer-item">
            <p className="text-xs font-semibold uppercase tracking-[0.14em]">
              Need Help?
            </p>
            <ul className="mt-4 space-y-3 text-sm text-background/85">
              <li><a href="/contact" className="hover:underline">Contact Us</a></li>
              <li><a href="/track-order" className="hover:underline">Track Order</a></li>
              <li><a href="/faq" className="hover:underline">FAQ</a></li>
              <li><a href="/shipping" className="hover:underline">Shipping &amp; Returns</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-item mx-auto mt-14 w-full max-w-[1440px] border-t border-background/30 pt-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-xl tracking-[-0.02em]">KMAX</p>
            <p className="mt-1 text-xs text-background/75">
              Copyright © 2026, KMAX
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs uppercase tracking-[0.14em] text-background/85">
            <a href="/terms" className="hover:underline">Terms &amp; Conditions</a>
            <span aria-hidden="true">•</span>
            <a href="/privacy" className="hover:underline">Privacy Policy</a>
          </div>

          {/* <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em]">
            {["AMEX", "Apple Pay", "Shop Pay", "Mastercard", "Visa"].map((badge) => (
              <span
                key={badge}
                className="rounded-sm bg-background px-2.5 py-1 text-[#302a25]"
              >
                {badge}
              </span>
            ))}
          </div> */}
        </div>
      </div>
    </footer>
  );
}
