"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Heart, ArrowRight } from "lucide-react";
import { Navbar, Footer } from "@/components/layout";

export default function DonateSuccessPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-[100dvh] bg-[#09090B] flex items-center justify-center px-6 relative overflow-hidden cinematic-grain">
                {/* Visual Ambient Light */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-[#F6CF4B]/10 blur-[150px] rounded-full" />
                </div>

                <div className="max-w-lg w-full relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="bg-black/60 backdrop-blur-3xl border border-white/[0.08] shadow-[0_0_80px_rgba(246,207,75,0.05)] rounded-[3rem] p-10 md:p-14 text-center"
                    >
                        <div className="relative w-24 h-24 mx-auto mb-10">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
                                className="absolute inset-0 bg-[#F6CF4B]/10 rounded-full border border-[#F6CF4B]/30 flex items-center justify-center"
                            >
                                <CheckCircle className="w-10 h-10 text-[#F6CF4B]" />
                            </motion.div>
                            <motion.div
                                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute inset-0 border border-[#F6CF4B]/50 rounded-full"
                            />
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)]">Thank You!</h1>
                        <p className="text-white/60 mb-12 leading-relaxed text-lg">
                            Your generous donation has been received. Your support directly empowers our mission to share God&apos;s unconditional love globally.
                        </p>

                        <div className="space-y-6">
                            <Link
                                href="/"
                                className="w-full h-16 bg-white/[0.03] text-white border border-white/[0.1] flex items-center justify-center gap-3 font-bold uppercase tracking-widest text-[11px] rounded-[1.5rem] hover:bg-white/[0.08] transition-colors"
                            >
                                Return to Home
                                <ArrowRight className="w-4 h-4" />
                            </Link>

                            <div className="flex items-center justify-center gap-3 text-[#F6CF4B] text-xs font-bold uppercase tracking-[0.2em]">
                                <Heart className="w-4 h-4 fill-current animate-pulse" />
                                <span>God loves a cheerful giver</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </>
    );
}
