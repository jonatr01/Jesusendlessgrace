"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, ChevronRight } from "lucide-react";
import { Navbar, Footer } from "@/components/layout";
import { PLANS_DATA } from "@/lib/spiritualData";
import { motion } from "framer-motion";

function FloatingParticle({ x, y, size, duration, delay }: { x: string; y: string; size: number; duration: number; delay: number }) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none opacity-20 [background:radial-gradient(circle,rgba(255,255,255,0.15)_0%,transparent_70%)]"
            style={{
                left: x,
                top: y,
                width: `${size}px`,
                height: `${size}px`
            }}
            animate={{ y: [0, -60, 0], opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
        />
    );
}

const getPlanBgClass = (hex: string) => {
    switch (hex) {
        case "#F6CF4B": return "bg-[#F6CF4B]";
        case "#FFFFFF": return "bg-[#FFFFFF]";
        case "#F6CF4B": return "bg-[#F6CF4B]";
        case "#E2E8F0": return "bg-[#E2E8F0]";
        default: return "bg-white";
    }
};

const getPlanIconStyles = (hex: string) => {
    switch (hex) {
        case "#F6CF4B": return "bg-[#F6CF4B]/10 border-[#F6CF4B]/30 text-[#F6CF4B]";
        case "#FFFFFF": return "bg-[#FFFFFF]/10 border-[#FFFFFF]/30 text-[#FFFFFF]";
        case "#F6CF4B": return "bg-[#F6CF4B]/10 border-[#F6CF4B]/30 text-[#F6CF4B]";
        case "#E2E8F0": return "bg-[#E2E8F0]/10 border-[#E2E8F0]/30 text-[#E2E8F0]";
        default: return "bg-white/10 border-white/30 text-white";
    }
};

const getPlanGradient = (hex: string) => {
    switch (hex) {
        case "#F6CF4B": return "bg-gradient-to-r from-white to-[#F6CF4B]";
        case "#FFFFFF": return "bg-gradient-to-r from-white to-[#FFFFFF]";
        case "#F6CF4B": return "bg-gradient-to-r from-white to-[#F6CF4B]";
        case "#E2E8F0": return "bg-gradient-to-r from-white to-[#E2E8F0]";
        default: return "bg-gradient-to-r from-white to-white";
    }
};

const getPlanBottomGradient = (hex: string) => {
    switch (hex) {
        case "#F6CF4B": return "bg-gradient-to-r from-transparent via-[#F6CF4B] to-transparent";
        case "#FFFFFF": return "bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent";
        case "#F6CF4B": return "bg-gradient-to-r from-transparent via-[#F6CF4B] to-transparent";
        case "#E2E8F0": return "bg-gradient-to-r from-transparent via-[#E2E8F0] to-transparent";
        default: return "bg-gradient-to-r from-transparent via-white to-transparent";
    }
};

