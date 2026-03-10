"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertCircle, RotateCcw, Home } from "lucide-react";
import { Navbar, Footer } from "@/components/layout";
import Link from "next/link";

export default function ErrorBoundary({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Global Error Boundary caught:", error);
    }, [error]);

    return (
        <div className="min-h-screen bg-[#09090B] text-white font-[family-name:var(--font-inter)] cinematic-grain flex flex-col">
            <Navbar />

            <main className="flex-1 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(244,63,94,0.05)_0%,_transparent_70%)] pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 text-center max-w-2xl mx-auto px-6"
                >
                    <div className="w-24 h-24 rounded-full bg-[#060608]/90 backdrop-blur-3xl border border-[#F6CF4B]/20 flex items-center justify-center mx-auto mb-8 shadow-[0_10px_30px_rgba(246,207,75,0.2)]">
                        <AlertCircle className="w-10 h-10 text-[#F6CF4B]" />
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
                        An unexpected <span className="italic text-[#F6CF4B]">interruption.</span>
                    </h1>

                    <p className="text-white/50 text-base md:text-lg mb-10 max-w-xl mx-auto">
                        Something went wrong while processing your request. Our systems have logged this deviation.
                        Please try resuming your journey or refreshing the connection.
                    </p>

                    <div className="p-6 rounded-2xl bg-[#060608]/90 border border-white/10 backdrop-blur-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8),_inset_0_0_30px_rgba(255,255,255,0.02)] text-left mb-10 overflow-x-auto text-xs text-[#F6CF4B] font-mono">
                        {error.message || "Unknown rendering error occurred."}
                        {error.digest && <span className="block mt-2 opacity-50">Digest: {error.digest}</span>}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={() => reset()}
                            className="h-14 px-8 bg-[#060608]/80 backdrop-blur-3xl border border-white/10 text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#060608]/90 hover:border-[#F6CF4B]/40 transition-all flex items-center gap-3 w-full sm:w-auto justify-center shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                        >
                            <RotateCcw className="w-4 h-4" /> Try Again
                        </button>
                        <Link
                            href="/"
                            className="h-14 px-8 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#F6CF4B] hover:text-black hover:border-[#F6CF4B] transition-colors flex items-center gap-3 w-full sm:w-auto justify-center"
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
