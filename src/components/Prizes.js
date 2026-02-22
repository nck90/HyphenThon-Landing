"use client";

import { motion } from "framer-motion";

const prizesData = [
    {
        grade: "대상",
        amount: "금액 미정",
        desc: "1팀 선발 · MVP 완성도 및 사업성 최고 평가",
        glow: "bg-[#0055FF]/30",
    },
    {
        grade: "최우수상",
        amount: "금액 미정",
        desc: "2팀 선발 · 기술적 혁신 및 문제 해결력 우수",
        glow: "bg-white/10",
    },
    {
        grade: "우수상",
        amount: "금액 미정",
        desc: "3팀 선발 · 아이디어 기획 및 디자인 우수",
        glow: "bg-white/5",
    }
];

export default function Prizes() {
    return (
        <section id="rewards" className="relative w-full bg-[#000000] py-32 sm:py-48">
            {/* Top subtle border matching premium sections */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="mx-auto flex w-full max-w-7xl flex-col px-6">

                <div className="mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-[8vw] sm:text-5xl lg:text-7xl font-black tracking-[-0.05em] text-white leading-none"
                        >
                            압도적 결과를 위한<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/30">완벽한 보상</span>
                        </motion.h2>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="md:max-w-xs text-right"
                    >
                        <p className="text-[#A0A0A0] leading-relaxed">총 상금 규모 미정 · 우수팀 대상 초기 시드 투자 검토 예정</p>
                    </motion.div>
                </div>

                {/* Minimal High-Contrast List Layout rather than generic cards */}
                <div className="flex flex-col border-t border-white/10">
                    {prizesData.map((prize, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="group relative flex flex-col justify-between border-b border-white/10 py-12 md:flex-row md:items-center overflow-hidden hover:bg-white/[0.02] transition-colors"
                        >
                            {/* Subtle hover reveal glow */}
                            <div className={`absolute left-0 top-1/2 h-full w-full -translate-y-1/2 opacity-0 blur-[100px] transition-opacity duration-700 ease-out group-hover:opacity-100 ${prize.glow}`} />

                            <div className="relative z-10 mb-6 md:mb-0 md:w-1/3">
                                <h3 className="text-3xl font-bold tracking-tight text-white">{prize.grade}</h3>
                                <p className="mt-2 text-sm text-[#A0A0A0]">{prize.desc}</p>
                            </div>

                            <div className="relative z-10 flex flex-col items-start md:items-end md:w-2/3">
                                <div className="font-montserrat text-4xl sm:text-5xl font-black tracking-tighter text-white">
                                    {prize.amount}
                                </div>
                                <div className="mt-2 font-bold tracking-[0.2em] text-[#0055FF]">KRW (미정)</div>
                            </div>

                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
