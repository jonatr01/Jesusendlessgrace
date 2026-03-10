"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
    Sword, Shield, Crown, Star, Flame, Diamond, Lock, Check,
    PlayCircle, BookOpen, Clock, Heart, ArrowRight
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import Image from "next/image";

// Extended mock user stats
const mockUser = { hearts: 5, streak: 12, gems: 1450, level: 7 };

const CATEGORIES = [
    { title: "Foundations", desc: "Start your journey here. Master the basics of faith.", icon: BookOpen, count: 12, active: true },
    { title: "Deep Dive", desc: "Theology, prophetic history, and spiritual warfare.", icon: Sword, count: 24, active: false },
    { title: "Leadership", desc: "Equipping for pastoral care and shepherding.", icon: Crown, count: 8, active: false }
];

const CURRICULUM = [
    {
        id: "unit-1",
        title: "Unit 1: The Cosmic Beginning",
        description: "Creation, the Garden, and the first whisper of grace.",
        color: "#F6CF4B",
        bgImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
        levels: [
            { id: "1-1", title: "In the Beginning", status: "completed", stars: 3, position: "center" },
            { id: "1-2", title: "Let There Be Light", status: "completed", stars: 2, position: "left" },
            { id: "1-3", title: "The Breath of Life", status: "unlocked", stars: 0, position: "right" },
            { id: "1-4", title: "The Two Trees", status: "locked", position: "center" },
            { id: "1-chest", type: "chest", status: "locked", position: "center" },
        ]
    },
    {
        id: "unit-2",
        title: "Unit 2: The Fall & The Promise",
        description: "Understanding sin and the prophecy of the seed.",
        color: "#FFFFFF",
        bgImage: "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&q=80&w=800",
        levels: [
            { id: "2-1", title: "The Serpent's Lie", status: "locked", position: "center" },
            { id: "2-2", title: "Exile", status: "locked", position: "left" },
            { id: "2-3", title: "The First Sacrifice", status: "locked", position: "center" },
        ]
    }
];

