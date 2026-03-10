"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowRight, BookOpen, Calendar, Compass, Star, ChevronRight,
    Play, Clock, Heart, ChevronDown, Droplets, Sun, Wind, Sparkles, Quote, Trophy,
    Users, Shield, Globe, X
} from "lucide-react";
import { Navbar, Footer } from "@/components/layout";
import DivineGuide from "@/components/portal/DivineGuide";
import { useLanguage } from "@/context/LanguageContext";
import { useEffect, useCallback } from "react";
import "./grow.css";

/* ─── Data ─── */
const FEATURED_PLANS = [
    {
        title: "7 Days of Prayer",
        desc: "Learn to talk with God through Scripture and silence. Transform your prayer life from a ritual into conversation.",
        duration: "7 Days",
        color: "from-[#F6CF4B]/20 to-transparent",
        borderColor: "hover:border-[#F6CF4B]/30",
        icon: Sparkles,
        lessons: 7,
        slug: "7-days-prayer",
    },
    {
        title: "The Gospel of John",
        desc: "Walk with Jesus through the eyes of His beloved disciple. The most beautiful book ever written.",
        duration: "21 Days",
        color: "from-[#F6CF4B]/20 to-transparent",
        borderColor: "hover:border-[#F6CF4B]/30",
        icon: BookOpen,
        lessons: 21,
        slug: "gospel-john",
    },
    {
        title: "Finding Peace",
        desc: "Biblical wisdom for overcoming anxiety and fear. More than 50 verses on God's peace, explored deeply.",
        duration: "14 Days",
        color: "from-white/20 to-transparent",
        borderColor: "hover:border-white/30",
        icon: Wind,
        lessons: 14,
        slug: "finding-peace",
    },
    {
        title: "New Believer's Path",
        desc: "Just made a decision? This 40-day plan walks you gently into your new life with Jesus.",
        duration: "40 Days",
        color: "from-white/10 to-transparent",
        borderColor: "hover:border-white/20",
        icon: Sun,
        lessons: 40,
        slug: "new-believers",
    },
    {
        title: "Psalms: Heart Cries",
        desc: "Ancient prayers for modern struggles. Walk through 30 of the most powerful Psalms with reflection guides.",
        duration: "30 Days",
        color: "from-[#E5C07B]/20 to-transparent",
        borderColor: "hover:border-[#E5C07B]/30",
        icon: Droplets,
        lessons: 30,
        slug: "psalms-heart-cries",
    },
    {
        title: "The Lord's Prayer",
        desc: "Jesus taught us how to pray. Seven layers of the most profound prayer in history, unpacked.",
        duration: "7 Days",
        color: "from-[#F6CF4B]/10 to-transparent",
        borderColor: "hover:border-[#F6CF4B]/20",
        icon: Star,
        lessons: 7,
        slug: "lords-prayer",
    },
];

const TOPICS = [
    { name: "First Steps", count: 24, color: "text-[#F6CF4B]" },
    { name: "Prayer", count: 18, color: "text-[#F6CF4B]" },
    { name: "Scripture", count: 15, color: "text-white" },
    { name: "Identity", count: 12, color: "text-white/80" },
    { name: "Purpose", count: 10, color: "text-[#E5C07B]" },
    { name: "Culture", count: 8, color: "text-white/60" },
    { name: "Family", count: 21, color: "text-[#F6CF4B]" },
    { name: "Safety", count: 14, color: "text-white/90" },
];

const TREK_DAYS = [
    { day: 1, title: "The New Breath", desc: "Your first steps into grace.", icon: Sparkles, color: "#F6CF4B" },
    { day: 7, title: "The Secret Room", desc: "Establishing a prayer life in private.", icon: Heart, color: "#FFFFFF" },
    { day: 14, title: "The Living Word", desc: "How to hear God through the Bible.", icon: BookOpen, color: "#F6CF4B" },
    { day: 21, title: "The Family of God", desc: "Finding community and brothers.", icon: Users, color: "#E2E8F0" },
    { day: 30, title: "The Trials of Light", desc: "Handling pushback with love.", icon: Shield, color: "#E5C07B" },
    { day: 40, title: "The Living Mission", desc: "Becoming a light to others.", icon: Globe, color: "#FFFFFF" },
];

const DEVOTIONAL = {
    title: "The Peace That Passes Understanding",
    date: "Today",
    verse: "Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God.",
    ref: "Philippians 4:6",
    body: "Anxiety is not a sign of faithlessness — it is a signal to pray. Paul doesn't say 'don't feel anxious'; he says 'when anxiety comes, bring it to God immediately.' The peace Christ offers doesn't arrive because circumstances change; it arrives because He Himself stands in between you and whatever threatens you.",
};

