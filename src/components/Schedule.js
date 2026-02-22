"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const scheduleData = [
    {
        title: "사전 신청 접수",
        date: "2026.00.00 ~ 00.00 (미정)",
        description: "참가팀 모집 (Founder 및 Builder 직군별 모집 예정)",
        active: false,
    },
    {
        title: "참가자 선발 및 발표",
        date: "2026.00.00 (미정)",
        description: "서류 및 포트폴리오(선택) 검토 후 최종 참가팀 발표",
        active: false,
    },
    {
        title: "1일차: 아이디어톤 및 팀 빌딩",
        date: "2026.00.00 (미정)",
        description: "오프라인 모임 및 네트워킹, 기획 구체화, 본격적인 24시간 개발 착수",
        active: true,
    },
    {
        title: "2일차: 무박 2일 MVP 개발 및 심사",
        date: "2026.00.00 (미정)",
        description: "개발 완료, 현장 데모 및 시니어 멘토단/CTO 심사, 시상식 진행",
        active: false,
    }
];

export default function Schedule() {
    const containerRef = useRef(null);

    // Parallax line effect for the timeline
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section id="schedule" className="relative w-full bg-background py-32 sm:py-48" ref={containerRef}>
            <div className="mx-auto flex w-full max-w-4xl flex-col px-6">

                <div className="mb-24 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center gap-4 mb-6"
                    >
                        <span className="h-[1px] w-8 bg-primary"></span>
                        <span className="font-montserrat text-sm font-bold tracking-[0.2em] text-primary">TIMELINE</span>
                        <span className="h-[1px] w-8 bg-primary"></span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
                    >
                        대회 일정 안내
                    </motion.h2>
                </div>

                <div className="relative pl-8 sm:pl-32">
                    {/* Animated Track Line */}
                    <div className="absolute bottom-0 left-[15px] top-4 w-[2px] bg-white/10 sm:left-[111px]">
                        <motion.div
                            className="absolute left-0 top-0 w-full bg-primary origin-top"
                            style={{ scaleY, height: "100%" }}
                        />
                    </div>

                    <div className="flex flex-col gap-16">
                        {scheduleData.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative flex flex-col gap-2"
                            >
                                {/* Node Dot */}
                                <div className={`absolute -left-[30px] top-1.5 h-[14px] w-[14px] rounded-full sm:-left-[104px] z-10 transition-colors duration-500 ease-in-out
                  ${item.active ? 'bg-primary shadow-[0_0_15px_rgba(59,130,246,0.6)]' : 'bg-[#1a1a1a] border-2 border-white/20'}
                `} />

                                <div className="sm:absolute sm:-left-32 sm:top-0 sm:w-24 sm:text-right">
                                    <span className={`text-sm font-bold tracking-wider font-montserrat ${item.active ? 'text-primary' : 'text-muted'}`}>
                                        STEP {String(index + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                <div className="flex flex-col rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm transition-all hover:bg-white/[0.04]">
                                    <h3 className="text-xl font-bold text-white sm:text-2xl">{item.title}</h3>
                                    <div className="mt-2 text-sm font-medium text-accent">{item.date}</div>
                                    <p className="mt-4 text-base leading-relaxed text-muted">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
