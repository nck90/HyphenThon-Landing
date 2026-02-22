"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// The text content broken into lines or distinct chunks for scroll-reveal
const textLines = [
    "10대, 20대 예비 창업가와",
    "초기 개발자들에게",
    "도전과 실행의 동기를 쥐어줍니다."
];

// Helper component for animating individual lines relative to their own scroll position
function AnimatedLine({ text, index, progress }) {
    // Use a targeted range for each line's reveal (staggering slightly)
    const start = index * 0.15;
    const end = start + 0.3;

    // Brighten from dark gray to pure white
    const opacity = useTransform(progress, [start, end], [0.15, 1]);
    // Slight pop-up effect
    const y = useTransform(progress, [start, end], [20, 0]);

    return (
        <motion.div style={{ opacity, y }} className="overflow-hidden py-1">
            {text}
        </motion.div>
    );
}

export default function CoreValue() {
    const containerRef = useRef(null);

    // Track scroll over the height of this section specifically
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    return (
        <section ref={containerRef} id="about" className="relative flex min-h-[150vh] w-full flex-col items-center justify-center bg-[#000000] py-32">
            {/* Sticky container holds text in center of screen while scrolling down this section */}
            <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center px-6">

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-12 flex items-center justify-center gap-4"
                >
                    <span className="font-montserrat text-sm font-bold tracking-[0.2em] text-[#0055FF]">CORE VALUE</span>
                </motion.div>

                <h2 className="flex flex-col text-center font-bold tracking-[-0.05em] text-white">
                    <span className="text-[10vw] sm:text-[8vw] md:text-6xl lg:text-[5.5rem] leading-[1.1]">
                        {textLines.map((line, i) => (
                            <AnimatedLine key={i} text={line} index={i} progress={scrollYProgress} />
                        ))}
                    </span>
                </h2>

                <motion.div
                    style={{ opacity: useTransform(scrollYProgress, [0.6, 0.9], [0, 1]) }}
                    className="mt-24 flex max-w-4xl flex-col items-center gap-8 text-center"
                >
                    <p className="text-xl leading-relaxed tracking-tight text-[#A0A0A0] sm:text-2xl">
                        하이픈톤은 단순한 해커톤이 아닙니다.<br />
                        압도적 제약 아래 실질적 제품을 런칭하며<br />
                        가장 큰 리스크인 <span className="text-white font-bold">"도전하지 않는 것"</span>을 파괴합니다.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
