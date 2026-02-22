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
        <section className="relative w-full bg-[#000000] py-32 sm:py-48">
            <div className="mx-auto flex w-full max-w-7xl flex-col px-6">

                <div className="mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-8 flex items-center gap-4"
                    >
                        <span className="font-montserrat text-sm font-bold tracking-[0.2em] text-[#0055FF]">MENTORS</span>
                        <span className="h-[1px] w-24 bg-gradient-to-r from-[#0055FF] to-transparent"></span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-[8vw] sm:text-5xl lg:text-7xl font-black tracking-[-0.05em] text-white leading-none"
                    >
                        기준을 세우는 사람들
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 text-xl tracking-tight text-[#A0A0A0] font-medium"
                    >
                        스타트업 생태계 최고 수준의 시니어 개발자 및 심사역 참여
                    </motion.p>
                </div>

                {/* 
          Borderless, sleek grid focusing purely on typography and the image subject.
          JobKorea style character cards usually strip away unnecessary borders.
        */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-16 md:gap-x-12 lg:grid-cols-4">
                    {mentors.map((mentor, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group flex flex-col"
                        >
                            {/* Profile Image Placeholder - Dark Tech style */}
                            <div className="relative mb-6 aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#111111] transition-transform duration-500 group-hover:-translate-y-2">
                                {/* Subtle Electric Blue overlay on hover */}
                                <div className="absolute inset-0 bg-[#0055FF]/0 transition-colors duration-500 group-hover:bg-[#0055FF]/20 mix-blend-color" />

                                {/* Image Placeholder */}
                                <div className="absolute inset-x-8 bottom-0 top-12 rounded-t-full bg-white/5 opacity-50" />
                            </div>

                            <div className="flex flex-col gap-1">
                                <p className="font-montserrat text-xs font-bold tracking-widest text-[#0055FF]">{mentor.role}</p>
                                <h3 className="text-2xl font-black tracking-tight text-white">{mentor.name}</h3>
                                <p className="mt-1 text-sm font-medium tracking-tight text-[#A0A0A0]">{mentor.company}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
