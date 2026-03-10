"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import {
    Globe, Heart, Zap, ArrowRight, TrendingUp, MessageCircle, Star,
    Shield, Activity, BookOpen, MapPin, Search
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";

export default function ImpactPage() {
    const { t, dir } = useLanguage();
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const [stats, setStats] = useState({ souls: 125430, amens: 842100, bibles: 45000 });

    useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                souls: prev.souls + Math.floor(Math.random() * 3),
                amens: prev.amens + Math.floor(Math.random() * 5),
                bibles: prev.bibles + Math.floor(Math.random() * 2)
            }));
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const IMPACT_PILLARS = [
        { title: "Global Intercession", desc: "Connecting thousands of believers daily to pray for unreached regions and persecuted brethren.", icon: Globe, stat: "1.2M Hours", color: "#FFFFFF" },
        { title: "Scripture Delivery", desc: "Smuggling digital and physical Bibles into the top 20 most restricted nations on Earth.", icon: BookOpen, stat: "45k Delivered", color: "#F6CF4B" },
        { title: "Orphan Care", desc: "Holistic housing, trauma care, and Gospel-centered education in war-torn provinces.", icon: Heart, stat: "850 Children", color: "#FFFFFF" }
    ];

    return (
        <div className="min-h-screen bg-[#09090B] text-white font-[family-name:var(--font-inter)] cinematic-grain" dir={dir}>
            <Navbar />

            <main className="overflow-hidden">
                {/* ═══════════════════════════
                    CINEMATIC HERO
                ═══════════════════════════ */}
                <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-white/[0.05]">
                    <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
                        <div className="absolute inset-0 bg-black/60 z-10" />
                        <Image
                            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2400"
                            alt="Earth View"
                            fill
                            className="object-cover opacity-50"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B] z-20" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_rgba(246,207,75,0.08)_0%,_transparent_60%)] z-20" />
                    </motion.div>

                    <div className="relative z-30 max-w-5xl mx-auto px-6 text-center mt-20">
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F6CF4B]/20 bg-[#F6CF4B]/5 mb-8 backdrop-blur-md">
                                <Activity className="w-4 h-4 text-[#F6CF4B]" />
                                <span className="text-[#F6CF4B] text-[10px] uppercase tracking-[0.3em] font-bold">Live Kingdom Analytics</span>
                            </div>

                            <h1 className="typo-display-1 text-white mb-8 leading-tight">
                                Measuring the <br />
                                <span className="italic text-[#F6CF4B]">Unmeasurable.</span>
                            </h1>

                            <p className="typo-body text-white/50 max-w-2xl mx-auto mb-16">
                                We track numbers not for glory, but for accountability. Every digit represents a soul reached, a prayer whispered, or a Bible safely delivered into the hands of someone who has never heard His name.
                            </p>
                        </motion.div>

                        {/* LIVE COUNTERS */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-8 rounded-[3rem] bg-[#060608]/80 border border-white/10 backdrop-blur-3xl hover:bg-[#060608]/90 hover:border-[#F6CF4B]/40 transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                                <TrendingUp className="w-5 h-5 text-[#F6CF4B] mb-4 mx-auto" />
                                <div className="text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-2">{stats.souls.toLocaleString()}</div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Souls Reached</div>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="p-8 rounded-[3rem] bg-[#060608]/80 border border-white/10 backdrop-blur-3xl hover:bg-[#060608]/90 hover:border-[#F6CF4B]/40 transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                                <MessageCircle className="w-5 h-5 text-[#F6CF4B] mb-4 mx-auto" />
                                <div className="text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-2">{stats.amens.toLocaleString()}</div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Shared Prayers</div>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="p-8 rounded-[3rem] bg-[#060608]/80 border border-white/10 backdrop-blur-3xl hover:bg-[#060608]/90 hover:border-[#F6CF4B]/40 transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                                <BookOpen className="w-5 h-5 text-[#F6CF4B] mb-4 mx-auto" />
                                <div className="text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-2">{stats.bibles.toLocaleString()}</div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Bibles Smuggled</div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Fading bottom edge */}
                    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#09090B] to-transparent z-40" />
                </section>

                {/* ═══════════════════════════
                    GLOBAL RIPPLE MAP (INTERACTIVE VISUALIZATION)
                ═══════════════════════════ */}
                <section className="py-32 px-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                            <div className="max-w-xl">
                                <h3 className="text-[#F6CF4B] text-[10px] font-bold uppercase tracking-widest mb-4">Live Activity</h3>
                                <h2 className="typo-headline text-white mb-6">Global Footprint</h2>
                                <p className="typo-body text-white/50">Nodes represent active prayer hubs, recent bible drop locations, and sustained underground church activity.</p>
                            </div>
                            <div className="flex gap-4 items-center">
                                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40"><span className="w-2 h-2 rounded-full bg-white/40 animate-ping" /> Active Region</div>
                                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40"><span className="w-2 h-2 rounded-full bg-[#F6CF4B]" /> High Persecution</div>
                            </div>
                        </div>

                        {/* Immersive Map Container */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative aspect-video lg:aspect-[21/9] bg-[#060608]/90 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] border border-white/10 rounded-[3rem] overflow-hidden"
                        >
                            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center grayscale" />
                            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

                            {/* Node Points */}
                            {[
                                { x: "20%", y: "40%", type: "active" }, { x: "25%", y: "45%", type: "active" },
                                { x: "45%", y: "35%", type: "danger" }, { x: "60%", y: "30%", type: "active" },
                                { x: "75%", y: "50%", type: "danger" }, { x: "80%", y: "60%", type: "active" },
                            ].map((pos, i) => (
                                <div key={i} className="absolute group" style={{ left: pos.x, top: pos.y }}>
                                    <div className={`w-3 h-3 rounded-full flex items-center justify-center ${pos.type === 'danger' ? 'bg-[#F6CF4B] shadow-[0_0_20px_rgba(246,207,75,0.8)]' : 'bg-white/40 shadow-[0_0_20px_rgba(255,255,255,0.4)]'}`}>
                                        <div className="w-full h-full rounded-full animate-ping opacity-75 inherit-bg" />
                                    </div>
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-40 bg-black/80 backdrop-blur-md border border-white/10 rounded-xl p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 text-center">
                                        <p className="text-[10px] text-white font-bold uppercase tracking-widest mb-1">{pos.type === 'danger' ? 'Underground Hub' : 'Public Ministry'}</p>
                                        <p className="text-[10px] text-[#F6CF4B] line-clamp-1">Activity Verified</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    PILLARS OF IMPACT
                ═══════════════════════════ */}
                <section className="py-24 px-6 bg-white/[0.01] border-y border-white/[0.05]">
                    <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
                        {IMPACT_PILLARS.map((pillar, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="group p-10 rounded-[3rem] bg-[#060608]/80 backdrop-blur-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-[#F6CF4B]/40 hover:bg-[#060608]/90 transition-all duration-500 overflow-hidden relative"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] opacity-0 group-hover:opacity-10 translate-x-1/2 -translate-y-1/2 transition-opacity duration-700" style={{ backgroundColor: pillar.color }} />

                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-[#0F0F12] border border-white/10 flex items-center justify-center mb-8 shadow-xl" style={{ color: pillar.color }}>
                                        <pillar.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">{pillar.title}</h3>
                                    <p className="text-white/50 text-sm leading-relaxed mb-10 min-h-[60px]">{pillar.desc}</p>

                                    <div className="border-t border-white/[0.05] pt-6 flex justify-between items-center">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/30">Total Impact</span>
                                            <span className="text-sm font-bold tracking-widest" style={{ color: pillar.color }}>{pillar.stat}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ═══════════════════════════
                    FINANCIAL ACCOUNTABILITY
                ═══════════════════════════ */}
                <section className="py-32 px-6">
                    <div className="max-w-5xl mx-auto border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] rounded-[4rem] p-12 lg:p-20 bg-[#060608]/90 backdrop-blur-3xl relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F6CF4B]/5 blur-[120px] pointer-events-none" />

                        <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
                            <div>
                                <Shield className="w-12 h-12 text-[#F6CF4B] mb-8" />
                                <h2 className="text-4xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">Financial Transparency</h2>
                                <p className="text-white/50 leading-relaxed mb-10">
                                    We treat every dollar as a seed meant to be sown. 100% of public donations go directly to funding field operations, bible printing, and orphan care. Our administrative costs are covered by private board sponsors.
                                </p>
                                <button className="h-14 px-8 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-colors flex items-center gap-3">
                                    View Annual Audit <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { label: "Bibles & Resources", percent: 65, color: "bg-[#F6CF4B]" },
                                    { label: "Orphan & Widow Care", percent: 25, color: "bg-white/60" },
                                    { label: "Platform Tech Infrastructure", percent: 10, color: "bg-white/20" }
                                ].map((bar, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-white mb-2">
                                            <span>{bar.label}</span>
                                            <span>{bar.percent}%</span>
                                        </div>
                                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${bar.percent}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.5, delay: 0.5 + (i * 0.2) }}
                                                className={`h-full ${bar.color}`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    CALL TO ACTION
                ═══════════════════════════ */}
                <section className="py-24 text-center px-6">
                    <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-8">Join the Movement</h2>
                    <Link href="/donate" className="inline-flex items-center justify-center h-16 px-12 bg-[#F6CF4B] text-black font-bold uppercase tracking-widest text-[11px] rounded-full hover:shadow-[0_0_40px_rgba(246,207,75,0.4)] transition-all gap-3 hover:scale-105">
                        <Heart className="w-4 h-4" /> Fund The Mission
                    </Link>
                </section>

            </main>
            <Footer />
        </div>
    );
}

