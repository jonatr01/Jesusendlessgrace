"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    BookOpen, Search, Volume2, Bookmark, ChevronRight, Settings,
    Wind, Maximize2, Minimize2, Play, Pause, AlignLeft
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";

// Simple deterministic PRNG to avoid React hydration mismatches on client renders
function prng(seed: number) {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// Placeholder Scripture Data
const MOCK_CHAPTER = [
    { v: 1, text: "In the beginning was the Word, and the Word was with God, and the Word was God." },
    { v: 2, text: "He was with God in the beginning." },
    { v: 3, text: "Through him all things were made; without him nothing was made that has been made." },
    { v: 4, text: "In him was life, and that life was the light of all mankind." },
    { v: 5, text: "The light shines in the darkness, and the darkness has not overcome it." },
    { v: 6, text: "There was a man sent from God whose name was John." },
    { v: 7, text: "He came as a witness to testify concerning that light, so that through him all might believe." },
    { v: 8, text: "He himself was not the light; he came only as a witness to the light." },
    { v: 9, text: "The true light that gives light to everyone was coming into the world." },
    { v: 10, text: "He was in the world, and though the world was made through him, the world did not recognize him." },
];

export default function BiblePage() {
    const { t, language } = useLanguage();
    const isRtl = language === "ar" || language === "fa" || language === "ur";

    const [isFocusMode, setIsFocusMode] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [fontSize, setFontSize] = useState("text-xl md:text-2xl");
    const [activeVerse, setActiveVerse] = useState<number | null>(null);
    const [showOptions, setShowOptions] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => setIsMounted(true), []);

    // Toggle fullscreen reading mode
    const toggleFocusMode = () => {
        setIsFocusMode(!isFocusMode);
        if (!isFocusMode) {
            document.documentElement.requestFullscreen().catch((e) => console.log(e));
        } else {
            if (document.fullscreenElement) document.exitFullscreen().catch((e) => console.log(e));
        }
    };

    return (
        <div className={`bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] transition-colors duration-1000 ${isFocusMode ? "bg-[#040405]" : ""} cinematic-grain selection:bg-[#F6CF4B] selection:text-black`} dir={isRtl ? 'rtl' : 'ltr'}>
            {!isFocusMode && <Navbar />}

            {/* Ambient Background */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" style={{ perspective: "1000px" }}>
                <div className={`absolute top-0 right-0 w-[60vw] h-[60vh] bg-[#F6CF4B]/5 blur-[200px] rounded-full transition-opacity duration-1000 ${isFocusMode ? "opacity-20" : "opacity-100"}`} />
                <div className={`absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-white/5 blur-[150px] rounded-full transition-opacity duration-1000 ${isFocusMode ? "opacity-10" : "opacity-100"}`} />

                {/* Holy Ambient Dust / Light Particles (Deep Z-Axis) */}
                {isMounted && (
                    <div className="absolute inset-0 pointer-events-none transition-all duration-1000" style={{ transformStyle: "preserve-3d", filter: isFocusMode ? "blur(2px) brightness(0.5)" : "none" }}>
                        {[...Array(40)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    y: [null, -200],
                                    x: [null, (prng(i) - 0.5) * 100],
                                    opacity: [0, (prng(i + 40) * 0.4) + 0.1, 0],
                                    scale: [0.5, 1.5, 0.5]
                                }}
                                transition={{ duration: 15 + prng(i + 80) * 25, repeat: Infinity, ease: "linear" }}
                                className={`absolute rounded-full blur-[1px] transition-colors duration-1000 ${isFocusMode ? "bg-[#F6CF4B]" : "bg-white"}`}
                                style={{
                                    width: prng(i + 120) * 4 + 1 + 'px',
                                    height: prng(i + 160) * 4 + 1 + 'px',
                                    left: `${prng(i + 200) * 100}%`,
                                    top: `${prng(i + 240) * 100}%`,
                                    transform: `translateZ(${isFocusMode ? prng(i + 280) * 200 + 100 : prng(i + 320) * -200}px)`
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>

            <main className={`relative z-10 transition-all duration-700 ${isFocusMode ? "pt-20 pb-20 px-4 md:px-0" : "pt-40 pb-32 px-6"}`}>

                {/* Header Controls (Hides in Focus Mode somewhat) */}
                <div className={`max-w-4xl mx-auto flex items-center justify-between mb-16 transition-all duration-500 ${isFocusMode ? "opacity-30 hover:opacity-100" : "opacity-100"}`}>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-[#F6CF4B]" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-[family-name:var(--font-playfair)] tracking-wide">John 1</h1>
                            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-white/40">New King James Version</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setShowOptions(!showOptions)}
                            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
                            title="Reading Options"
                        >
                            <Settings className="w-4 h-4 text-white/70" />
                        </button>
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isPlaying ? "bg-[#F6CF4B] text-black shadow-[0_0_20px_rgba(246,207,75,0.4)]" : "border border-white/10 hover:bg-white/5"}`}
                            title="Audio Bible"
                        >
                            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                        </button>
                        <button
                            onClick={toggleFocusMode}
                            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${isFocusMode ? "bg-white/10 border-white/20 text-white" : "border-white/10 text-white/70 hover:bg-white/5"}`}
                            title="Focus Mode"
                        >
                            {isFocusMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                {/* Typography Settings Dropdown (Floating) */}
                <AnimatePresence>
                    {showOptions && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                            className="max-w-4xl mx-auto mb-10 p-6 rounded-3xl bg-[#060608]/90 border border-white/10 backdrop-blur-3xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] flex flex-wrap gap-8 items-center"
                        >
                            <div className="flex flex-col gap-3">
                                <span className="text-[10px] uppercase tracking-widest text-white/50 font-black">Font Size</span>
                                <div className="flex items-center gap-2">
                                    {["text-lg", "text-xl md:text-2xl", "text-2xl md:text-4xl"].map(size => (
                                        <button
                                            key={size}
                                            onClick={() => setFontSize(size)}
                                            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${fontSize === size ? "bg-[#F6CF4B]/10 border-[#F6CF4B]/50 text-[#F6CF4B]" : "border-white/10 text-white/50 hover:bg-white/5"}`}
                                        >
                                            <span className={size === "text-lg" ? "text-sm" : size === "text-xl md:text-2xl" ? "text-base" : "text-lg"}>Aa</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* The Scripture Content */}
                <div
                    className={`max-w-3xl mx-auto transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${isFocusMode ? "max-w-4xl scale-[1.02] -translate-y-4" : ""}`}
                    style={{ filter: isFocusMode ? "drop-shadow(0 20px 40px rgba(0,0,0,0.5))" : "none" }}
                >
                    {/* Chapter Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
                        className="mb-16 text-center md:text-left"
                    >
                        <h2 className="text-5xl md:text-7xl font-[family-name:var(--font-playfair)] italic text-white mb-6">The Eternal Word</h2>
                        <div className="h-px w-24 bg-gradient-to-r from-[#F6CF4B] to-transparent mx-auto md:mx-0" />
                    </motion.div>

                    {/* Verses */}
                    <div className={`space-y-6 ${fontSize} leading-[1.8] md:leading-[2] font-serif tracking-wide text-white/80`}>
                        {MOCK_CHAPTER.map((verse, idx) => (
                            <motion.p
                                key={verse.v}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: 0.05 }}
                                onClick={() => setActiveVerse(activeVerse === verse.v ? null : verse.v)}
                                className={`relative pl-8 md:pl-12 py-2 cursor-pointer transition-all duration-300 rounded-2xl group ${activeVerse === verse.v ? "bg-white/[0.03] text-white" : "hover:text-white"}`}
                            >
                                {/* Verse Number */}
                                <span className={`absolute left-0 top-3 text-xs md:text-sm font-sans font-black tracking-widest flex items-center justify-center w-6 transition-colors ${activeVerse === verse.v ? "text-[#F6CF4B]" : "text-white/30 group-hover:text-white/50"}`}>
                                    {verse.v}
                                </span>

                                {verse.text}

                                {/* Context Menu for Verse */}
                                <AnimatePresence>
                                    {activeVerse === verse.v && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                            className="absolute left-12 -bottom-14 z-50 flex items-center gap-2 p-1.5 rounded-full bg-[#111115] border border-white/10 shadow-xl"
                                        >
                                            <button className="px-4 py-2 hover:bg-white/5 rounded-full text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white flex items-center gap-2 transition-colors">
                                                <Bookmark className="w-3 h-3" /> Save
                                            </button>
                                            <button className="px-4 py-2 hover:bg-[#F6CF4B]/10 rounded-full text-xs font-bold uppercase tracking-wider text-[#F6CF4B] hover:text-[#F6CF4B] transition-colors">
                                                Interlinear
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.p>
                        ))}
                    </div>

                    {/* Chapter Navigation */}
                    <div className="mt-32 pt-16 border-t border-white/5 flex items-center justify-between">
                        <button className="text-white/40 hover:text-white transition-colors text-[10px] md:text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
                            <ChevronRight className="w-4 h-4 rotate-180" /> Luke 24
                        </button>
                        <button className="text-white/40 hover:text-white transition-colors text-[10px] md:text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
                            John 2 <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </main>

            {!isFocusMode && <Footer />}

            {/* Audio Player Overlay */}
            <AnimatePresence>
                {isPlaying && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 px-8 py-4 rounded-full bg-[#060608]/95 border border-[#F6CF4B]/20 backdrop-blur-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
                    >
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-white">John 1</span>
                            <span className="text-[10px] uppercase text-white/50 tracking-widest">Alexander Scourby</span>
                        </div>
                        <div className="flex items-center gap-1 w-24 h-6">
                            {[...Array(12)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ height: ["20%", "100%", "40%"] }}
                                    transition={{ duration: 0.8 + prng(i), repeat: Infinity }}
                                    className="w-1 bg-[#F6CF4B] rounded-full"
                                />
                            ))}
                        </div>
                        <button onClick={() => setIsPlaying(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors">
                            <Pause className="w-4 h-4" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

