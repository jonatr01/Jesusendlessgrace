"use client";

import { motion } from "framer-motion";

export default function Loading() {
    return (
        <div className="fixed inset-0 z-50 bg-[#09090B] flex flex-col items-center justify-center cinematic-grain text-white">
            <div className="relative flex items-center justify-center">
                {/* Outer Glow */}
                <div className="absolute inset-0 w-32 h-32 rounded-full bg-[#F6CF4B]/5 blur-[20px] animate-pulse" />

                {/* Core spinner elements */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, ease: "linear", repeat: Infinity }}
                    className="w-16 h-16 rounded-full border border-white/5 border-t-white/30 border-r-[#F6CF4B]/50"
                />

                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 3, ease: "linear", repeat: Infinity }}
                    className="absolute inset-0 m-auto w-10 h-10 rounded-full border border-white/5 border-b-[#F6CF4B] border-l-[#F6CF4B]/20"
                />

                <div className="absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-[#F6CF4B] shadow-[0_0_10px_#F6CF4B]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 text-[10px] font-bold uppercase tracking-[0.3em] text-[#F6CF4B]/70"
            >
                Processing...
            </motion.div>
        </div>
    );
}
