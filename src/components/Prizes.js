"use client";

import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";

const prizesData = [
    {
        icon: <Trophy className="h-10 w-10 text-[#F59E0B]" />,
        title: "대상",
        amount: "금액 미정",
        description: "총 1팀 선발, MVP 완성도 및 사업성 최고 평가",
        glow: "bg-[#F59E0B]/20",
        border: "border-[#F59E0B]/30",
    },
    {
        icon: <Medal className="h-10 w-10 text-[#E2E8F0]" />,
        title: "최우수상",
        amount: "금액 미정",
        description: "총 2팀 선발, 기술적 혁신 및 문제 해결력 우수",
        glow: "bg-[#E2E8F0]/20",
        border: "border-[#E2E8F0]/30",
    },
    {
        icon: <Award className="h-10 w-10 text-[#B45309]" />,
        title: "우수상",
        amount: "금액 미정",
        description: "총 3팀 선발, 아이디어 기획 및 디자인 우수",
        glow: "bg-[#B45309]/20",
        border: "border-[#B45309]/30",
    }
];

export default function Prizes() {
    return (
        <section id="rewards" className="relative w-full border-t border-white/5 bg-surface py-32 sm:py-48">
            <div className="mx-auto flex w-full max-w-7xl flex-col px-6">

                <div className="mb-20 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold tracking-tight text-white sm:text-5xl"
                    >
                        시상 및 혜택
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-lg text-muted"
                    >
                        총 상금 규모 미정 · 우수팀 대상 초기 시드 투자 검토 예정
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {prizesData.map((prize, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className={`relative overflow-hidden rounded-3xl border ${prize.border} bg-white/5 p-8 transition-transform hover:-translate-y-2`}
                        >
                            {/* Subtle background glow */}
                            <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${prize.glow} blur-3xl`} />

                            <div className="mb-6">{prize.icon}</div>
                            <h3 className="mb-2 text-2xl font-bold text-white">{prize.title}</h3>
                            <div className="mb-4 text-3xl font-black text-white">{prize.amount}<span className="text-xl font-bold text-muted"> KRW</span></div>
                            <p className="text-muted leading-relaxed">{prize.description}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 flex flex-col items-center justify-center rounded-2xl bg-white/5 p-8 text-center"
                >
                    <h4 className="text-xl font-bold text-white mb-2">프리시드 투자 검토 기회 제공 (미정)</h4>
                    <p className="max-w-2xl text-muted leading-relaxed">
                        최종 데모데이에서 우수한 성과를 낸 창업 아이템에 한하여, 파트너 심사역들이 직접 후속 프리시드 투자 미팅을 어레인지 할 예정입니다.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
