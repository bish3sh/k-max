"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "../shared/Button";
// import ScrollDown from "../shared/ScrollDown"; // Uncomment and adjust path if you have this component

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showScrollDown, setShowScrollDown] = useState(true);

  // Entrance animations for hero copy and video wrapper
  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-copy > *", { opacity: 0, duration: 0.8, stagger: 0.12 })
        .from(".hero-video", { opacity: 0, scale: 1.04, duration: 1.1 }, "-=0.45");
    },
    { scope: sectionRef }
  );

  // ScrollTrigger video scrubbing sequence
  useGSAP(
    () => {
      const video = videoRef.current;
      if (!video) return;

      let tl: gsap.core.Timeline | undefined;

      const buildScrollTrigger = () => {
        if (!Number.isFinite(video.duration) || video.duration <= 0) return;

        // Kill any previous timeline/trigger created for this video just in case
        tl?.kill();

        tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=150%",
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
      className="relative h-svh min-h-screen w-full overflow-hidden bg-background"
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
          className="pointer-events-none absolute top-[0%] right-[0%] h-full w-full bg-gradient-to-r from-[#110000]/50 to-transparent"
        />
      </div>

      {/* Matches Navbar's w-[90%] mx-auto and px-6 left edge */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-full flex-col justify-center px-19 pt-28 pb-24">
        <div className="hero-copy flex max-w-xl flex-col items-start text-left">
          <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-main/70">
            Thoughtful skincare, made simple
          </p>
          <h1 className="font-serif text-[clamp(3.4rem,6vw,6rem)] leading-[0.98] tracking-[-0.045em] text-main">
            A softer way
            <br />
            to care for skin
          </h1>
          {/* <p className="mt-7 max-w-sm text-sm leading-7 text-main/80">
            Considered formulas, gentle rituals, and ingredients your skin can feel good about.
          </p> */}
          {/* <a
            href="#featured"
            className="mt-9 w-fit bg-[#8C7764] px-7 py-4 text-[10px] uppercase tracking-[0.17em] text-white hover:bg-[#6f5e50]"
          >
            Find your daily ritual
          </a> */}
          <Button variant="solid" size="md" label="Explore Now" className="mt-9"></Button>
          {/* <div className="mt-14 flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-[#75685b]">
            <span className="h-px w-10 bg-[#8C7764]/60" />
            Skin first, always
          </div> */}
        </div>
      </div>

      {/* {showScrollDown && <ScrollDown />} */}

      {/* <div className="hero-image absolute bottom-7 left-[5%] z-10 max-w-[220px] bg-[#D9CEC5]/90 px-5 py-4 sm:bottom-10">
        <p className="font-serif text-lg text-[#302a25]">A ritual to return to</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#8C7764]">
          Nourish · restore · repeat
        </p>
      </div> */}
    </section>
  );
}