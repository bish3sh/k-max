"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  items?: NavItem[];
  wishlistHref?: string;
  cartHref?: string;
  wishlistCount?: number;
  cartCount?: number;
  onWishlistClick?: () => void;
  onCartClick?: () => void;
}

const DEFAULT_ITEMS: NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({
  items = DEFAULT_ITEMS,
  wishlistHref = "#wishlist",
  cartHref = "#cart",
  wishlistCount = 0,
  cartCount = 0,
  onWishlistClick,
  onCartClick,
}: NavbarProps) {
  const headerRef = useRef<HTMLElement | null>(null);
  const isHiddenRef = useRef(false);
  const isScrolledRef = useRef(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useGSAP(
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

      // const showNavbar = () => {
      //   if (!isHiddenRef.current) return;
      //   isHiddenRef.current = false;
      //   gsap.to(header, {
      //     top: "0%",
      //     duration: 0.75,
      //     ease: "power3.out",
      //     overwrite: "auto",
      //   });
      // };

      // const hideNavbar = () => {
      //   if (isHiddenRef.current) return;
      //   isHiddenRef.current = true;
      //   setMobileOpen(false);
      //   gsap.to(header, {
      //     top: "-15%",
      //     duration: 0.75,
      //     ease: "power3.inOut",
      //     overwrite: "auto",
      //   });
      // };

      const setOpaqueWhite = () => {
        if (isScrolledRef.current) return;
        isScrolledRef.current = true;
        gsap.to(header, {
          backgroundColor: "#8C7764",
          borderColor: "rgba(15, 23, 42, 0.1)",
          // color: "#302a25",
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.06)",
          duration: 0.75,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const setTransparent = () => {
        if (!isScrolledRef.current) return;
        isScrolledRef.current = false;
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

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const scrollY = self.scroll();

          if (scrollY > 24) {
            setOpaqueWhite();
          } else {
            setTransparent();
          }

          // if (scrollY <= 80 || self.direction === -1) {
          //   showNavbar();
          // } else if (self.direction === 1 && scrollY > 80) {
          //   hideNavbar();
          // }
        },
      });
    },
    { scope: headerRef }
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
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/logo-5.png"
            alt="Serein Skin"
            className="h-10 w-17 object-contain"
          />
        </a>

        <ul className="hidden items-center gap-7 text-sm font-medium md:flex">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:opacity-75">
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
                  onClick={() => setMobileOpen(false)}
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