"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useRef } from "react";
import CoreValue from "@/components/CoreValue";
import Audience from "@/components/Audience";
import Schedule from "@/components/Schedule";
import Prizes from "@/components/Prizes";
import Mentors from "@/components/Mentors";
import Footer from "@/components/Footer";
import MagneticButton from "@/components/MagneticButton";
import StaggeredText from "@/components/StaggeredText";
import ImpactNumbers from "@/components/ImpactNumbers";

export default function Home() {
  const containerRef = useRef(null);

  // Advanced Scroll Tracking for the Hero Mask Reveal
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Calculate mask size based on scroll
  // Start as a small circle at the center, expand to cover the whole screen
  const maskSize = useTransform(scrollYProgress, [0, 0.8], ["0%", "150%"]);
  // Fade out the initial text as we scroll down and the mask expands
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -50]);

  return (
    <main className="flex min-h-screen w-full flex-col bg-black selection:bg-[#0055FF]/30">
      {/* Navigation Bar - Ultra Minimal Frosted Glass */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/40 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="font-montserrat text-2xl font-black tracking-[-0.05em] text-white">
            HYPHENTHON<span className="text-[#0055FF]">.</span>
          </div>
          <div className="hidden items-center gap-10 md:flex">
            <a href="#about" className="text-sm font-semibold tracking-wide text-[#A0A0A0] transition-colors hover:text-white">프로그램</a>
            <a href="#schedule" className="text-sm font-semibold tracking-wide text-[#A0A0A0] transition-colors hover:text-white">일정</a>
            <a href="#rewards" className="text-sm font-semibold tracking-wide text-[#A0A0A0] transition-colors hover:text-white">시상</a>
            <button className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-black transition-transform hover:scale-105">
              사전 신청
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - The Revealing Vision */}
      {/* 200vh height to create a smooth scrolling runway for the mask expansion */}
      <section ref={containerRef} className="relative h-[200vh] w-full bg-black">
        {/* Sticky container holds the visual in place while the user scrolls down 200vh */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">

          {/* Layer 1: The Initial State (Pure Black, Massive Text) */}
          <motion.div
            style={{ opacity: textOpacity, y: textY }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-6 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 glass-premium px-5 py-2 text-sm font-semibold tracking-wide text-[#A0A0A0]"
            >
              <div className="h-2 w-2 rounded-full bg-[#0055FF] animate-pulse" />
              2026.00.00 개최 예정
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-montserrat text-[12vw] sm:text-[10vw] font-black leading-[0.8] tracking-[-0.07em] text-white"
            >
              HYPHENTHON
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/30">2026</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-12 text-xl font-medium tracking-tight text-[#A0A0A0]"
            >
              성공하는 스타트업의 <span className="text-white">CTO 되기</span>
            </motion.p>
          </motion.div>

          {/* Layer 2: The Expanding Mask Reveal */}
          {/* As the user scrolls, maskSize goes from 0% to 150%, revealing the background beneath */}
          <motion.div
            className="absolute inset-0 z-20 flex items-center justify-center"
            style={{
              clipPath: useTransform(
                maskSize,
                (val) => `circle(${val} at 50% 50%)`
              ),
              WebkitClipPath: useTransform(
                maskSize,
                (val) => `circle(${val} at 50% 50%)`
              )
            }}
          >
            {/* The revealed content: Electric Blue gradient background with the core message */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#002266] via-[#000000] to-[#0055FF]/40">
              {/* Dynamic noise overlay for texture using inline SVG to prevent 404 */}
              <div
                className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'repeat'
                }}
              ></div>

              <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                <StaggeredText
                  text={`극단적 몰입이\n만들어내는\n가장 빠른 MVP.`}
                  className="text-5xl font-bold leading-tight tracking-[-0.05em] text-white sm:text-7xl md:text-8xl"
                />

                <div className="mt-16 flex flex-col gap-4 sm:flex-row pointer-events-auto">
                  <MagneticButton intensity={0.2} className="group relative flex h-16 items-center justify-center gap-3 overflow-hidden rounded-full bg-[#0055FF] px-10 text-lg font-bold tracking-tight text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(0,85,255,0.4)]">
                    <span className="relative z-10 flex items-center gap-3">
                      사전 신청하기 (미정)
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </MagneticButton>
                  <MagneticButton intensity={0.15} className="relative flex h-16 items-center justify-center overflow-hidden rounded-full glass-premium px-10 text-lg font-bold tracking-tight text-white transition-all hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    <span className="relative z-10">제안서 다운로드</span>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            style={{ opacity: textOpacity }}
            className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#A0A0A0]">Scroll Down</span>
            <div className="h-12 w-[1px] bg-gradient-to-b from-[#A0A0A0] to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Modular Sections */}
      <CoreValue />
      <ImpactNumbers />
      <Audience />
      <Schedule />
      <Prizes />
      <Mentors />

      {/* Footer */}
      <Footer />
    </main>
  );
}
