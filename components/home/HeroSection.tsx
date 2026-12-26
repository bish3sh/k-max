"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "../shared/Button";
// import ScrollDown from "../shared/ScrollDown";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showScrollDown, setShowScrollDown] = useState(true);

  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-copy > *", { opacity: 0, duration: 0.8, stagger: 0.12 })
        .from(".hero-video", { opacity: 0, scale: 1.04, duration: 1.1 }, "-=0.45");
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      const video = videoRef.current;
      if (!video) return;

      let tl: gsap.core.Timeline | undefined;

      const buildScrollTrigger = () => {
        if (!Number.isFinite(video.duration) || video.duration <= 0) return;

        tl?.kill();

        tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => (window.innerWidth < 768 ? "+=100%" : "+=150%"),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            refreshPriority: 10,
            onLeave: () => setShowScrollDown(false),
            onEnterBack: () => setShowScrollDown(true),
          },
        });

        tl.to(video, {
          currentTime: video.duration,
          ease: "none",
        });

        ScrollTrigger.refresh();
      };

      if (video.readyState >= 1 && Number.isFinite(video.duration)) {
        buildScrollTrigger();
      } else {
        video.addEventListener("loadedmetadata", buildScrollTrigger, { once: true });
        video.addEventListener("canplay", buildScrollTrigger, { once: true });
        if (video.readyState === 0) {
          video.load();
        }
      }

      return () => {
        video.removeEventListener("loadedmetadata", buildScrollTrigger);
        video.removeEventListener("canplay", buildScrollTrigger);
        tl?.kill();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="relative h-svh min-h-[560px] w-full overflow-hidden bg-background"
    >
      <div className="hero-video absolute top-[0%] left-[0%] h-full w-full">
        <video
          ref={videoRef}
          src="/videos/apply-2.webm"
          muted
          playsInline
          preload="auto"
          className="pointer-events-none h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[0%] right-[0%] h-full w-full bg-gradient-to-r from-[#110000]/65 via-[#110000]/30 to-transparent sm:from-[#110000]/50 sm:via-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-full flex-col justify-center px-6 pt-24 pb-16 sm:px-10 sm:pt-28 sm:pb-24 lg:px-19">
        <div className="hero-copy flex max-w-xl flex-col items-start text-left">
          <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-main/70 sm:mb-6">
            Thoughtful skincare, made simple
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,7.5vw,6rem)] leading-[1.02] tracking-[-0.045em] text-main sm:leading-[0.98]">
            A softer way
            <br />
            to care for skin
          </h1>
          <Button
            variant="solid"
            size="md"
            label="Explore Now"
            className="mt-7 sm:mt-9"
          />
        </div>
      </div>

      {/* {showScrollDown && <ScrollDown />} */}
    </section>
  );
}