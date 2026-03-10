"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, Home } from "lucide-react";
import { Navbar, Footer } from "@/components/layout";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#09090B] text-white font-[family-name:var(--font-inter)] cinematic-grain flex flex-col">
            <Navbar />

            <main className="flex-1 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(246,207,75,0.05)_0%,_transparent_70%)] pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-center max-w-2xl mx-auto px-6"
                >
                    <div className="w-24 h-24 rounded-full bg-[#060608]/80 backdrop-blur-3xl border border-white/10 flex items-center justify-center mx-auto mb-8 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                        <span className="text-5xl font-bold font-[family-name:var(--font-playfair)] text-white/50">404</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
                        Lost in the <span className="italic text-[#F6CF4B]">Wilderness.</span>
                    </h1>

                    <p className="text-white/50 text-base md:text-lg mb-12">
                        The resource or path you are looking for has been moved, deleted, or never existed. Let us guide you back to familiar ground.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={() => window.history.back()}
                            className="h-14 px-8 bg-[#060608]/80 backdrop-blur-3xl border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#060608]/90 hover:border-[#F6CF4B]/40 shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all flex items-center gap-3 w-full sm:w-auto justify-center"
                        >
                            <ArrowLeft className="w-4 h-4" /> Go Back
                        </button>
                        <Link
                            href="/"
                            className="h-14 px-8 bg-[#F6CF4B] text-black rounded-full text-[10px] font-bold uppercase tracking-widest hover:shadow-[0_0_30px_rgba(246,207,75,0.3)] transition-all flex items-center gap-3 w-full sm:w-auto justify-center"
                        >
                            <Home className="w-4 h-4" /> Return Home
                        </Link>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}
