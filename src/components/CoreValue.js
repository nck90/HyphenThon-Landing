"use client";

import { motion } from "framer-motion";

export default function CoreValue() {
    return (
        <section id="about" className="relative flex w-full flex-col items-center justify-center bg-background py-32 sm:py-48">
            <div className="mx-auto flex w-full max-w-7xl flex-col px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col gap-6"
                >
                    <div className="flex items-center gap-4">
                        <span className="h-[1px] w-12 bg-primary"></span>
                        <span className="font-montserrat text-sm font-bold tracking-[0.2em] text-primary">CORE VALUE</span>
                    </div>

                    <h2 className="max-w-4xl text-4xl font-semibold leading-[1.3] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4rem]">
                        "10대, 20대 예비 창업가와 개발자들에게 <span className="text-accent">도전과 실행의 동기</span>를 쥐어주고 싶습니다."
                    </h2>

                    <div className="mt-12 flex flex-col gap-8 border-l border-white/10 pl-6 md:pl-10">
                        <p className="max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
                            하이픈톤은 단순한 개발 대회가 아닙니다. 지금도 망설이고 있는 수많은 주니어 인재들에게 <strong>"실질적인 프로덕트 런칭 경험"</strong>을 선사하는 것이 가장 큰 목적입니다.
                        </p>
                        <p className="max-w-3xl text-lg leading-relaxed text-white sm:text-xl">
                            가장 큰 리스크는 '실패하는 것'이 아니라 <span className="font-bold underline decoration-primary decoration-2 underline-offset-4">지금 도전하지 않는 것</span>입니다.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
