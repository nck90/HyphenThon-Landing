"use client";

import { motion } from "framer-motion";

const scheduleData = [
    {
        step: "01",
        title: "사전 접수",
        date: "2026.00.00 ~ 00.00 (미정)",
        description: "Founder(기획/디자인) 및 Builder(개발) 직군별 모집 공고 진행",
        active: false,
    },
    {
        step: "02",
        title: "참가팀 발표",
        date: "2026.00.00 (미정)",
        description: "서류 및 포트폴리오 스크리닝 후 최종 합격팀(자) 개별 안내",
        active: false,
    },
    {
        step: "03",
        title: "DAY 1 : 아이디어톤",
        date: "2026.00.00 (미정)",
        description: "오프라인 집결, 팀 빌딩 및 MVP 기획 구체화, 24시간 개발 스크럼 시작",
        active: true,
    },
    {
        step: "04",
        title: "DAY 2 : 심사 및 시상",
        date: "2026.00.00 (미정)",
        description: "무박 2일 개발 완료, 현장 데모 후 시니어 CTO 심사 및 시상식 진행",
        active: false,
    }
];

export default function Schedule() {
    return (
        <section id="schedule" className="relative w-full bg-[#000000] py-32 sm:py-48">
            <div className="mx-auto flex w-full max-w-7xl flex-col px-6">

                <div className="mb-24 flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-8 font-montserrat text-sm font-bold tracking-[0.2em] text-[#0055FF]"
                    >
                        TIMELINE
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-[8vw] sm:text-5xl lg:text-7xl font-black tracking-[-0.05em] text-white leading-none"
                    >
                        철저히 몰입하는<br />24시간의 여정
                    </motion.h2>
                </div>

                {/* Horizontal Stacking Grid for Timeline (JobKorea style wide layout) */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {scheduleData.map((item, index) => (
                        <motion.div
                            key={item.step}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 transition-colors
                ${item.active
                                    ? 'border-[#0055FF]/50 bg-[#0055FF]/5'
                                    : 'border-white/5 bg-[#111111] hover:border-white/20'
                                }
              `}
                        >
                            {/* Highlight Glow for active items */}
                            {item.active && (
                                <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-[#0055FF]/20 blur-[60px]" />
                            )}

                            <div className="mb-12 font-montserrat text-5xl font-black tracking-tighter text-white/10">
                                {item.step}
                            </div>

                            <div className="mt-auto flex flex-col gap-3">
                                <h3 className="text-2xl font-bold tracking-tight text-white">{item.title}</h3>
                                <div className={`font-medium ${item.active ? 'text-[#0055FF]' : 'text-white/40'}`}>
                                    {item.date}
                                </div>
                                <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
