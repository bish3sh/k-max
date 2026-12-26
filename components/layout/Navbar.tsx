"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Heart, Menu, ShoppingCart, X } from "lucide-react";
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
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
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

  // Smooth GSAP height & staggered link reveal for mobile menu
  useEffect(() => {
    const menu = mobileMenuRef.current;
    if (!menu) return;

    const links = menu.querySelectorAll(".mobile-nav-item");
    gsap.killTweensOf([menu, links]);

    if (mobileOpen) {
      gsap.set(menu, { display: "block" });
      gsap.fromTo(
        menu,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.45,
          ease: "power3.out",
        }
      );
      gsap.fromTo(
        links,
        { y: -10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.06,
          delay: 0.1,
          ease: "power2.out",
        }
      );
    } else {
      gsap.to(links, {
        y: -8,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
      });
      gsap.to(menu, {
        height: 0,
        opacity: 0,
        duration: 0.35,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(menu, { display: "none" });
        },
      });
    }
  }, [mobileOpen]);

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

        <div className="flex items-center gap-2 sm:gap-3">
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
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full p-2 transition-opacity hover:opacity-75 md:hidden"
          >
            <Menu
              strokeWidth={1.75}
              className={`h-5 w-5 transition-all duration-300 ${
                mobileOpen ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              strokeWidth={1.75}
              className={`absolute h-5 w-5 transition-all duration-300 ${
                mobileOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0"
              }`}
            />
          </button>
        </div>
      </nav>

      <div
        ref={mobileMenuRef}
        style={{ display: "none", height: 0, opacity: 0 }}
        className="overflow-hidden border-t border-secondary/15 bg-background text-secondary shadow-lg md:hidden"
      >
        <ul className="flex flex-col gap-1 px-6 py-5 font-serif text-base tracking-[0.15em]">
          {items.map((item) => (
            <li key={item.href} className="mobile-nav-item">
              <Link
                href={item.href}
                className="block py-2 transition-opacity hover:opacity-70"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}