"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Audience() {
    return (
        <section className="relative w-full bg-[#000000] py-24 sm:py-32">
            <div className="mx-auto flex w-full max-w-7xl flex-col px-6">

                <div className="mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="text-[10vw] sm:text-6xl md:text-7xl font-black tracking-[-0.05em] text-white leading-[1.1]"
                    >
                        왜 하이픈톤에<br />참여해야 할까요?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.1 }}
                        className="mt-6 text-xl tracking-tight text-[#A0A0A0] font-medium"
                    >
                        창업가와 예비 실무자, 서로의 병목을 파괴하는 24시간
                    </motion.p>
                </div>

                {/* 
          Sticky Stacking Layout:
          By using `sticky` with different `top` values, cards stack on top of each other
          as the user scrolls down, mimicking the JobKorea session info layout.
        */}
                <div className="relative flex flex-col gap-10">

                    {/* Founder Card */}
                    <div className="sticky top-32 z-10 flex w-full flex-col overflow-hidden rounded-[2rem] border border-white/5 bg-[#111111] p-10 shadow-2xl transition-transform hover:scale-[1.02]">
                        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0055FF]/20 blur-[80px]" />
                        <div className="flex flex-col gap-8 md:flex-row md:justify-between lg:items-center">
                            <div className="flex flex-col gap-4 md:w-1/2">
                                <span className="font-montserrat text-lg font-bold tracking-widest text-[#0055FF]">FOR FOUNDERS</span>
                                <h3 className="text-4xl font-bold tracking-tight text-white leading-snug">
                                    "초기 자본"보다<br />창업가의 시간이<br />더 비쌉니다.
                                </h3>
                            </div>

                            <div className="flex flex-col gap-6 md:w-1/2 md:pl-10 lg:border-l lg:border-white/10">
                                <p className="text-lg leading-relaxed tracking-tight text-[#A0A0A0]">
                                    <strong className="text-white">아이템 구체화 병목 해결.</strong> 혼자 기획, 디자인, 개발하는 리스크를 줄입니다.
                                </p>
                                <div className="h-[1px] w-full bg-white/5" />
                                <p className="text-lg leading-relaxed tracking-tight text-[#A0A0A0]">
                                    <strong className="text-white">최단 시간 MVP 획득.</strong> 1개월이 걸릴 검증 과정을 집단지성으로 단 하루로 압축합니다.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Builder Card */}
                    <div className="sticky top-40 z-20 flex w-full flex-col overflow-hidden rounded-[2rem] border border-white/5 bg-[#161616] p-10 shadow-2xl transition-transform hover:scale-[1.02]">
                        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-white/5 blur-[80px]" />
                        <div className="flex flex-col gap-8 md:flex-row md:justify-between lg:items-center">
                            <div className="flex flex-col gap-4 md:w-1/2">
                                <span className="font-montserrat text-lg font-bold tracking-widest text-white">FOR BUILDERS</span>
                                <h3 className="text-4xl font-bold tracking-tight text-white leading-snug">
                                    이론 중심 학습의 장벽,<br />실전 시뮬레이션.
                                </h3>
                            </div>

                            <div className="flex flex-col gap-6 md:w-1/2 md:pl-10 lg:border-l lg:border-white/10">
                                <p className="text-lg leading-relaxed tracking-tight text-[#A0A0A0]">
                                    <strong className="text-white">극단적인 제약.</strong> 24시간의 강도 높은 몰입을 통한 압도적인 성취감을 획득합니다.
                                </p>
                                <div className="h-[1px] w-full bg-white/5" />
                                <p className="text-lg leading-relaxed tracking-tight text-[#A0A0A0]">
                                    <strong className="text-white">현업 시니어 피드백.</strong> 심사역 및 전현직 CTO들의 날카롭고 애정 어린 리뷰를 보장합니다.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
