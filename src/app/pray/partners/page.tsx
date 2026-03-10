"use client";

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useEffect } from "react";

// Simple deterministic PRNG to avoid React hydration mismatches on client renders
function prng(seed: number) {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function TiltCard({ children }: { children: React.ReactNode }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            key="matched"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full max-w-md bg-[#060608]/90 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 text-center relative pointer-events-auto shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] transition-shadow duration-500 hover:shadow-[0_40px_100px_rgba(246,207,75,0.2),_inset_0_0_40px_rgba(255,255,255,0.02)] perspective-1000"
        >
            <div className="absolute inset-0 rounded-[3rem] overflow-hidden pointer-events-none" style={{ transform: "translateZ(-10px)" }}>
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#F6CF4B] to-transparent" />
            </div>
            {children}
        </motion.div>
    );
}
import {
    Users, Heart, Sparkles, Shield, Compass,
    ArrowLeft, ChevronRight, Globe, Zap, MessageSquare
} from "lucide-react";
import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";

/* ─── Data ─── */
const TARGETS = [
    { id: "1", name: "Esther K.", location: "Nairobi, Kenya", bio: "Interceding for the youth in East Africa.", topics: ["Youth", "Education"], status: "online" },
    { id: "2", name: "Mateo R.", location: "Madrid, Spain", bio: "Worship leader and prayer warrior.", topics: ["Worship", "Peace"], status: "online" },
    { id: "3", name: "Sarah J.", location: "Seattle, USA", bio: "Mother of 3, praying for family restoration.", topics: ["Family", "Healing"], status: "away" },
];

export default function PrayerPartnerPage() {
    const [matching, setMatching] = useState(false);
    const [matched, setMatched] = useState<typeof TARGETS[0] | null>(null);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => setIsMounted(true), []);

    const startMatch = () => {
        setMatching(true);
        setMatched(null);
        setTimeout(() => {
            setMatched(TARGETS[Math.floor(Math.random() * TARGETS.length)]);
            setMatching(false);
        }, 3000);
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-[#09090B] pt-32 pb-24 relative overflow-hidden">
                {/* Background Atmosphere */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,255,100,0.03)_0%,transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(246,207,75,0.03)_0%,transparent_50%)]" />

                {/* 3D Intercession Cloud Nodes */}
                {isMounted && (
                    <div className="absolute inset-0 opacity-40 translate-z-[100px] pointer-events-none">
                        {[...Array(30)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    y: [null, -150],
                                    x: [null, (prng(i) - 0.5) * 60],
                                    opacity: [0, 0.4, 0]
                                }}
                                transition={{ duration: 10 + prng(i + 40) * 20, repeat: Infinity, ease: "linear" }}
                                className="absolute w-2 h-2 rounded-full blur-[2px]"
                                style={{
                                    backgroundColor: i % 2 === 0 ? "#FFFFFF" : "#F6CF4B",
                                    left: `${prng(i + 80) * 100}%`,
                                    top: `${prng(i + 120) * 100 + 20}%`
                                }}
                            />
                        ))}
                    </div>
                )}

                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-16">
                        <Link href="/pray" className="flex items-center gap-2 text-white/40 hover:text-[#F6CF4B] transition-colors group">
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            <span className="text-xs font-bold uppercase tracking-widest">Back to Wall</span>
                        </Link>
                    </div>

                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F6CF4B]/20 bg-[#F6CF4B]/5 mb-8"
                        >
                            <Users className="w-3.5 h-3.5 text-[#F6CF4B]" />
                            <span className="text-[#F6CF4B] text-[10px] uppercase tracking-[0.3em] font-bold">Intercession Cloud</span>
                        </motion.div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
                            Find Your <br /><span className="text-[#F6CF4B]">Prayer Partner</span>
                        </h1>
                        <p className="text-white/40 text-lg max-w-xl mx-auto font-[family-name:var(--font-inter)]">
                            Connect with another believer in real-time to lift your burdens together. You were never meant to carry this alone.
                        </p>
                    </div>

                    {/* Matchmaking UI */}
                    <div className="relative aspect-square md:aspect-video flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            {!matching && !matched ? (
                                <motion.div
                                    key="idle"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.1 }}
                                    className="text-center"
                                >
                                    <div className="relative mb-12">
                                        <div className="absolute inset-0 bg-[#F6CF4B] blur-3xl opacity-10 animate-pulse rounded-full" />
                                        <button
                                            onClick={startMatch}
                                            className="relative w-48 h-48 rounded-full bg-[#060608]/80 border border-white/10 flex flex-col items-center justify-center gap-4 hover:bg-[#060608]/90 hover:border-[#F6CF4B]/40 transition-all group backdrop-blur-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8),_inset_0_0_30px_rgba(255,255,255,0.02)]"
                                        >
                                            <Globe className="w-12 h-12 text-[#F6CF4B] group-hover:rotate-12 transition-transform" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#F6CF4B]">Enter Orbit</span>
                                        </button>
                                    </div>
                                    <p className="text-white/20 text-sm font-bold uppercase tracking-widest">Click to scan the network</p>
                                </motion.div>
                            ) : matching ? (
                                <motion.div
                                    key="matching"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex flex-col items-center text-center"
                                >
                                    <div className="relative w-64 h-64 mb-12">
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                            className="absolute inset-0 border-2 border-dashed border-[#F6CF4B]/20 rounded-full"
                                        />
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                            transition={{ duration: 1.5, repeat: Infinity }}
                                            className="absolute inset-12 border border-[#F6CF4B]/40 rounded-full flex items-center justify-center"
                                        >
                                            <Zap className="w-10 h-10 text-[#F6CF4B]" />
                                        </motion.div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Synchronizing Souls...</h3>
                                    <p className="text-white/40 text-sm uppercase tracking-widest animate-pulse">Scanning Cloud Intercessors</p>
                                </motion.div>
                            ) : (
                                <TiltCard>
                                    <motion.div style={{ transform: "translateZ(30px)" }} className="w-24 h-24 rounded-full bg-gradient-to-br from-[#F6CF4B]/20 to-[#F6CF4B]/5 border border-[#F6CF4B]/20 flex items-center justify-center mx-auto mb-8 drop-shadow-md">
                                        <Users className="w-10 h-10 text-[#F6CF4B]" />
                                    </motion.div>

                                    <motion.div style={{ transform: "translateZ(40px)" }} className="flex flex-col items-center">
                                        <div className="flex items-center justify-center gap-2 mb-2">
                                            <div className="w-2 h-2 rounded-full bg-[#F6CF4B]" />
                                            <span className="text-[#F6CF4B] text-xs font-bold uppercase tracking-widest">Active Match</span>
                                        </div>
                                        <h3 className="text-3xl font-bold text-white mb-2">{matched?.name}</h3>
                                        <p className="text-white/40 text-sm mb-6 flex items-center justify-center gap-2">
                                            <Globe className="w-3 h-3" /> {matched?.location}
                                        </p>
                                    </motion.div>

                                    <motion.p style={{ transform: "translateZ(20px)" }} className="text-white/60 text-base italic mb-8 font-[family-name:var(--font-inter)] leading-relaxed">
                                        &ldquo;{matched?.bio}&rdquo;
                                    </motion.p>

                                    <motion.div style={{ transform: "translateZ(30px)" }} className="flex flex-wrap justify-center gap-2 mb-10">
                                        {matched?.topics.map(t => (
                                            <span key={t} className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/80 text-[10px] font-bold uppercase tracking-widest">
                                                {t}
                                            </span>
                                        ))}
                                    </motion.div>

                                    <motion.div style={{ transform: "translateZ(50px)" }} className="flex flex-col gap-3 relative z-10 pointer-events-auto">
                                        <button className="h-14 bg-[#F6CF4B] text-black font-bold rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(246,207,75,0.3)] transition-all relative z-10 w-full">
                                            <MessageSquare className="w-5 h-5" /> Start Prayer Session
                                        </button>
                                        <button
                                            onClick={() => setMatched(null)}
                                            className="h-14 bg-white/[0.05] text-white/50 font-bold rounded-2xl hover:bg-white/[0.1] hover:text-white transition-all relative z-10 w-full"
                                        >
                                            Change Partner
                                        </button>
                                    </motion.div>
                                </TiltCard>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Features Grill */}
                    <div className="grid md:grid-cols-3 gap-8 mt-32">
                        {[
                            { icon: Shield, title: "Secure Room", desc: "Every prayer session is encrypted and peer-moderated." },
                            { icon: Heart, title: "Amen Pulse", desc: "Send silent signals of agreement during your session." },
                            { icon: Compass, title: "Guided Flow", desc: "Optional scripture prompts to help the conversation." },
                        ].map((feat, i) => (
                            <motion.div
                                key={feat.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center p-6"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-[#060608]/80 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/10 flex items-center justify-center mx-auto mb-6">
                                    <feat.icon className="w-6 h-6 text-[#F6CF4B]" />
                                </div>
                                <h4 className="text-white font-bold mb-2">{feat.title}</h4>
                                <p className="text-white/40 text-sm leading-relaxed">{feat.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