/* ─── Main Page ─── */
export default function GrowPage() {
    const { t } = useLanguage();
    const [expandedDevotional, setExpandedDevotional] = useState(false);
    const [meditationMode, setMeditationMode] = useState(false);
    const [soulState, setSoulState] = useState({ color: "#F6CF4B", secondary: "#F6CF4B", name: "Radiant Grace" });

    useEffect(() => {
        const updateSoulState = () => {
            const mood = localStorage.getItem("divine_mood") || "peace";
            const states: Record<string, any> = {
                peace: { color: "#F6CF4B", secondary: "#FFFFFF", name: "Perpetual Peace" },
                grace: { color: "#F6CF4B", secondary: "#F6CF4B", name: "Radiant Grace" },
                rest: { color: "#FFFFFF", secondary: "#E2E8F0", name: "Seeking Rest" },
                strength: { color: "#F6CF4B", secondary: "#E5C07B", name: "Inner Strength" },
                wonder: { color: "#E5C07B", secondary: "#FFFFFF", name: "Sacred Wonder" }
            };
            setSoulState(states[mood] || states.peace);
        };

        updateSoulState();
        window.addEventListener("storage", updateSoulState);
        return () => window.removeEventListener("storage", updateSoulState);
    }, []);

    return (
        <>
            <Navbar />
            <main className="overflow-hidden bg-[#09090B] cinematic-grain relative">

                {/* ═══════════════════════════
                    HERO
                ═══════════════════════════ */}
                <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0">
                        <Image
                            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=2000" // Sunlight through forest trees
                            alt="Deep Roots"
                            fill
                            className="object-cover opacity-20 brightness-[0.3]"
                            priority
                        />
                        <div className="absolute inset-0 bg-[#09090B]" />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_60%_at_50%_10%,_rgba(246,207,75,0.07)_0%,_transparent_60%)]" />
                        {/* Grid pattern */}
                        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.8)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.8)_1px,_transparent_1px)] bg-[length:60px_60px]" />
                        {/* Floating orbs */}
                        {[
                            { x: "15%", y: "25%", s: 200, d: 9 },
                            { x: "75%", y: "15%", s: 280, d: 12 },
                            { x: "60%", y: "65%", s: 180, d: 10 },
                        ].map((orb, i) => (
                            <motion.div
                                key={i}
                                initial={{ x: orb.x, y: orb.y, scale: orb.s / 200 }}
                                className="absolute rounded-full pointer-events-none bg-[radial-gradient(circle,_rgba(255,220,0,0.07)_0%,_transparent_70%)] w-64 h-64"
                                animate={{ y: [0, -30, 0], opacity: [0.3, 0.7, 0.3] }}
                                transition={{ duration: orb.d, delay: i, repeat: Infinity, ease: "easeInOut" }}
                            />
                        ))}
                    </div>

                    <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F6CF4B]/20 bg-[#F6CF4B]/5 mb-10"
                        >
                            <BookOpen className="w-3.5 h-3.5 text-[#F6CF4B]" />
                            <span className="text-[#F6CF4B] text-xs uppercase tracking-[0.25em] font-bold">Spiritual Growth · Reading Plans · Devotionals</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="typo-display-1 text-white mb-8"
                        >
                            Deepen Your<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#F6CF4B] to-[#F6CF4B]">Roots</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.5 }}
                            className="text-white/60 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed mb-14 font-[family-name:var(--font-inter)]"
                        >
                            Faith isn&apos;t a destination — it&apos;s a journey. Explore devotionals, reading plans, and resources to know God more deeply, day by day.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.7 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <Link href="/grow/academy" className="btn-gold h-16 px-10 rounded-full">
                                <Trophy className="w-5 h-5" />
                                Enter Academy
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <a href="#plans" className="btn-glass h-16 px-10 rounded-full">
                                <BookOpen className="w-5 h-5 text-[#F6CF4B]" />
                                Browse Plans
                            </a>
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    40-DAY JOURNEY TREK
                ═══════════════════════════ */}
                <section className="grow-journey-container bg-black/40 border-y border-white/5 relative">
                    <div className="max-w-6xl mx-auto px-6 relative">
                        <div className="text-center mb-24">
                            <motion.h2
                                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                                className="typo-display-1 text-white mb-8 uppercase"
                            >
                                {t.bible.trek_title.split(" ")[0]} <motion.span animate={{ color: soulState.color }}>{t.bible.trek_title.split(" ")[1]}</motion.span>
                            </motion.h2>
                            <p className="text-white/40 text-xl max-w-2xl mx-auto italic font-[family-name:var(--font-playfair)]">
                                {t.bible.trek_subtitle}
                            </p>
                        </div>

                        <div className="relative py-20 flex flex-col md:flex-row justify-between items-center gap-12 md:gap-4 lg:px-12">
                            {/* Cinematic Glow Thread (SVG) */}
                            <svg className="journey-trail-svg hidden md:block" viewBox="0 0 1200 400" fill="none">
                                {/* Background Thread */}
                                <path
                                    d="M 100,200 Q 300,50 600,200 T 1100,200"
                                    stroke="white"
                                    strokeOpacity="0.05"
                                    strokeWidth="2"
                                />
                                {/* Glow Thread Layer 1 */}
                                <motion.path
                                    d="M 100,200 Q 300,50 600,200 T 1100,200"
                                    stroke={soulState.color}
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    whileInView={{ pathLength: 0.35, opacity: 0.2 }}
                                    transition={{ duration: 2.5, ease: "easeInOut" }}
                                    className="blur-[2px]"
                                />
                                {/* Core Bioluminescent Thread */}
                                <motion.path
                                    d="M 100,200 Q 300,50 600,200 T 1100,200"
                                    stroke={soulState.color}
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    initial={{ pathLength: 0 }}
                                    whileInView={{ pathLength: 0.35 }}
                                    transition={{ duration: 2, ease: "easeInOut" }}
                                />
                                {/* Particle Energy Pulse */}
                                <motion.circle
                                    r="3"
                                    fill={soulState.color}
                                    animate={{
                                        offsetDistance: ["0%", "100%"],
                                        opacity: [0, 1, 0]
                                    }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                    className="shadow-[0_0_15px_white] [offset-path:path('M_100,200_Q_300,50_600,200_T_1100,200')]"
                                />
                            </svg>

                            {TREK_DAYS.map((node, i) => {
                                const Icon = node.icon;
                                return (
                                    <motion.div
                                        key={node.day}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.15, type: "spring", stiffness: 100 }}
                                        className="relative group z-10"
                                    >
                                        <motion.div
                                            className={`trek-node transition-all duration-700 ${i === 0 ? 'active' : 'opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100'}`}
                                            animate={{
                                                borderColor: i === 0 ? soulState.color : "rgba(255,255,255,0.1)",
                                                boxShadow: i === 0 ? `0 0 30px ${soulState.color}33` : "none"
                                            }}
                                        >
                                            <motion.div animate={{ color: i === 0 ? soulState.color : "white" }}>
                                                <Icon className="w-6 h-6" />
                                            </motion.div>

                                            {/* Grace Pulse Ring */}
                                            {i === 0 && (
                                                <motion.div
                                                    animate={{ scale: [1, 1.8], opacity: [0.5, 0], borderColor: soulState.color }}
                                                    transition={{ duration: 2, repeat: Infinity }}
                                                    className="absolute inset-0 rounded-full border pointer-events-none"
                                                />
                                            )}

                                            <div className="trek-node-label -top-8 text-[9px] font-black uppercase tracking-[0.2em]">{t.dashboard.label_recently.split(" ")[0]} {node.day}</div>

                                            {/* Hover Detail Expansion */}
                                            <div className="trek-node-content -bottom-28 left-1/2 -translate-x-1/2 text-center w-48 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                                                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
                                                    <h4 className="text-white font-black text-[10px] uppercase tracking-widest mb-1">{node.title}</h4>
                                                    <p className="text-white/40 text-[10px] leading-relaxed italic">{node.desc}</p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    TODAY'S DEVOTIONAL (CINEMATIC)
                ═══════════════════════════ */}
                <section id="devotional" className="py-32 relative overflow-hidden">
                    {/* Meditation Mode Overlay */}
                    <AnimatePresence>
                        {meditationMode && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-[2000] bg-[#09090B] flex flex-col items-center justify-center p-6 md:p-12 overflow-y-auto"
                            >
                                {/* Atmospheric Layer */}
                                <div className="absolute inset-0 pointer-events-none">
                                    <motion.div
                                        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
                                        transition={{ duration: 15, repeat: Infinity }}
                                        className="absolute inset-0"
                                    >
                                        <Image
                                            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=2000"
                                            alt="Meditation Atmosphere"
                                            fill
                                            className="object-cover blur-[10px] grayscale"
                                        />
                                    </motion.div>
                                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                                    <motion.div
                                        animate={{ backgroundColor: `${soulState.color}15` }}
                                        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_currentcolor,_transparent_70%)]"
                                    />
                                </div>

                                {/* Close Button */}
                                <button
                                    onClick={() => setMeditationMode(false)}
                                    aria-label="Close Meditation Mode"
                                    className="fixed top-8 right-8 w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/30 hover:text-white transition-all z-50 group"
                                >
                                    <X className="w-6 h-6 rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                                </button>

                                <div className="max-w-4xl w-full relative z-10 py-24 px-4 text-center">
                                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
                                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
                                            <div className="w-2 h-2 rounded-full bg-[#F6CF4B] animate-pulse" />
                                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">{t.bible.label_meditation_mode}</span>
                                        </div>
                                        <h2 className="typo-display-1 text-white mb-6 italic">
                                            {DEVOTIONAL.title}
                                        </h2>
                                        <p className="text-[#F6CF4B] font-black uppercase tracking-[0.5em] text-xs opacity-60">
                                            {DEVOTIONAL.ref}
                                        </p>
                                    </motion.div>

                                    <div className="space-y-12 mb-24">
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.5 }}
                                            className="text-2xl md:text-5xl text-white/90 leading-[1.3] font-[family-name:var(--font-playfair)] italic"
                                        >
                                            &ldquo;{DEVOTIONAL.verse}&rdquo;
                                        </motion.p>

                                        <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto" />

                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.8 }}
                                            className="text-xl md:text-3xl text-white/60 leading-relaxed font-[family-name:var(--font-inter)] max-w-3xl mx-auto"
                                        >
                                            {DEVOTIONAL.body}
                                        </motion.p>
                                    </div>

                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 1.2 }}
                                        className="flex flex-col items-center gap-6"
                                    >
                                        <div className="flex gap-2 items-end h-8">
                                            {[1, 2, 3, 4, 3, 2, 1].map((lvl, i) => (
                                                <motion.div
                                                    key={i}
                                                    animate={{ height: ["40%", "100%", "40%"] }}
                                                    transition={{ duration: 2 + i * 0.2, repeat: Infinity }}
                                                    className="w-1 bg-[#F6CF4B]/40 rounded-full"
                                                />
                                            ))}
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/30">{t.bible.label_soul_resonance}</span>
                                    </motion.div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="max-w-6xl mx-auto px-6 relative z-10">
                        <div className="daily-bread-card p-12 md:p-20 shadow-2xl relative overflow-hidden ring-1 ring-white/5">
                            {/* Soul Synced Background Glow */}
                            <div className="absolute inset-0 pointer-events-none opacity-20">
                                <motion.div
                                    animate={{ color: soulState.color }}
                                    className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_currentcolor,_transparent_60%)]"
                                />
                            </div>

                            <div className="daily-bread-bg" />

                            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
                                <motion.div
                                    initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }} transition={{ duration: 0.8 }}
                                >
                                    <div className="flex items-center gap-4 mb-10">
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5">
                                            <motion.div animate={{ color: soulState.color }}>
                                                <Star className="w-6 h-6" />
                                            </motion.div>
                                        </div>
                                        <motion.div
                                            animate={{ color: soulState.color }}
                                            className="text-[10px] font-black uppercase tracking-[0.4em]"
                                        >
                                            {t.dashboard.label_recently.split(" ")[0]} Bread
                                        </motion.div>
                                    </div>

                                    <h2 className="typo-display-1 text-white mb-10">
                                        {DEVOTIONAL.title}
                                    </h2>

                                    <motion.div
                                        animate={{ borderLeftColor: `${soulState.color}44` }}
                                        className="devotional-verse-box border-l-2 pl-8"
                                    >
                                        <p className="text-xl md:text-3xl leading-relaxed italic font-[family-name:var(--font-playfair)]">&ldquo;{DEVOTIONAL.verse}&rdquo;</p>
                                        <motion.p
                                            animate={{ color: soulState.color }}
                                            className="text-sm font-black tracking-widest mt-8 opacity-40"
                                        >
                                            — {DEVOTIONAL.ref}
                                        </motion.p>
                                    </motion.div>

                                    <AnimatePresence>
                                        {expandedDevotional && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="mb-10 overflow-hidden"
                                            >
                                                <p className="devotional-typography text-white/50 text-lg md:text-xl leading-relaxed mt-10">
                                                    {DEVOTIONAL.body}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div className="flex flex-wrap gap-4 mt-12">
                                        <button
                                            onClick={() => setExpandedDevotional(v => !v)}
                                            className="h-16 px-10 bg-white/[0.05] text-white font-bold text-sm uppercase tracking-widest rounded-3xl hover:bg-white/[0.1] transition-all border border-white/10 flex items-center gap-3"
                                        >
                                            {expandedDevotional ? t.bible.btn_unfold : t.bible.btn_unfold}
                                            <ChevronDown className={`w-5 h-5 transition-transform ${expandedDevotional ? "rotate-180" : ""}`} />
                                        </button>
                                        <motion.button
                                            onClick={() => setMeditationMode(true)}
                                            animate={{ backgroundColor: soulState.color, boxShadow: `0 0 50px ${soulState.color}33` }}
                                            className="h-16 px-10 text-black font-black text-sm uppercase tracking-widest rounded-3xl transition-all flex items-center gap-3 group relative overflow-hidden"
                                        >
                                            <Play className="w-5 h-5 fill-current" />
                                            {t.bible.btn_meditate}
                                            <motion.div
                                                animate={{ x: ["-100%", "100%"] }}
                                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                            />
                                        </motion.button>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }} transition={{ duration: 1 }}
                                    className="relative aspect-square md:aspect-[4/5] rounded-[4rem] overflow-hidden group shadow-2xl border border-white/5"
                                >
                                    <Image
                                        src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=1000"
                                        alt="Peace"
                                        fill
                                        className="object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[4s]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />
                                    <div className="absolute bottom-12 left-12 p-8">
                                        <motion.div animate={{ color: soulState.color }}>
                                            <Quote className="w-16 h-16 mb-8 opacity-20" />
                                        </motion.div>
                                        <p className="text-3xl md:text-5xl font-black text-white leading-none tracking-tighter uppercase italic">
                                            {t.bible.label_perpetual_peace.split(" ")[0]}<br />
                                            <motion.span animate={{ color: soulState.color }}>{t.bible.label_perpetual_peace.split(" ")[1]}</motion.span>
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    READING PLANS
                ═══════════════════════════ */}
                <section id="plans" className="py-24 md:py-32">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
                            <div>
                                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-[#F6CF4B] text-xs uppercase tracking-[0.25em] font-bold mb-3">Reading Plans</motion.p>
                                <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-5xl text-white font-bold tracking-tight">
                                    Guided Journeys<br /><span className="text-white/30">Through Scripture</span>
                                </motion.h2>
                            </div>
                            <Link href="/grow/plans" className="shrink-0 inline-flex items-center gap-2 h-12 px-7 border border-white/10 text-white/70 font-semibold text-sm rounded-full hover:bg-white/[0.05] hover:text-white transition-all">
                                View All Plans <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {FEATURED_PLANS.map((plan, i) => {
                                const Icon = plan.icon;
                                return (
                                    <motion.div
                                        key={plan.slug}
                                        initial={{ opacity: 0, y: 28 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.07, duration: 0.7 }}
                                    >
                                        <Link href={`/grow/plans/${plan.slug}`} className={`group flex flex-col h-full rounded-2xl overflow-hidden border border-white/[0.07] bg-white/[0.02] ${plan.borderColor} hover:bg-white/[0.04] transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,0,0,0.3)]`}>
                                            {/* Card Header */}
                                            <div className={`p-8 pb-6 bg-gradient-to-br ${plan.color}`}>
                                                <div className="flex items-start justify-between mb-6">
                                                    <div className="w-12 h-12 rounded-xl bg-black/20 border border-white/10 flex items-center justify-center">
                                                        <Icon className="w-5 h-5 text-white/80" />
                                                    </div>
                                                    <span className="text-xs font-bold uppercase tracking-wider text-white/50 bg-black/20 px-3 py-1.5 rounded-full">
                                                        {plan.duration}
                                                    </span>
                                                </div>
                                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#F6CF4B] transition-colors duration-300">{plan.title}</h3>
                                            </div>
                                            {/* Card Body */}
                                            <div className="p-8 pt-5 flex flex-col flex-1">
                                                <p className="text-white/55 text-sm leading-relaxed flex-1 font-[family-name:var(--font-inter)]">{plan.desc}</p>
                                                <div className="flex items-center justify-between mt-6 pt-5 border-t border-white/[0.06]">
                                                    <div className="flex items-center gap-1.5 text-white/40 text-xs">
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        <span>{plan.lessons} lessons</span>
                                                    </div>
                                                    <div className="flex items-center gap-1 text-[#F6CF4B] text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                                                        Start <ChevronRight className="w-3.5 h-3.5" />
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    REFLECTION PROMPTS
                ═══════════════════════════ */}
                <section className="py-24 md:py-32 bg-white/[0.01]">
                    <div className="max-w-4xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-[#F6CF4B] text-xs uppercase tracking-[0.25em] font-bold mb-3">Soul Reflection</motion.p>
                            <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)]">A Space for Your Thoughts</motion.h2>
                            <p className="text-white/40 text-lg font-[family-name:var(--font-inter)]">Journaling is a conversation with your soul. Your reflections are saved locally to your device.</p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="p-10 md:p-16 rounded-[3rem] bg-white/[0.02] border border-white/[0.05] relative overflow-hidden group shadow-2xl"
                        >
                            <div className="absolute top-0 right-0 p-8">
                                <Quote className="w-12 h-12 text-[#F6CF4B]/10" />
                            </div>

                            <label htmlFor="reflection" className="block text-white/60 text-sm font-bold uppercase tracking-widest mb-6">Today&apos;s Prompt: Where did you see Grace today?</label>

                            <textarea
                                id="reflection"
                                className="w-full h-48 bg-transparent border-none text-white text-xl md:text-2xl font-[family-name:var(--font-playfair)] italic placeholder:text-white/10 focus:ring-0 resize-none p-0"
                                placeholder="Start typing your heart..."
                                onChange={(e) => {
                                    if (typeof window !== "undefined") {
                                        localStorage.setItem("grace_reflection", e.target.value);
                                    }
                                }}
                                defaultValue={typeof window !== "undefined" ? localStorage.getItem("grace_reflection") || "" : ""}
                            />

                            <div className="mt-8 pt-8 border-t border-white/[0.05] flex items-center justify-between">
                                <div className="text-white/20 text-xs font-bold uppercase tracking-widest">
                                    Private & Local
                                </div>
                                <div className="flex items-center gap-2 text-[#F6CF4B] text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                                    Saved Autmagically <Sparkles className="w-4 h-4" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    TOPICS
                ═══════════════════════════ */}
                <section className="py-24 border-t border-white/[0.05] bg-white/[0.01]">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-[#F6CF4B] text-xs uppercase tracking-[0.25em] font-bold mb-3">Explore by Topic</motion.p>
                            <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl font-bold text-white">Find Content for Where You Are</motion.h2>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {TOPICS.map((topic, i) => (
                                <motion.div key={topic.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                                    <Link href={`/grow/topics/${topic.name.toLowerCase()}`} className="group flex flex-col items-center justify-center p-7 bg-white/[0.02] border border-white/[0.06] rounded-2xl hover:bg-white/[0.06] hover:border-white/[0.12] transition-all duration-300 h-32 text-center">
                                        <Compass className={`w-6 h-6 mb-3 group-hover:${topic.color} transition-colors duration-300 text-white/30 group-hover:text-current`} />
                                        <span className="text-white font-semibold text-sm mb-1">{topic.name}</span>
                                        <span className={`${topic.color} text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity`}>{topic.count} resources</span>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    CTA
                ═══════════════════════════ */}
                <section className="py-32 relative overflow-hidden text-center">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(246,207,75,0.07)_0%,_transparent_70%)]" />
                    <div className="max-w-3xl mx-auto px-6 relative z-10">
                        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <Star className="w-12 h-12 text-[#F6CF4B]/40 mx-auto mb-8 fill-current" />
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Start Your Journey Today</h2>
                            <p className="text-white/55 text-xl mb-12 leading-relaxed font-[family-name:var(--font-inter)]">
                                Growth happens one day at a time. Pick a plan, open a page, and let God meet you there.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link
                                    href="/gospel"
                                    className="group inline-flex items-center gap-3 h-16 px-12 bg-[#F6CF4B] text-black font-bold text-lg rounded-full hover:shadow-[0_0_60px_rgba(255,220,0,0.35)] hover:scale-105 transition-all duration-300"
                                >
                                    Begin Your Journey
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link href="/pray" className="inline-flex items-center gap-2 h-16 px-10 border border-white/10 text-white/75 font-semibold rounded-full hover:border-white/25 hover:text-white hover:bg-white/[0.04] transition-all duration-300">
                                    Join the Prayer Wall
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

            </main>
            <DivineGuide />
            <Footer />
        </>
    );
}
