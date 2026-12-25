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
  pinnedTriggerSelector?: string;
  wishlistHref?: string;
  cartHref?: string;
  wishlistCount?: number;
  cartCount?: number;
  onWishlistClick?: () => void;
  onCartClick?: () => void;
}

const DEFAULT_ITEMS: NavItem[] = [
  { label: "Shop", href: "#shop" },
  { label: "Face", href: "#face" },
  { label: "Body", href: "#body" },
  { label: "Hair", href: "#hair" },
];

export default function Navbar({
  items = DEFAULT_ITEMS,
  pinnedTriggerSelector,
  wishlistHref = "#wishlist",
  cartHref = "#cart",
  wishlistCount = 0,
  cartCount = 0,
  onWishlistClick,
  onCartClick,
}: NavbarProps) {
  const headerRef = useRef<HTMLElement | null>(null);
  const isOpaqueRef = useRef(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { contextSafe } = useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;

      gsap.set(header, {
        top: "0%",
        left: "0%",
        backgroundColor: "rgba(255, 255, 255, 0)",
        borderColor: "rgba(15, 23, 42, 0)",
        color: "#ffffff",
        boxShadow: "0 0 0 rgba(15, 23, 42, 0)",
      });

      const setOpaque = () => {
        if (isOpaqueRef.current) return;
        isOpaqueRef.current = true;
        gsap.to(header, {
          backgroundColor: "#D9CEC5",
          borderColor: "#BFAC95",
          color: "#6c5949",
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.06)",
          duration: 0.75,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const setTransparent = () => {
        if (!isOpaqueRef.current) return;
        isOpaqueRef.current = false;
        gsap.to(header, {
          backgroundColor: "rgba(255, 255, 255, 0)",
          borderColor: "rgba(15, 23, 42, 0)",
          color: "#ffffff",
          boxShadow: "0 0 0 rgba(15, 23, 42, 0)",
          duration: 0.75,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      let navTrigger: ScrollTrigger | undefined;

      const setupPinWatcher = () => {
        navTrigger?.kill();

        // Find the pinned ScrollTrigger (either matching selector or first pinned trigger on page)
        const pinnedST = ScrollTrigger.getAll().find((st) => {
          if (!st.pin) return false;
          if (!pinnedTriggerSelector) return true;
          const targetEl = document.querySelector(pinnedTriggerSelector);
          return st.trigger === targetEl || st.pin === targetEl;
        });

        if (pinnedST) {
          navTrigger = ScrollTrigger.create({
            start: () => pinnedST.start,
            end: () => pinnedST.end,
            onEnter: setTransparent,
            onEnterBack: setTransparent,
            onLeave: setOpaque,
            onUpdate: (self) => {
              if (self.scroll() > pinnedST.end) {
                setOpaque();
              } else {
                setTransparent();
              }
            },
          });
        } else {
          // Fallback if no pinned ScrollTrigger exists on the page
          navTrigger = ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: (self) => {
              if (self.scroll() > 24) {
                setOpaque();
              } else {
                setTransparent();
              }
            },
          });
        }
      };

      // Run after child ScrollTriggers initialize, and re-sync on ScrollTrigger refresh
      const initTimer = window.setTimeout(setupPinWatcher, 0);
      ScrollTrigger.addEventListener("refresh", setupPinWatcher);

      return () => {
        window.clearTimeout(initTimer);
        ScrollTrigger.removeEventListener("refresh", setupPinWatcher);
        navTrigger?.kill();
      };
    },
    { scope: headerRef, dependencies: [pinnedTriggerSelector] }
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
      const navHeight = headerRef.current?.offsetHeight ?? 0;

      gsap.to(window, {
        scrollTo: { y: target, offsetY: navHeight + 24, autoKill: true },
        duration: 1.1,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    }
  );

  return (
    <header
      ref={headerRef}
      className="fixed top-[0%] left-[0%] z-50 w-full border-b"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-full items-center justify-between px-6 py-4 md:px-19"
      >
        <a
          href="#top"
          aria-label="Serein Skin home"
          className="font-serif text-[25px] tracking-[0.12em]"
          onClick={(e) => handleNavClick(e, "#top")}
        >
          <img
            src="/logo-7.png"
            alt="KMAX"
            className="h-10 w-17 object-contain"
          />
        </a>

        <ul className="hidden items-center gap-7 font-serif text-md tracking-[0.15rem] md:flex">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="hover:opacity-75"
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
              className="relative rounded-full p-2 hover:opacity-75"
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
              className="relative rounded-full p-2 hover:opacity-75"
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
              className="relative rounded-full p-2 hover:opacity-75"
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
              className="relative rounded-full p-2 hover:opacity-75"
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
            className="rounded-full border border-current/25 px-3.5 py-1.5 text-sm font-medium md:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 text-[#302a25] shadow-lg md:hidden">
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