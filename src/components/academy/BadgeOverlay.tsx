"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Award, Star, Sparkles, X, ChevronRight, Trophy } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect } from "react";

interface BadgeOverlayProps {
    badgeId: string;
    title: string;
    description: string;
    onClose: () => void;
}

export default function BadgeOverlay({ badgeId, title, description, onClose }: BadgeOverlayProps) {
    useEffect(() => {
        confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#F6CF4B', '#ffffff', '#D5A725']
        });
    }, []);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[2000] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 40 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    className="max-w-md w-full bg-[#060608]/90 border border-white/10 backdrop-blur-3xl rounded-[3rem] p-10 text-center relative overflow-hidden shadow-[0_0_100px_rgba(246,207,75,0.15)]"
                >
                    {/* Animated Glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,207,75,0.08)_0%,transparent_70%)]" />

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 text-white/20 hover:text-white transition-colors"
                        title="Close Certification Overlay"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    {/* Badge Icon */}
                    <motion.div
                        initial={{ rotate: -15, scale: 0.8 }}
                        animate={{ rotate: 0, scale: 1 }}
                        transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 20,
                            delay: 0.2
                        }}
                        className="relative w-32 h-32 mx-auto mb-10"
                    >
                        <div className="absolute inset-0 bg-[#F6CF4B] blur-3xl opacity-20 rounded-full animate-pulse" />
                        <div className="relative w-full h-full bg-gradient-to-br from-[#F6CF4B] to-[#D5A725] rounded-[2.5rem] flex items-center justify-center shadow-[0_0_50px_rgba(246,207,75,0.3)]">
                            <Award className="w-16 h-16 text-black" />
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute -top-2 -right-2"
                            >
                                <Star className="w-8 h-8 text-black opacity-30 fill-current" />
                            </motion.div>
                        </div>
                    </motion.div>

                    <div className="relative z-10">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <Trophy className="w-4 h-4 text-[#F6CF4B]" />
                            <span className="text-[#F6CF4B] text-xs font-bold uppercase tracking-[0.3em]">Certification Earned</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">{title}</h2>
                        <p className="text-white/50 text-base leading-relaxed mb-10 font-[family-name:var(--font-inter)]">
                            {description}
                        </p>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={onClose}
                                className="w-full h-14 bg-[#F6CF4B] text-black font-bold rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_40px_rgba(246,207,75,0.4)] transition-all active:scale-95"
                            >
                                Continue Path <ChevronRight className="w-5 h-5" />
                            </button>
                            <div className="text-[10px] text-white/20 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                                <Sparkles className="w-3 h-3" /> Added to your Digital Soul Legacy
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
