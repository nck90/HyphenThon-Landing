"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useSpring } from "framer-motion";

function AnimatedCounter({ value, duration = 2 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const springValue = useSpring(0, { stiffness: 50, damping: 20 });
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            springValue.set(value);
        }
    }, [isInView, value, springValue]);

    useEffect(() => {
        return springValue.on("change", (latest) => {
            setDisplayValue(Math.floor(latest));
        });
    }, [springValue]);

    return <span ref={ref}>{displayValue}</span>;
}

export default function ImpactNumbers() {
    return (
        <section className="relative w-full overflow-hidden bg-[#000000] py-32 sm:py-48">
            {/* Decorative background glow */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[50vh] w-[50vw] rounded-full bg-[#0055FF]/10 blur-[120px] pointer-events-none" />

            <div className="mx-auto flex w-full max-w-7xl flex-col px-6 relative z-10">
                <div className="mb-24 flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-8 font-montserrat text-sm font-bold tracking-[0.2em] text-[#0055FF]"
                    >
                        EXPECTED IMPACT
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", damping: 20, stiffness: 100 }}
                        className="text-[8vw] sm:text-5xl lg:text-7xl font-black tracking-[-0.05em] text-white leading-none"
                    >
                        24시간, 기하급수적 성장
                    </motion.h2>
                </div>

                {/* Numbers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-b border-white/10 py-16">

                    <div className="flex flex-col items-center text-center">
                        <h3 className="font-montserrat text-[6rem] sm:text-[8rem] font-black leading-none tracking-tighter text-white">
                            <AnimatedCounter value={24} />
                            <span className="text-[#0055FF]">h</span>
                        </h3>
                        <p className="mt-4 text-xl font-bold tracking-tight text-[#A0A0A0]">무박 몰입 개발</p>
                    </div>

                    <div className="flex flex-col items-center text-center md:border-l md:border-r md:border-white/10">
                        <h3 className="font-montserrat text-[6rem] sm:text-[8rem] font-black leading-none tracking-tighter text-white">
                            <AnimatedCounter value={50} />
                            <span className="text-[#0055FF]">+</span>
                        </h3>
                        <p className="mt-4 text-xl font-bold tracking-tight text-[#A0A0A0]">탑 티어 혁신 인재</p>
                    </div>

                    <div className="flex flex-col items-center text-center">
                        <h3 className="font-montserrat text-[6rem] sm:text-[8rem] font-black leading-none tracking-tighter text-white">
                            <AnimatedCounter value={100} />
                            <span className="text-[#0055FF]">%</span>
                        </h3>
                        <p className="mt-4 text-xl font-bold tracking-tight text-[#A0A0A0]">가설 검증률</p>
                    </div>

                </div>
            </div>
        </section>
    );
}