export default function LearnPage() {
    const { t } = useLanguage();

    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] overflow-hidden cinematic-grain">
            <Navbar />

            {/* ═══════════════════════════
                BATTLE STATS BAR (STICKY)
            ═══════════════════════════ */}
            <div className="sticky top-0 z-50 bg-[#09090B]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex gap-6 md:gap-12">
                        <div className="flex items-center gap-2 group cursor-help">
                            <Heart className="w-5 h-5 text-white fill-white group-hover:scale-110 transition-transform" />
                            <span className="font-bold text-white">{mockUser.hearts}</span>
                        </div>
                        <div className="flex items-center gap-2 group cursor-help">
                            <Flame className="w-5 h-5 text-[#F6CF4B] fill-[#F6CF4B] group-hover:scale-110 transition-transform" />
                            <span className="font-bold text-white">{mockUser.streak}</span>
                            <span className="text-[10px] uppercase text-white/30 hidden md:block">Day Streak</span>
                        </div>
                        <div className="flex items-center gap-2 group cursor-help">
                            <Diamond className="w-5 h-5 text-[#F6CF4B] fill-[#F6CF4B] group-hover:scale-110 transition-transform" />
                            <span className="font-bold text-white">{mockUser.gems}</span>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/40">
                        Level {mockUser.level} Initiated
                    </div>
                </div>
            </div>

            {/* ═══════════════════════════
                CINEMATIC HERO
            ═══════════════════════════ */}
            <section ref={heroRef} className="relative min-h-[60vh] flex items-center justify-center overflow-hidden border-b border-white/[0.05]">
                <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
                    <Image
                        src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=2000"
                        alt="The Library of Truth"
                        fill
                        className="object-cover opacity-[0.2] brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(246,207,75,0.1)_0%,_transparent_60%)]" />
                </motion.div>

                <motion.div
                    className="max-w-4xl mx-auto px-6 relative z-10 text-center mt-10"
                    style={{ opacity: heroOpacity }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md"
                    >
                        <BookOpen className="w-4 h-4 text-[#F6CF4B]" />
                        <span className="text-white/70 text-[10px] font-bold uppercase tracking-[0.3em]">Grace Academy</span>
                    </motion.div>

                    <h1 className="typo-display-1 text-white mb-6">
                        Master the <span className="italic text-[#F6CF4B]">Word</span>
                    </h1>
                    <p className="typo-body text-white/60 max-w-xl mx-auto mb-10">
                        Embark on a gamified, deep-dive journey through Scripture. Earn grace points, maintain your streak, and unlock the mysteries of faith.
                    </p>
                </motion.div>
            </section>

            <main className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-12 gap-16 relative z-20">
                {/* ═══════════════════════════
                    LEFT SIDEBAR: CATEGORIES & PROGRESS
                ═══════════════════════════ */}
                <div className="lg:col-span-4 space-y-12">
                    {/* Path Selector */}
                    <div className="space-y-4">
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#F6CF4B] mb-6">Learning Paths</h3>
                        {CATEGORIES.map((cat, i) => (
                            <button
                                key={i}
                                className={`w-full text-left p-6 rounded-3xl border transition-all duration-500 group ${cat.active
                                        ? "bg-[#060608]/90 backdrop-blur-3xl border-[#F6CF4B]/40 shadow-[0_20px_60px_rgba(246,207,75,0.15),_inset_0_0_30px_rgba(255,255,255,0.02)]"
                                        : "bg-[#060608]/60 backdrop-blur-2xl border-white/10 hover:bg-[#060608]/80 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat.active ? "bg-[#F6CF4B]/10 text-[#F6CF4B]" : "bg-white/5 text-white/30"}`}>
                                        <cat.icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest">{cat.count} Lessons</span>
                                </div>
                                <h4 className={`text-lg font-bold mb-2 font-[family-name:var(--font-playfair)] ${cat.active ? "text-white" : "text-white/60"}`}>{cat.title}</h4>
                                <p className="text-sm text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">{cat.desc}</p>
                            </button>
                        ))}
                    </div>

                    {/* Featured Video / Daily Devotion */}
                    <div className="p-8 rounded-[2.5rem] relative overflow-hidden group cursor-pointer border border-white/10 bg-[#060608]/90 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)]">
                        <Image
                            src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=600"
                            alt="Daily Devotional"
                            fill
                            className="object-cover opacity-30 group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                        <div className="relative z-10 flex flex-col h-full min-h-[250px] justify-between">
                            <span className="inline-block px-3 py-1 bg-[#F6CF4B] text-black text-[9px] font-black uppercase tracking-widest self-start rounded-md">Daily Drop</span>
                            <div>
                                <h4 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-white mb-2">The Architecture of Hope</h4>
                                <p className="text-[11px] uppercase tracking-widest text-[#F6CF4B] flex items-center gap-2">
                                    <PlayCircle className="w-4 h-4" /> 12 Min Watch
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ═══════════════════════════
                    RIGHT MAIN: INTERACTIVE TIMELINE
                ═══════════════════════════ */}
                <div className="lg:col-span-8">
                    <h3 className="text-2xl font-bold text-white mb-12 font-[family-name:var(--font-playfair)]">Foundations Curriculum</h3>

                    <div className="space-y-32">
                        {CURRICULUM.map((unit, uIdx) => (
                            <div key={unit.id} className="relative">
                                {/* Unit Header */}
                                <div className="mb-20 text-center relative z-10 p-10 rounded-[3rem] border border-white/[0.05] overflow-hidden">
                                    <div className="absolute inset-0 opacity-20">
                                        <Image src={unit.bgImage} alt={unit.title} fill className="object-cover blur-sm" />
                                        <div className="absolute inset-0 bg-black/50" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-white mb-3 font-[family-name:var(--font-playfair)] relative z-10 shadow-black/50" style={{ color: unit.color }}>{unit.title}</h2>
                                    <p className="text-white/70 text-sm max-w-md mx-auto relative z-10">{unit.description}</p>
                                </div>

                                {/* Nodes Container */}
                                <div className="flex flex-col items-center gap-10 relative">
                                    {unit.levels.map((level, index) => {
                                        const isUnlocked = level.status === "unlocked" || level.status === "completed";
                                        const isCompleted = level.status === "completed";
                                        const isChest = level.type === "chest";
                                        const xOffset = level.position === "left" ? -80 : level.position === "right" ? 80 : 0;

                                        return (
                                            <div key={level.id} className="relative group w-full flex justify-center">

                                                {/* Connecting SVG Path (simplified via straight lines) */}
                                                {index < unit.levels.length - 1 && (
                                                    <div
                                                        className="absolute top-1/2 left-1/2 w-2 -z-10 origin-top opacity-30"
                                                        style={{
                                                            height: "120px",
                                                            transform: `translateX(-50%) rotate(${level.position === "center" && unit.levels[index + 1].position === "left" ? "25deg" :
                                                                    level.position === "center" && unit.levels[index + 1].position === "right" ? "-25deg" :
                                                                        level.position === "left" && unit.levels[index + 1].position === "center" ? "-25deg" :
                                                                            level.position === "right" && unit.levels[index + 1].position === "center" ? "25deg" : "0deg"
                                                                })`,
                                                            backgroundColor: isCompleted ? unit.color : "white"
                                                        }}
                                                    />
                                                )}

                                                {/* Node */}
                                                <Link
                                                    href={isUnlocked ? `/learn/lesson/${level.id}` : "#"}
                                                    className={`relative block ${!isUnlocked ? "pointer-events-none opacity-40 grayscale" : ""}`}
                                                    style={{ transform: `translateX(${xOffset}px)` }}
                                                >
                                                    <motion.div
                                                        whileHover={isUnlocked ? { scale: 1.1, y: -5 } : {}}
                                                        whileTap={isUnlocked ? { scale: 0.95 } : {}}
                                                        className={`w-28 h-28 rounded-full flex flex-col items-center justify-center border-b-[6px] transition-all relative z-10
                                                            ${isChest ? "bg-[#1A1A24] border-[#111118]" :
                                                                isCompleted ? "bg-[#F6CF4B] border-[#F6CF4B] text-black" :
                                                                    isUnlocked ? "bg-[#F6CF4B]/20 border-[#F6CF4B]/40 text-[#F6CF4B] backdrop-blur-md" :
                                                                        "bg-white/5 border-white/10"
                                                            }`}
                                                    >
                                                        {isChest ? (
                                                            <Diamond className="w-10 h-10 text-white fill-white" />
                                                        ) : isCompleted ? (
                                                            <Check className="w-12 h-12 stroke-[3]" />
                                                        ) : isUnlocked ? (
                                                            <Star className="w-10 h-10 fill-current opacity-50" />
                                                        ) : (
                                                            <Lock className="w-8 h-8 text-white/30" />
                                                        )}

                                                        {/* Optional Stars underneath icon inside node */}
                                                        {isCompleted && level.stars! > 0 && !isChest && (
                                                            <div className="flex gap-1 mt-1">
                                                                {[...Array(3)].map((_, i) => (
                                                                    <Star key={i} className={`w-3 h-3 ${i < level.stars! ? "fill-black" : "fill-black/20"} text-transparent`} />
                                                                ))}
                                                            </div>
                                                        )}
                                                    </motion.div>

                                                    {/* Tooltip Title Array */}
                                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 text-center w-48 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <div className="text-[11px] font-bold uppercase tracking-widest text-white bg-black/80 backdrop-blur-xl px-4 py-2 rounded-xl border border-white/10 shadow-2xl">
                                                            {level.title || "Bonus Chest"}
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* ═══════════════════════════
                LATEST VIDEO RESOURCES GRID
            ═══════════════════════════ */}
            <section className="py-24 bg-white/[0.01] border-t border-white/[0.04]">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-2">Masterclasses</h2>
                            <p className="text-white/40 text-sm uppercase tracking-widest font-bold">Deep dives from global leaders</p>
                        </div>
                        <Link href="/resources" className="text-[#F6CF4B] text-[10px] font-bold uppercase tracking-widest hover:underline flex items-center gap-2">
                            View Archive <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="aspect-video bg-[#060608]/80 backdrop-blur-2xl rounded-[2rem] relative overflow-hidden mb-6 border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] group-hover:shadow-[0_20px_50px_rgba(246,207,75,0.1)] transition-all">
                                    <Image
                                        src={`https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800&random=${i}`}
                                        alt="Thumbnail"
                                        fill
                                        className="object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-16 h-16 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-[#F6CF4B] group-hover:border-[#F6CF4B] group-hover:text-black transition-all">
                                            <PlayCircle className="w-8 h-8 opacity-80 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </div>
                                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/80 backdrop-blur-md rounded-md text-[10px] font-bold text-white tracking-widest">
                                        45:20
                                    </div>
                                </div>
                                <h4 className="text-lg font-bold text-white mb-2">The Theology of Awakening Pt {i}</h4>
                                <p className="text-white/40 text-sm">Pastor David • 12k views</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
