"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles, Zap, Globe, Heart, Bell, Activity, Wind, Flame, Users, ArrowRight
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";

interface PropheticEvent {
    id: string;
    type: "word" | "amen" | "impact" | "vision";
    title: string;
    content: string;
    location?: string;
    timestamp: string;
    intensity: number;
}

export default function PropheticStream() {
    const { t, language } = useLanguage();
    const isRtl = language === "ar" || language === "fa" || language === "ur";

    const [events, setEvents] = useState<PropheticEvent[]>([
        {
            id: "1",
            type: "word",
            title: t.stream.labels.morning || "Morning Manna",
            content: "The depth of His grace is a well that never runs dry. Today, step into the overflow.",
            timestamp: "Just Now",
            intensity: 0.8
        },
        {
            id: "2",
            type: "amen",
            title: t.stream.labels.echo || "Global Echo",
            content: "A collective 'Amen' just rose from 1,200 souls in the Middle East.",
            location: "Cairo, Egypt",
            timestamp: "2m ago",
            intensity: 0.6
        },
        {
            id: "3",
            type: "impact",
            title: "Kingdom Advance",
            content: "Mission project 'Operation Light' has reached its second milestone in Lagos.",
            location: "Lagos, Nigeria",
            timestamp: "5m ago",
            intensity: 0.9
        }
    ]);

    const [streamIntensity, setStreamIntensity] = useState(0.7);

    // Simulated real-time stream
    useEffect(() => {
        const interval = setInterval(() => {
            const types: PropheticEvent["type"][] = ["word", "amen", "impact", "vision"];
            const type = types[Math.floor(Math.random() * types.length)];

            const newEvent: PropheticEvent = {
                id: Date.now().toString(),
                type,
                title: type === "word" ? (t.stream.labels.morning || "Fresh Revelation") : type === "amen" ? (t.stream.labels.echo || "Global Echo") : "Kingdom Update",
                content: type === "word" ? "The spirit of wisdom is resting upon the collective today." : "A surge of prayer has been detected in Eastern Europe.",
                timestamp: "Just Now",
                intensity: 0.4 + Math.random() * 0.6
            };

            setEvents(prev => [newEvent, ...prev.slice(0, 15)]);
            setStreamIntensity(0.5 + Math.random() * 0.5);
        }, 12000);

        return () => clearInterval(interval);
    }, [t.stream]);

    const getTypeIcon = (type: PropheticEvent["type"]) => {
        switch (type) {
            case "word": return <Sparkles className="w-5 h-5 text-amber-400" />;
            case "amen": return <Heart className="w-5 h-5 text-rose-500" />;
            case "impact": return <Zap className="w-5 h-5 text-[#F6CF4B]" />;
            case "vision": return <Flame className="w-5 h-5 text-orange-500" />;
        }
    };

    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] cinematic-grain relative" dir={isRtl ? 'rtl' : 'ltr'}>
            <Navbar />

            {/* Cinematic Background Atmosphere */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                <Image
                    src="https://images.unsplash.com/photo-1538370910010-85f0e6d5b9b1?auto=format&fit=crop&q=80&w=2400"
                    alt="Celestial Flow"
                    fill
                    className="object-cover opacity-[0.15] brightness-50"
                />
                <motion.div
                    animate={{
                        background: [
                            `radial-gradient(circle at 30% 30%, ${streamIntensity > 0.7 ? "rgba(246,207,75,0.08)" : "rgba(246,207,75,0.03)"} 0%, transparent 60%)`,
                            `radial-gradient(circle at 70% 70%, ${streamIntensity > 0.7 ? "rgba(246,207,75,0.08)" : "rgba(246,207,75,0.03)"} 0%, transparent 60%)`,
                            `radial-gradient(circle at 30% 30%, ${streamIntensity > 0.7 ? "rgba(246,207,75,0.08)" : "rgba(246,207,75,0.03)"} 0%, transparent 60%)`
                        ]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 blur-[120px]"
                />

                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
            </div>

            <main className="relative z-10 pt-40 pb-32">
                {/* Header section */}
                <div className="text-center mb-24 px-6 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#060608]/80 border border-white/10 mb-8 backdrop-blur-3xl shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    >
                        <Activity className="w-4 h-4 text-[#F6CF4B] animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#F6CF4B]">{t.stream.hero_badge || "Live Prophetic Feed"}</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="typo-display-1 text-white mb-8"
                    >
                        {language === 'en' ? (
                            <>The Divine <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#F6CF4B] to-white">Stream</span></>
                        ) : t.stream.hero_title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="typo-body text-white/50 max-w-2xl mx-auto leading-relaxed"
                    >
                        {t.stream.hero_subtitle || "A real-time visualization of prayers, testimonies, and spiritual milestones happening across the global body of Christ right now."}
                    </motion.p>
                </div>

                {/* Event Feed */}
                <div className="relative max-w-5xl mx-auto px-6">
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#F6CF4B]/40 via-white/10 to-transparent md:-translate-x-1/2" />

                    <div className="space-y-12 md:space-y-40">
                        <AnimatePresence mode="popLayout">
                            {events.map((event, idx) => (
                                <motion.div
                                    key={event.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9, y: 50 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                    className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${idx % 2 === 0 ? "" : "md:flex-row-reverse"}`}
                                >
                                    {/* Timeline Marker */}
                                    <div className="absolute left-0 w-12 h-12 md:left-1/2 md:-translate-x-1/2 md:w-16 md:h-16 rounded-full bg-[#09090B] border border-white/10 flex items-center justify-center z-20 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
                                        <div className="absolute inset-0 rounded-full border border-[#F6CF4B]/30 animate-ping opacity-20" />
                                        {getTypeIcon(event.type)}
                                    </div>

                                    {/* Card Content */}
                                    <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"}`}>
                                        <div className="p-8 md:p-12 rounded-[3rem] bg-[#060608]/90 border border-white/10 hover:border-[#F6CF4B]/40 hover:bg-[#060608] hover:shadow-[0_40px_100px_rgba(246,207,75,0.15),_inset_0_0_40px_rgba(255,255,255,0.02)] transition-all duration-700 group backdrop-blur-3xl relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)]">
                                            <div className="absolute top-0 right-0 w-64 h-64 opacity-0 bg-[#F6CF4B] blur-[100px] group-hover:opacity-[0.05] transition-opacity duration-1000 pointer-events-none" />

                                            <div className={`flex flex-col-reverse md:flex-row items-start md:items-center justify-between mb-8 gap-4 ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                                                <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${event.intensity * 100}%` }}
                                                        className="h-full bg-[#F6CF4B]"
                                                    />
                                                </div>
                                                <span className="text-[10px] font-black text-[#F6CF4B] uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-[#F6CF4B]/10 border border-[#F6CF4B]/20">{event.timestamp}</span>
                                            </div>

                                            <h3 className="text-2xl md:text-3xl font-bold mb-4 font-[family-name:var(--font-playfair)] text-white group-hover:text-[#F6CF4B] transition-colors duration-500 leading-snug">
                                                {event.title}
                                            </h3>

                                            <p className="typo-body text-white/50 mb-8 max-w-md">
                                                {event.content}
                                            </p>

                                            {event.location && (
                                                <div className={`flex items-center gap-2 text-[10px] font-black text-white/30 uppercase tracking-[0.3em] ${idx % 2 === 0 ? "md:justify-end" : ""}`}>
                                                    <Globe className="w-4 h-4 text-white/20" /> {event.location}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Visual Balance for Grid */}
                                    <div className="hidden md:block w-1/2" />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Footer Insight */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-40 text-center p-12 md:p-24 rounded-[4rem] bg-[#060608]/80 border border-white/10 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] relative overflow-hidden max-w-5xl mx-auto mx-6"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,207,75,0.05)_0%,transparent_70%)]" />
                    <Wind className="w-12 h-12 text-[#F6CF4B]/40 mx-auto mb-10 animate-pulse" />
                    <h2 className="text-4xl md:text-5xl font-bold mb-12 font-[family-name:var(--font-playfair)] tracking-tight text-white">{t.stream.atmosphere_title || "The Spiritual Atmosphere"}</h2>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-32">
                        <div className="flex flex-col items-center">
                            <Activity className="w-6 h-6 text-[#F6CF4B]/60 mb-4" />
                            <span className="text-6xl md:text-7xl font-black tabular-nums tracking-tighter text-white">{(streamIntensity * 10).toFixed(1)}</span>
                            <span className="text-[10px] uppercase tracking-[0.4em] text-[#F6CF4B] font-bold mt-4">Current Intensity</span>
                        </div>
                        <div className="w-full md:w-px h-px md:h-32 bg-white/5" />
                        <div className="flex flex-col items-center">
                            <Users className="w-6 h-6 text-white/30 mb-4" />
                            <span className="text-6xl md:text-7xl font-black tabular-nums tracking-tighter text-white">8.4k</span>
                            <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mt-4">Global Participants</span>
                        </div>
                    </div>

                    <div className="mt-20">
                        <Link href="/pray" className="inline-flex items-center gap-3 h-16 px-12 bg-[#F6CF4B] text-black font-bold uppercase tracking-widest text-[11px] rounded-[2rem] hover:shadow-[0_0_60px_rgba(246,207,75,0.4)] transition-all duration-300 hover:scale-[1.02]">
                            Join The Stream <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}

