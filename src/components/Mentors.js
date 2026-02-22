"use client";

import { motion } from "framer-motion";

const mentors = [
    { name: "미정", role: "시니어 멘토", company: "미정" },
    { name: "미정", role: "시니어 멘토", company: "미정" },
    { name: "미정", role: "시니어 멘토", company: "미정" },
    { name: "미정", role: "시니어 멘토", company: "미정" }
];

export default function Mentors() {
    return (
        <section className="relative w-full bg-background py-32 sm:py-48">
            <div className="mx-auto flex w-full max-w-7xl flex-col px-6">

                <div className="mb-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center gap-4 mb-6"
                    >
                        <span className="h-[1px] w-8 bg-accent"></span>
                        <span className="font-montserrat text-sm font-bold tracking-[0.2em] text-accent">MENTORS</span>
                        <span className="h-[1px] w-8 bg-accent"></span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl font-bold tracking-tight text-white sm:text-5xl"
                    >
                        함께할 길잡이들
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mt-4 text-lg text-muted"
                    >
                        현업 최고의 시니어 개발자 및 심사역들이 여러분의 여정에 함께합니다.
                    </motion.p>
                </div>

                <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
                    {mentors.map((mentor, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface p-6 sm:p-8"
                        >
                            {/* Profile Image Placeholder */}
                            <div className="mb-6 aspect-square w-full rounded-full bg-white/5 transition-colors group-hover:bg-white/10" />

                            <div className="text-center">
                                <h3 className="text-xl font-bold text-white mb-1">{mentor.name}</h3>
                                <p className="text-sm font-medium text-primary">{mentor.role}</p>
                                <p className="mt-2 text-xs text-muted">{mentor.company}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
