"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import {
    Users, Shield, BookOpen, Flame, Compass, ArrowRight,
    Star, Calendar, MessageSquare, Video, Globe2, Target
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function CommunityPage() {
    const { t, dir } = useLanguage();

    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const CIRCLES = [
        { id: "mentorship", title: "Divine Mentorship", desc: "One-on-one and small group spiritual guidance with seasoned elders of the faith.", icon: Users, members: "1.2k", color: "#F6CF4B" },
        { id: "theology", title: "Deep Theology", desc: "Unpacking the mysteries of the Gospel in a safe, rigorous academic environment.", icon: BookOpen, members: "2.4k", color: "#FFFFFF" },
        { id: "hebraic", title: "Hebraic Roots", desc: "Exploring the rich cultural and historical Jewish context of Jesus' teachings.", icon: Compass, members: "850", color: "#F6CF4B" },
        { id: "persecuted", title: "The Remnant", desc: "A highly secure, verified circle for believers in high-risk regions to find strength.", icon: Shield, members: "5.1k", color: "#FFFFFF" },
        { id: "evangelism", title: "Kingdom Bearers", desc: "Strategic training and practical encouragement for sharing the Light in your city.", icon: Flame, members: "3.2k", color: "#FFFFFF" },
        { id: "creatives", title: "Artisans of Grace", desc: "Worship leaders, designers, and creatives building art for the Kingdom.", icon: Star, members: "1.8k", color: "#FFFFFF" }
    ];

    const EVENTS = [
        { date: "Oct 12", title: "Global Night of Worship", type: "Live Stream", time: "20:00 UTC", active: true },
        { date: "Oct 15", title: "Theology Q&A: The Trinity", type: "Interactive Webinar", time: "18:00 UTC", active: false },
        { date: "Oct 18", title: "Underground Hubs Prayer", type: "Secure Audio", time: "22:00 UTC", active: false },
    ];

    return (
        <div className="min-h-screen bg-[#09090B] text-white selection:bg-[#F6CF4B] selection:text-black cinematic-grain" dir={dir}>
            <Navbar />

            {/* ═══════════════════════════
                CINEMATIC HERO
            ═══════════════════════════ */}
            <header ref={heroRef} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden border-b border-white/[0.05]">
                <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
                    <Image
                        src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=2400"
                        alt="Global Community"
                        fill
                        className="object-cover opacity-20 brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,_rgba(255,255,255,0.05)_0%,_transparent_50%)]" />
                </motion.div>

                <motion.div
                    className="relative z-10 max-w-5xl mx-auto text-center px-6 mt-20"
                    style={{ opacity: heroOpacity }}
                >
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-white/70 text-[10px] font-bold tracking-[0.3em] uppercase mb-8 backdrop-blur-md">
                            <Globe2 className="w-4 h-4 text-[#F6CF4B]" /> {t.community.hero_badge}
                        </span>

                        <h1 className="typo-display-1 text-white mb-8">
                            One Body.<br />
                            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">Many Members.</span>
                        </h1>

                        <p className="typo-body text-white/50 max-w-2xl mx-auto font-light leading-relaxed mb-10">
                            You were not meant to walk this narrow path alone. Join specialized circles of believers across the globe to grow, debate, pray, and worship together.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="#circles" className="px-8 py-4 bg-white text-black font-bold uppercase tracking-[0.2em] text-[10px] rounded-full hover:bg-[#F6CF4B] transition-colors w-full sm:w-auto h-14 flex items-center justify-center">
                                Join a Circle
                            </Link>
                            <Link href="https://discord.com" target="_blank" className="px-8 py-4 bg-[#5865F2]/10 border border-[#5865F2]/30 text-[#5865F2] font-bold uppercase tracking-[0.2em] text-[10px] rounded-full hover:bg-[#5865F2] hover:text-white transition-all w-full sm:w-auto h-14 flex items-center justify-center gap-2">
                                <MessageSquare className="w-4 h-4" /> Enter Discord
                            </Link>
                        </div>
                    </motion.div>
                </motion.div>
            </header>

            <main className="relative z-20">
                {/* ═══════════════════════════
                    EVENTS CALENDAR OVERVIEW
                ═══════════════════════════ */}
                <section className="py-20 bg-white/[0.01] border-b border-white/[0.05]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-[#F6CF4B] mb-2 flex items-center gap-2">
                                    <Calendar className="w-4 h-4" /> Live Gatherings
                                </h3>
                                <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white">Upcoming Events</h2>
                            </div>
                            <button className="text-[10px] uppercase font-bold tracking-widest text-white/40 hover:text-white transition-colors">Full Calendar &rarr;</button>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-6">
                            {EVENTS.map((evt, i) => (
                                <div key={i} className={`p-8 rounded-[2rem] border transition-all ${evt.active ? "bg-[#060608]/90 backdrop-blur-3xl border-[#F6CF4B]/40 shadow-[0_40px_100px_rgba(246,207,75,0.15),_inset_0_0_30px_rgba(255,255,255,0.02)]" : "bg-[#060608]/80 backdrop-blur-2xl border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"}`}>
                                    <div className="flex justify-between items-start mb-10">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">{evt.date}</span>
                                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6CF4B]">{evt.time}</span>
                                        </div>
                                        <div className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest flex items-center gap-1.5 ${evt.active ? "bg-[#F6CF4B]/10 text-[#F6CF4B] border border-[#F6CF4B]/20" : "bg-white/5 text-white/40"}`}>
                                            {evt.active && <div className="w-1.5 h-1.5 rounded-full bg-[#F6CF4B] animate-ping" />}
                                            {evt.type}
                                        </div>
                                    </div>
                                    <h4 className="text-xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)] leading-snug">{evt.title}</h4>
                                    <button className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-bold uppercase tracking-widest transition-colors border border-white/5">
                                        {evt.active ? "Join Stream" : "Set Reminder"}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    COMMUNITY CIRCLES
                ═══════════════════════════ */}
                <section id="circles" className="py-32 px-6">
                    <div className="max-w-[1400px] mx-auto">
                        <div className="text-center mb-24">
                            <h2 className="typo-headline text-white mb-6">{t.community.circles_title}</h2>
                            <p className="typo-body text-white/40 max-w-2xl mx-auto">Groups are moderated and carefully cultivated to ensure a pure, Christ-centered environment for growth.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {CIRCLES.map((circle, idx) => (
                                <motion.div
                                    key={circle.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    className="group relative p-10 rounded-[3rem] bg-[#060608]/80 border border-white/10 backdrop-blur-3xl hover:bg-[#060608]/90 hover:shadow-[0_40px_100px_rgba(0,0,0,0.5),_inset_0_0_40px_rgba(255,255,255,0.02)] transition-all duration-700 overflow-hidden flex flex-col h-full"
                                >
                                    {/* Subtle Color Accent Glow */}
                                    <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] opacity-0 group-hover:opacity-10 transition-opacity duration-1000 translate-x-1/2 -translate-y-1/2" style={{ backgroundColor: circle.color }} />

                                    <div className="flex justify-between items-start mb-12 relative z-10">
                                        <div
                                            className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center transition-all duration-500 group-hover:scale-110"
                                            style={{ color: circle.color }}
                                        >
                                            <circle.icon className="w-7 h-7" />
                                        </div>
                                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-[9px] font-bold text-white/40 uppercase tracking-widest">
                                            <Users className="w-3 h-3" /> {circle.members}
                                        </div>
                                    </div>

                                    <div className="relative z-10 flex-1">
                                        <h3 className="text-2xl font-bold mb-4 font-[family-name:var(--font-playfair)] text-white group-hover:text-white transition-colors">
                                            {circle.title}
                                        </h3>
                                        <p className="text-white/40 text-sm leading-relaxed mb-10">
                                            {circle.desc}
                                        </p>
                                    </div>

                                    <Link
                                        href={`/community/${circle.id}`}
                                        className="relative z-10 mt-auto inline-flex items-center justify-between w-full p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-white text-[10px] font-bold uppercase tracking-[0.2em] group-hover:bg-white group-hover:text-black hover:!bg-[#F6CF4B] transition-all duration-500"
                                    >
                                        Request Access
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {/* AI Placement Guide Banner */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="mt-16 p-12 md:p-16 rounded-[4rem] bg-[#060608]/90 backdrop-blur-3xl border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-10 overflow-hidden relative"
                        >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#F6CF4B]/10 blur-[120px] rounded-full pointer-events-none" />

                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-playfair)] text-white">Find Your Perfect Circle</h3>
                                <p className="text-white/50 max-w-xl">Not sure which group fits your current spiritual season? Use our AI-guided spiritual placement assessment.</p>
                            </div>

                            <Link href="/dashboard" className="relative z-10 px-10 py-5 bg-white text-black font-bold rounded-full hover:bg-[#F6CF4B] hover:text-black transition-all uppercase text-[11px] tracking-[0.2em] shadow-2xl flex items-center justify-center gap-2 whitespace-nowrap">
                                <Target className="w-4 h-4" /> Take Assessment
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    MEMBER SPOTLIGHT
                ═══════════════════════════ */}
                <section className="py-24 px-6 bg-[#060608]/40 border-t border-white/10">
                    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1 relative aspect-[4/5] md:aspect-square lg:aspect-auto lg:h-[600px] rounded-[3rem] overflow-hidden group">
                            <Image
                                src="https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=80&w=1200"
                                alt="Member Spotlight"
                                fill
                                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/40 to-transparent" />
                            <div className="absolute bottom-10 left-10 p-4 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10">
                                <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest block mb-1">Spotlight</span>
                                <span className="text-white font-bold block">David Chen</span>
                                <span className="text-[#F6CF4B] text-[10px] tracking-widest uppercase">Theology Circle</span>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="inline-flex items-center gap-2 text-[#F6CF4B] mb-6 font-bold text-[10px] uppercase tracking-widest">
                                <Star className="w-4 h-4" /> Editorial
                            </div>
                            <h2 className="typo-display-2 text-white mb-8">Stories of <span className="italic text-[#F6CF4B]">Transformation.</span></h2>
                            <p className="typo-body text-white/60 mb-10 border-l-2 border-[#F6CF4B]/50 pl-6 leading-relaxed">
                                "Finding the Theology Circle changed everything. I was struggling with deconstruction, but the safe, rigorous, and grace-filled debates here anchored my faith. I'm not just a member; I've found a global family."
                            </p>
                            <Link href="/impact" className="inline-flex items-center gap-3 text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:text-[#F6CF4B] transition-colors">
                                Read More Stories <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

