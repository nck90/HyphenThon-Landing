import { ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full border-t border-white/5 bg-[#000000] py-16">
            <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 sm:flex-row sm:justify-between">

                {/* Brand & Mission */}
                <div className="flex flex-col gap-6 sm:w-1/2">
                    <div className="text-2xl font-black tracking-tighter text-white font-montserrat opacity-90">
                        HYPHENTHON<span className="text-primary">.</span>2026
                    </div>
                    <p className="max-w-xs text-sm leading-relaxed text-muted">
                        성공하는 스타트업의 CTO 되기.<br />
                        개인 상금 기반 24시간 MVP 제작·시장검증 프로그램 하이픈톤
                    </p>
                    <div className="mt-4 flex gap-4">
                        <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-muted transition-colors hover:bg-white/10 hover:text-white">
                            S
                        </a>
                        <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-muted transition-colors hover:bg-white/10 hover:text-white">
                            G
                        </a>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="flex flex-col gap-8 sm:w-1/2 sm:flex-row sm:justify-end">
                    <div className="flex flex-col gap-4">
                        <h4 className="text-xs font-bold tracking-widest text-white/50">PARTNERSHIP</h4>
                        <ul className="flex flex-col gap-3">
                            <li>
                                <div className="text-sm font-medium text-white">박준원</div>
                                <a href="mailto:junwon@hyphen.it.com" className="text-sm text-muted hover:text-primary transition-colors flex items-center gap-1 mt-1 group">
                                    junwon@hyphen.it.com
                                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0" />
                                </a>
                                <a href="tel:01091455226" className="text-sm text-muted hover:text-white transition-colors block mt-1">
                                    010-9145-5226
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="text-xs font-bold tracking-widest text-white/50">LEGAL</h4>
                        <ul className="flex flex-col gap-3">
                            <li><a href="#" className="text-sm font-medium text-muted hover:text-white transition-colors">이용약관</a></li>
                            <li><a href="#" className="text-sm font-medium text-muted hover:text-white transition-colors">개인정보처리방침</a></li>
                        </ul>
                    </div>
                </div>

            </div>

            <div className="mx-auto mt-16 max-w-7xl border-t border-white/5 px-6 pt-8">
                <p className="text-center text-xs text-white/30">
                    © {new Date().getFullYear()} Hyphenthon Team. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
