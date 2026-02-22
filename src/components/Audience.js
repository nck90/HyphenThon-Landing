"use client";

import { motion } from "framer-motion";

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.2 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Audience() {
    return (
        <section className="relative w-full border-t border-white/5 bg-surface py-32 sm:py-48">
            <div className="mx-auto flex w-full max-w-7xl flex-col px-6">

                <div className="mb-20 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">왜 하이픈톤에 참여해야 할까요?</h2>
                    <p className="mt-6 text-lg text-muted">창업가와 예비 실무자, 모두가 성장하는 24시간의 몰입</p>
                </div>

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8">
                    {/* Founder Section */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-12"
                    >
                        <motion.div variants={itemVariants} className="text-xl font-bold text-accent font-montserrat tracking-widest">FOR FOUNDERS</motion.div>
                        <motion.h3 variants={itemVariants} className="text-3xl font-bold text-white">창업 초기엔 <span className="text-primary">"초기 자본"</span>보다<br />창업가의 시간이 더 비쌉니다.</motion.h3>
                        <motion.ul variants={itemVariants} className="mt-8 flex flex-col gap-6 text-lg text-muted">
                            <li className="flex gap-4">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">1</span>
                                <span><strong>아이템 구체화 병목 해결.</strong> 혼자 기획/디자인/개발하는 리스크를 줄입니다.</span>
                            </li>
                            <li className="flex gap-4">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">2</span>
                                <span><strong>최단 시간 MVP 획득.</strong> 1개월이 걸릴 과정을 집단지성으로 단 하루로 압축합니다.</span>
                            </li>
                        </motion.ul>
                    </motion.div>

                    {/* Builder Section */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-12"
                    >
                        <motion.div variants={itemVariants} className="text-xl font-bold text-primary font-montserrat tracking-widest">FOR BUILDERS</motion.div>
                        <motion.h3 variants={itemVariants} className="text-3xl font-bold text-white">이론 중심 학습의 장벽,<br />실전형 문제 해결 시뮬레이션.</motion.h3>
                        <motion.ul variants={itemVariants} className="mt-8 flex flex-col gap-6 text-lg text-muted">
                            <li className="flex gap-4">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">1</span>
                                <span><strong>극단적인 제약 시나리오.</strong> 24시간 몰입을 통한 압도적인 성취감 획득.</span>
                            </li>
                            <li className="flex gap-4">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">2</span>
                                <span><strong>현업 시니어 피드백.</strong> (미정) 심사역/CTO들의 날카롭고 애정 어린 리뷰.</span>
                            </li>
                        </motion.ul>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
