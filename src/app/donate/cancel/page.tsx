"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { XCircle, ArrowLeft } from "lucide-react";
import { Navbar, Footer } from "@/components/layout";

export default function DonateCancelPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-[100dvh] bg-[#09090B] flex items-center justify-center px-6 relative overflow-hidden cinematic-grain">
                {/* Visual Ambient Light */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-white/5 blur-[150px] rounded-full" />
                </div>

                <div className="max-w-lg w-full relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="bg-black/60 backdrop-blur-3xl border border-white/[0.08] shadow-[0_0_80px_rgba(0,0,0,0.8)] rounded-[3rem] p-10 md:p-14 text-center"
                    >
                        <div className="relative w-24 h-24 mx-auto mb-10">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
                                className="absolute inset-0 bg-white/5 rounded-full border border-white/20 flex items-center justify-center"
                            >
                                <XCircle className="w-10 h-10 text-white/60" />
                            </motion.div>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)]">Donation Cancelled</h1>
                        <p className="text-white/50 mb-12 leading-relaxed text-lg">
                            It looks like you didn&apos;t complete your donation. If you experienced any issues or simply changed your mind, you can try again anytime.
                        </p>

                        <div className="space-y-4">
                            <Link
                                href="/donate"
                                className="w-full h-16 bg-white/[0.03] text-white border border-white/[0.1] flex items-center justify-center gap-3 font-bold uppercase tracking-widest text-[11px] rounded-[1.5rem] hover:bg-white/[0.08] transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Try Again
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </>
    );
}