export default function PlansDirectoryPage() {
    const plans = Object.values(PLANS_DATA);

    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] relative overflow-hidden cinematic-grain">
            <Navbar />
            <main className="pt-32 pb-32 relative z-10">
                {/* Cinematic Background Atmosphere */}
                <div className="absolute inset-0 pointer-events-none z-0">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F6CF4B]/[0.03] rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

                    {/* Floating Atmospheric Particles */}
                    <FloatingParticle x="10%" y="20%" size={250} duration={14} delay={0} />
                    <FloatingParticle x="80%" y="15%" size={300} duration={16} delay={2} />
                    <FloatingParticle x="60%" y="80%" size={200} duration={12} delay={1} />
                </div>

                <div className="max-w-6xl mx-auto px-6 relative z-10">
                    <div className="mb-24">
                        <Link href="/grow" className="inline-flex items-center gap-2 text-white/40 hover:text-[#F6CF4B] transition-colors mb-8 text-[11px] font-black uppercase tracking-[0.3em] group">
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Grow
                        </Link>

                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="relative"
                            >
                                <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-1 h-32 bg-gradient-to-b from-transparent via-[#F6CF4B]/40 to-transparent hidden md:block" />
                                <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter font-[family-name:var(--font-playfair)] mb-6 drop-shadow-2xl">
                                    Spiritual <span className="text-[#F6CF4B] italic drop-shadow-[0_0_80px_rgba(246,207,75,0.4)]">Journeys</span>
                                </h1>
                                <p className="text-white/50 text-xl md:text-2xl max-w-2xl font-[family-name:var(--font-inter)] leading-relaxed tracking-tight">
                                    Guided reading plans to transform your heart, reframe your mind, and anchor your soul in grace.
                                </p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                                className="shrink-0 flex items-center gap-4 bg-[#060608]/80 border border-white/10 rounded-full px-8 py-4 backdrop-blur-3xl shadow-[0_0_50px_rgba(0,0,0,0.8),0_0_30px_rgba(246,207,75,0.05)]"
                            >
                                <BookOpen className="w-5 h-5 text-[#F6CF4B]" />
                                <span className="text-white font-black text-2xl tabular-nums">{plans.length}</span>
                                <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">Available Plans</span>
                            </motion.div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {plans.map((plan, i) => (
                            <motion.div
                                key={plan.slug}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1, duration: 0.7 }}
                            >
                                <Link
                                    href={`/grow/plans/${plan.slug}`}
                                    className="group relative bg-[#060608]/60 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 hover:bg-[#060608]/80 transition-all duration-700 overflow-hidden flex flex-col h-[420px] hover:shadow-[0_0_100px_rgba(246,207,75,0.1),_inset_0_0_40px_rgba(255,255,255,0.02)] hover:-translate-y-4 [&:hover]:border-[var(--hover-border-color)]"
                                    style={{ "--hover-border-color": `${plan.colorHex}60` } as any}
                                >
                                    {/* Glowing backdrop that matching plan color */}
                                    <div
                                        className={`absolute -top-32 -right-32 w-80 h-80 rounded-full blur-[100px] opacity-0 group-hover:opacity-40 transition-opacity duration-1000 pointer-events-none group-hover:scale-150 ${getPlanBgClass(plan.colorHex)}`}
                                    />

                                    <div className="flex items-start justify-between mb-8 relative z-10">
                                        <div
                                            className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center border transition-all duration-700 group-hover:scale-110 shadow-lg group-hover:shadow-[0_0_40px_currentColor] ${getPlanIconStyles(plan.colorHex)}`}
                                        >
                                            <BookOpen className="w-7 h-7" />
                                        </div>
                                        <div className="px-5 py-2.5 rounded-full bg-[#060608]/90 border border-white/10 flex items-center gap-2 backdrop-blur-md shadow-inner group-hover:border-[var(--hover-border-color)] transition-colors duration-500">
                                            <Clock className="w-4 h-4 text-white/40 group-hover:text-[var(--hover-border-color)] transition-colors" />
                                            <span className="text-[10px] font-black text-white tracking-[0.3em] uppercase">{plan.durationDays} Days</span>
                                        </div>
                                    </div>

                                    <div className="relative z-10 flex-1 flex flex-col justify-end">
                                        <h3 className={`text-4xl font-bold text-white mb-5 group-hover:text-transparent group-hover:bg-clip-text transition-colors duration-700 font-[family-name:var(--font-playfair)] leading-[1.1] ${getPlanGradient(plan.colorHex)}`}>
                                            {plan.title}
                                        </h3>
                                        <p className="text-white/40 text-[15px] leading-relaxed mb-8 line-clamp-3 font-[family-name:var(--font-inter)] tracking-tight">
                                            {plan.shortDesc}
                                        </p>

                                        <div className="pt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-black uppercase tracking-[0.3em] text-white/30 group-hover:text-white transition-colors duration-500">
                                            <span className="group-hover:text-[#F6CF4B] transition-colors">Start Journey</span>
                                            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-[#F6CF4B] group-hover:border-[#F6CF4B] group-hover:text-black transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(246,207,75,0.4)]">
                                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className={`absolute bottom-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none ${getPlanBottomGradient(plan.colorHex)}`} />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
