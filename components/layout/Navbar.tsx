"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  items?: NavItem[];
  heroSelector?: string;
  wishlistHref?: string;
  cartHref?: string;
  wishlistCount?: number;
  cartCount?: number;
  onWishlistClick?: () => void;
  onCartClick?: () => void;
}

const DEFAULT_ITEMS: NavItem[] = [
  { label: "Shop", href: "#bestSeller" },
  { label: "Face", href: "#face" },
  { label: "Body", href: "#body" },
  { label: "hair", href: "#hair" },
  // { label: "about", href: "#about" },
];

export default function Navbar({
  items = DEFAULT_ITEMS,
  heroSelector = "#hero-section",
  wishlistHref = "#wishlist",
  cartHref = "#cart",
  wishlistCount = 0,
  cartCount = 0,
  onWishlistClick,
  onCartClick,
}: NavbarProps) {
  const navRef = useRef<HTMLDivElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { contextSafe } = useGSAP(
    () => {
      const bar = navRef.current;
      if (!bar) return;

      const heroEl = document.querySelector<HTMLElement>(heroSelector);
      const navTargets = bar.querySelectorAll<HTMLElement>(".nav-adaptive");

      gsap.set(bar, {
        backgroundColor: "rgba(255, 255, 255, 0.14)",
        backdropFilter: "blur(14px)",
        borderColor: "rgba(255, 255, 255, 0.28)",
        boxShadow: "0 8px 32px rgba(15, 23, 42, 0.08)",
      });

      gsap.set(navTargets, {
        color: "#ffffff",
      });

      const setOpaqueWhite = () => {
        gsap.to(bar, {
          backgroundColor: "rgba(255, 255, 255, 1)",
          backdropFilter: "blur(0px)",
          borderColor: "rgba(15, 23, 42, 0.1)",
          boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });

        gsap.to(navTargets, {
          color: "#0f172a",
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const setGlassmorphic = () => {
        gsap.to(bar, {
          backgroundColor: "rgba(255, 255, 255, 0.14)",
          backdropFilter: "blur(14px)",
          borderColor: "rgba(255, 255, 255, 0.28)",
          boxShadow: "0 8px 32px rgba(15, 23, 42, 0.08)",
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });

        gsap.to(navTargets, {
          color: "#ffffff",
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          onLeave: setOpaqueWhite,
          onEnterBack: setGlassmorphic,
        });
      } else {
        ScrollTrigger.create({
          start: () => window.innerHeight * 0.85,
          onEnter: setOpaqueWhite,
          onLeaveBack: setGlassmorphic,
        });
      }
    },
    { scope: navRef, dependencies: [heroSelector] }
  );

  const handleNavClick = contextSafe(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      setMobileOpen(false);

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
      const navHeight = navRef.current?.offsetHeight ?? 0;

      gsap.to(window, {
        scrollTo: { y: target, offsetY: navHeight + 24, autoKill: true },
        duration: 1.1,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    }
  );

  return (
    <header className="pointer-events-none fixed top-[2%] left-[5%] z-50 w-[90%]">
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className="pointer-events-auto mx-auto flex max-w-full items-center justify-between rounded-2xl border px-7 py-3"
      >
        <a
          href="#top"
          aria-label="Serein Skin home"
          onClick={(e) => handleNavClick(e, "#top")}
        >
          <img
            src="/logo-1.png"
            alt="Serein Skin"
            className="h-10 w-17 object-contain"
          />
        </a>

        <ul className="hidden items-center gap-12 text-sm font-medium tracking-[0.15em] uppercase md:flex">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="nav-adaptive hover:opacity-75"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {onWishlistClick ? (
            <button
              type="button"
              aria-label="Wishlist"
              onClick={onWishlistClick}
              className="nav-adaptive relative rounded-full p-2 hover:opacity-75"
            >
              <Heart className="h-5 w-5" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute top-[4%] right-[4%] flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8C7764] px-1 text-[10px] font-semibold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>
          ) : (
            <Link
              href={wishlistHref}
              onClick={(e) => handleNavClick(e, wishlistHref)}
              aria-label="Wishlist"
              className="nav-adaptive relative rounded-full p-2 hover:opacity-75"
            >
              <Heart className="h-5 w-5" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute top-[4%] right-[4%] flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8C7764] px-1 text-[10px] font-semibold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
          )}

          {onCartClick ? (
            <button
              type="button"
              aria-label="Shopping cart"
              onClick={onCartClick}
              className="nav-adaptive relative rounded-full p-2 hover:opacity-75"
            >
              <ShoppingCart className="h-5 w-5" strokeWidth={1.75} />
              {cartCount > 0 && (
                <span className="absolute top-[4%] right-[4%] flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8C7764] px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          ) : (
            <Link
              href={cartHref}
              onClick={(e) => handleNavClick(e, cartHref)}
              aria-label="Shopping cart"
              className="nav-adaptive relative rounded-full p-2 hover:opacity-75"
            >
              <ShoppingCart className="h-5 w-5" strokeWidth={1.75} />
              {cartCount > 0 && (
                <span className="absolute top-[4%] right-[4%] flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8C7764] px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="nav-adaptive rounded-full border border-current/25 px-3.5 py-1.5 text-sm font-medium md:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-3xl border border-slate-200 bg-white p-5 text-slate-900 shadow-xl md:hidden">
          <ul className="flex flex-col gap-3 text-sm font-medium">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-1 hover:opacity-75"
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}