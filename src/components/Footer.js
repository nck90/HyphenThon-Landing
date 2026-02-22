import { ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full bg-[#000000] pt-24 pb-12">
            <div className="mx-auto flex w-full max-w-7xl flex-col px-6">

                {/* Massive Brand Footer like DAN25/JobKorea */}
                <div className="mb-20 border-b border-white/10 pb-20">
                    <div className="font-montserrat text-[12vw] sm:text-[10vw] font-black leading-[0.8] tracking-[-0.05em] text-white/5">
                        HYPHENTHON<span className="text-[#0055FF]/50">.</span>
                    </div>
                </div>

                <div className="flex flex-col gap-16 md:flex-row md:justify-between">

                    {/* Mission */}
                    <div className="flex flex-col gap-6 md:w-1/2">
                        <h4 className="font-montserrat text-sm font-bold tracking-[0.2em] text-[#A0A0A0]">VISION</h4>
                        <p className="max-w-md text-xl font-bold leading-tight tracking-[-0.03em] text-white">
                            성공하는 스타트업의 CTO 되기.<br />
                            개인 상금 기반 24시간 MVP 제작·시장검증 프로그램
                        </p>
                        <div className="mt-4 flex gap-4">
                            <a href="#" className="font-montserrat text-sm font-bold tracking-widest text-[#A0A0A0] transition-colors hover:text-white">
                                INSTAGRAM
                            </a>
                            <a href="#" className="font-montserrat text-sm font-bold tracking-widest text-[#A0A0A0] transition-colors hover:text-white">
                                GITHUB
                            </a>
                        </div>
                    </div>

                    {/* Contact & Legal */}
                    <div className="flex flex-col gap-12 sm:flex-row sm:gap-24 md:w-1/2 md:justify-end">

                        <div className="flex flex-col gap-6">
                            <h4 className="font-montserrat text-sm font-bold tracking-[0.2em] text-[#A0A0A0]">PARTNERSHIP</h4>
                            <ul className="flex flex-col gap-4">
                                <li>
                                    <div className="text-sm font-bold text-white mb-2">총괄 기획 · 박준원</div>
                                    <a href="mailto:junwon@hyphen.it.com" className="group flex items-center gap-1 font-montserrat text-sm font-bold text-[#A0A0A0] transition-colors hover:text-[#0055FF]">
                                        junwon@hyphen.it.com
                                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0" />
                                    </a>
                                    <a href="tel:01091455226" className="mt-1 block font-montserrat text-sm font-bold text-[#A0A0A0] transition-colors hover:text-white">
                                        010.9145.5226
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className="flex flex-col gap-6">
                            <h4 className="font-montserrat text-sm font-bold tracking-[0.2em] text-[#A0A0A0]">LEGAL</h4>
                            <ul className="flex flex-col gap-4">
                                <li><a href="#" className="text-sm font-bold tracking-tight text-[#A0A0A0] hover:text-white transition-colors">이용약관</a></li>
                                <li><a href="#" className="text-sm font-bold tracking-tight text-white transition-colors">개인정보처리방침</a></li>
                            </ul>
                        </div>

                    </div>
                </div>

                <div className="mt-24 w-full">
                    <p className="font-montserrat text-xs font-bold tracking-[0.2em] text-[#A0A0A0] opacity-50">
                        © {new Date().getFullYear()} HYPHENTHON TEAM. ALL RIGHTS RESERVED.
                    </p>
                </div>

            </div>
        </footer>
    );
}
