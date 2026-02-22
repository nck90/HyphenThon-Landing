"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function StaggeredText({ text, className }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    // Split text into lines, then words, then characters
    const lines = text.split("\n");

    const containerVars = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.04,
            },
        },
    };

    const charVars = {
        hidden: { y: "150%", opacity: 0, rotateX: -60 },
        visible: {
            y: 0,
            opacity: 1,
            rotateX: 0,
            transition: {
                type: "spring",
                damping: 15,
                stiffness: 150
            }
        },
    };

    return (
        <div ref={ref} className={className}>
            <motion.div
                variants={containerVars}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="flex flex-col"
            >
                {lines.map((line, lineIndex) => (
                    <div key={lineIndex} className="overflow-hidden flex flex-wrap" style={{ perspective: "1000px" }}>
                        {line.split(" ").map((word, wordIndex) => (
                            <span key={wordIndex} className="inline-block mr-[0.25em]">
                                {word.split("").map((char, charIndex) => (
                                    <motion.span
                                        key={charIndex}
                                        variants={charVars}
                                        className="inline-block"
                                    >
                                        {char}
                                    </motion.span>
                                ))}
                            </span>
                        ))}
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
