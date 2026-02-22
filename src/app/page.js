"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import CoreValue from "@/components/CoreValue";
import Audience from "@/components/Audience";
import Schedule from "@/components/Schedule";
import Prizes from "@/components/Prizes";
import Mentors from "@/components/Mentors";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-background selection:bg-primary/30">
      {/* Navigation Bar */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-background/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold tracking-tighter text-white font-montserrat">
            HYPHENTHON<span className="text-primary">.</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#about" className="text-sm font-medium text-muted transition-colors hover:text-white">소개</a>
            <a href="#schedule" className="text-sm font-medium text-muted transition-colors hover:text-white">일정</a>
            <a href="#rewards" className="text-sm font-medium text-muted transition-colors hover:text-white">시상</a>
            <button className="rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white transition-all hover:bg-white/20">
              사전 신청
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0 bg-grid opacity-[0.15]" />

        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

        <div className="z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-muted backdrop-blur-md"
          >
            <span className="mr-2 flex h-2 w-2 items-center justify-center rounded-full bg-primary/20">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            2026.00.00 ~ 00.00 개최 예정 (미정)
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="font-montserrat text-6xl font-black tracking-tighter text-white sm:text-7xl md:text-8xl lg:text-[10rem] leading-[0.9]"
          >
            HYPHENTHON<br />
            <span className="text-gradient">2026</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-8 max-w-2xl text-lg text-muted sm:text-xl md:text-2xl"
          >
            성공하는 스타트업의 <span className="font-semibold text-white">CTO 되기</span><br />
            <span className="text-sm sm:text-base opacity-80 mt-2 block">
              개인 상금 기반 24시간 MVP 제작·시장검증 프로그램
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="mt-12 flex flex-col gap-4 sm:flex-row"
          >
            <button className="group relative flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-8 font-semibold text-black transition-transform hover:scale-105 active:scale-95">
              사전 신청하기 (미정)
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="flex h-14 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10">
              제안서 다운로드
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted"
        >
          <span className="text-xs uppercase tracking-[0.2em]">Scroll to explore</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.div>
      </section>

      {/* Modular Sections */}
      <CoreValue />
      <Audience />

      {/* Spacer for scrolling layout expansion */}
      <div className="h-48 w-full bg-surface" />

      <Schedule />
      <Prizes />
      <Mentors />

      {/* Footer */}
      <Footer />
    </main>
  );
}
