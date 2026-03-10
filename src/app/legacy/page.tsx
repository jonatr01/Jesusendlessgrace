"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import {
    Scroll as ScrollIcon, History, Share2, Download, Sparkles,
    CheckCircle2, Heart, Star, ArrowRight, PlayCircle, Fingerprint,
    Feather, Quote, Leaf
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// A decorative cinematic effect
function CinematicDust() {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
            {/* Using an overlay image to fake dust particles */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] mix-blend-screen opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]" />
        </div>
    );
}

export default function LegacyPage() {
    const { t, language, dir } = useLanguage();

    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Animate a literal "scroll line" down the middle
    const scrollLineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    const LEGACY_ITEMS = [
        {
            year: "The Beginning",
            title: "First Steps into the Unknown",
            description: "A small group gathered in prayer to launch a vision of radical grace for the modern world.",
            type: "milestone",
            icon: Feather,
            image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=800"
        },
        {
            year: "2024",
            title: "The Digital Upper Room",
            description: "Establishing the secured networks that allowed believers in closed nations to connect, pray, and grow safely without fear of interception.",
            type: "achievement",
            icon: Fingerprint,
            image: "https://images.unsplash.com/photo-1516382799247-87df95d790b7?auto=format&fit=crop&q=80&w=800"
        },
        {
            year: "2025",
            title: "Global Ripple of Impact",
            description: "Crossing 100 nations. Resources localized into 15 heart languages. Over 1 million hours of documented prayer logged on the Altar platform.",
            type: "impact",
            icon: Heart,
            image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=800"
        },
        {
            year: "Present",
            title: "The Architecture of Awakening",
            description: "Building permanent physical and digital infrastructure to sustain a generation seeking authentic encounters with Al-Quddus.",
            type: "achievement",
            icon: Sparkles,
            image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&q=80&w=800"
        },
        {
            year: "Eternal",
            title: "The Prophetic Horizon",
            description: "We look forward not to building a monument, but a movement. A legacy written not in stone, but in transformed lives.",
            type: "prophetic",
            icon: History,
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"
        }
    ];

    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] cinematic-grain" dir={dir}>
            <Navbar />

            {/* ═══════════════════════════
                CINEMATIC HERO
            ═══════════════════════════ */}
            <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden border-b border-white/[0.05]">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1455390582262-044cdead27d8?auto=format&fit=crop&q=80&w=2400"
                        alt="Ancient Parchment or Paper"
                        fill
                        className="object-cover opacity-10 brightness-[0.2] grayscale"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(246,207,75,0.05)_0%,_transparent_60%)]" />
                    <CinematicDust />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-4xl mx-auto px-6 relative z-10 text-center mt-20"
                >
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 mb-10 backdrop-blur-md">
                        <ScrollIcon className="w-4 h-4 text-[#F6CF4B]" />
                        <span className="text-[#F6CF4B] text-[10px] font-bold uppercase tracking-[0.3em]">The Living History</span>
                    </div>

                    <h1 className="typo-display-1 text-white mb-8">
                        A Legacy Written in <br />
                        <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#F6CF4B] to-white">Grace.</span>
                    </h1>

                    <p className="text-white/50 text-xl font-[family-name:var(--font-playfair)] max-w-2xl mx-auto italic leading-relaxed">
                        "For we are His workmanship, created in Christ Jesus for good works, which God prepared beforehand, that we should walk in them."
                    </p>
                    <span className="inline-block mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#F6CF4B]">Ephesians 2:10</span>
                </motion.div>
            </section>

            {/* ═══════════════════════════
                INTERACTIVE TIMELINE SCROLL
            ═══════════════════════════ */}
            <main ref={containerRef} className="relative z-20 py-32">
                <div className="max-w-6xl mx-auto px-6 relative">

                    {/* The Golden Thread / Timeline Line */}
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/5 md:-translate-x-1/2 overflow-hidden rounded-full">
                        <motion.div
                            className="w-full bg-gradient-to-b from-transparent via-[#F6CF4B] to-[#F6CF4B] shadow-[0_0_20px_rgba(246,207,75,0.5)] origin-top"
                            style={{ height: scrollLineHeight }}
                        />
                    </div>

                    <div className="space-y-40">
                        {LEGACY_ITEMS.map((item, idx) => {
                            const isLeft = idx % 2 === 0;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true, margin: "-150px" }}
                                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                    className={`relative flex flex-col md:flex-row items-center w-full gap-8 md:gap-16 ${isLeft ? '' : 'md:flex-row-reverse'}`}
                                >
                                    {/* Timeline Node (Positioned explicitly for md view) */}
                                    <div className="absolute left-6 md:left-1/2 -ml-3 md:-ml-0 md:-translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 z-20">
                                        <div className="w-10 h-10 md:w-16 md:h-16 rounded-full bg-[#060608]/90 backdrop-blur-md border border-[#F6CF4B]/40 flex items-center justify-center text-[#F6CF4B] shadow-[0_0_60px_rgba(246,207,75,0.3)] md:group-hover:scale-110 md:group-hover:shadow-[0_0_80px_rgba(246,207,75,0.5)] transition-all duration-500">
                                            <item.icon className="w-4 h-4 md:w-6 md:h-6" />
                                        </div>
                                    </div>

                                    {/* Content Card */}
                                    <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isLeft ? 'md:pr-20 md:text-right' : 'md:pl-20 md:text-left'}`}>
                                        <div className="group relative">
                                            {/* Beautiful immersive card block */}
                                            <div className="p-8 md:p-12 rounded-[3rem] bg-[#060608]/80 backdrop-blur-3xl border border-white/10 hover:border-[#F6CF4B]/40 hover:bg-[#060608]/90 hover:shadow-[0_0_80px_rgba(246,207,75,0.15),_inset_0_0_30px_rgba(255,255,255,0.02)] transition-all duration-700 relative overflow-hidden">

                                                {/* Hover Background Image (Cinematic Fade) */}
                                                <div className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-1000 z-0">
                                                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                                                </div>

                                                <div className="relative z-10">
                                                    <span className="inline-block text-[11px] md:text-[14px] font-bold text-[#F6CF4B] font-[family-name:var(--font-playfair)] italic mb-4">
                                                        {item.year}
                                                    </span>
                                                    <h3 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6 leading-snug">
                                                        {item.title}
                                                    </h3>
                                                    <p className="text-sm md:text-base text-white/50 leading-relaxed font-[family-name:var(--font-inter)]">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Empty spacer for grid alignment */}
                                    <div className="hidden md:block w-1/2" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </main>

            {/* ═══════════════════════════
                PERSONAL LEGACY / DASHBOARD CROSS-LINK
            ═══════════════════════════ */}
            <section className="py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="p-10 md:p-20 rounded-[4rem] bg-[#060608]/90 backdrop-blur-3xl border border-white/10 relative overflow-hidden text-center shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)]">
                        {/* Golden ambient glow */}
                        <div className="absolute top-0 right-0 p-32 -mr-32 -mt-32 bg-[#F6CF4B]/15 blur-[150px] rounded-full pointer-events-none" />
                        <div className="absolute bottom-0 left-0 p-32 -ml-32 -mb-32 bg-[#F6CF4B]/10 blur-[120px] rounded-full pointer-events-none" />

                        <div className="relative z-10">
                            <Leaf className="w-12 h-12 text-[#F6CF4B] mx-auto mb-8 opacity-80 animate-pulse" />
                            <h2 className="typo-headline text-white mb-6">Write Your Own Chapter</h2>
                            <p className="typo-body text-white/50 max-w-2xl mx-auto mb-10">
                                The story isn't over. As you grow, pray, and give, your personal acts of faith are woven into the living tapestry of this movement.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                                <Link
                                    href="/dashboard"
                                    className="px-10 h-16 w-full sm:w-auto bg-[#F6CF4B] text-black font-bold uppercase tracking-[0.2em] text-xs rounded-full hover:shadow-[0_0_40px_rgba(246,207,75,0.4)] transition-all flex items-center justify-center gap-3"
                                >
                                    View Your Spiritual Journey <ArrowRight className="w-4 h-4" />
                                </Link>
                                <button className="px-10 h-16 w-full sm:w-auto bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                                    <Download className="w-4 h-4" /> Download Annual Report
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
