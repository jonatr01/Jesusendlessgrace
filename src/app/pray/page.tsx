"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Flame, Heart, Send, Users, Shield, BookOpen, Clock, ArrowRight, CornerRightDown
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const LIVE_FEEDS = [
    { id: 1, text: "Someone in Germany just lit a candle for healing.", time: "Just now" },
    { id: 2, text: "A family in Brazil joined the Global Altar.", time: "2 min ago" },
    { id: 3, text: "Prayer requested for peace in Jerusalem.", time: "5 min ago" },
    { id: 4, text: "Testimony: 'I received my miracle today!' - Sarah, UK", time: "12 min ago" },
];

export default function PrayPage() {
    const { t, language } = useLanguage();
    const isRtl = language === "ar" || language === "fa" || language === "ur";

    const [request, setRequest] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!request.trim()) return;
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
            setRequest("");
            setTimeout(() => setSubmitted(false), 5000);
        }, 2000);
    };

    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] overflow-x-hidden cinematic-grain selection:bg-[#F6CF4B] selection:text-black" dir={isRtl ? 'rtl' : 'ltr'}>
            <Navbar />

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&q=80&w=2400"
                        alt="Prayer Atmosphere"
                        fill
                        className="object-cover opacity-[0.2] brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/60 via-[#09090B]/80 to-[#09090B]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#09090B_100%)] opacity-90" />

                    {/* Golden Light Beams */}
                    <motion.div
                        animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.05, 1] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute left-1/2 -translate-x-1/2 top-0 w-[40vw] h-[60vh] bg-gradient-to-b from-[#F6CF4B]/20 to-transparent blur-[120px]"
                    />
                </div>

                <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#060608]/80 border border-white/10 mb-10 backdrop-blur-3xl shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    >
                        <Shield className="w-4 h-4 text-[#F6CF4B]" />
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-[#F6CF4B]">Global Intercession</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
                        className="typo-display-1 text-white mb-8"
                    >
                        The House of <br />
                        <span className="text-[#F6CF4B] italic drop-shadow-[0_0_30px_rgba(246,207,75,0.3)]">Prayer</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="typo-body text-white/50 max-w-2xl mx-auto mb-16 text-lg"
                    >
                        Join thousands rising before the dawn, lifting incense to the heavens. Submit your petitions, stand in the gap, and experience the power of unified global intercession.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row gap-6 w-full max-w-md mx-auto"
                    >
                        <Link href="#submit-prayer" className="w-full">
                            <button className="w-full btn-solid flex items-center justify-center gap-3 group">
                                Submit Prayer
                                <CornerRightDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                            </button>
                        </Link>
                        <Link href="/altar" className="w-full">
                            <button className="w-full btn-outline flex items-center justify-center gap-3 group">
                                <Flame className="w-4 h-4 text-[#F6CF4B] group-hover:animate-pulse" />
                                Enter The Altar
                            </button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Live Global Activity Stream */}
            <section className="py-24 border-y border-white/5 relative bg-[#09090B]/50">
                <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#F6CF4B]/5 blur-[150px] rounded-full pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="w-full md:w-1/3">
                            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[#F6CF4B] mb-4">Heaven's Feed</h2>
                            <h3 className="text-3xl font-[family-name:var(--font-playfair)] italic text-white mb-6">Continuous Intercession</h3>
                            <p className="text-white/40 text-sm leading-relaxed mb-8">
                                The fire on the altar never goes out. See real-time prayer activity from believers worldwide joining their faith with yours right now.
                            </p>
                            <Link href="/community" className="text-[#F6CF4B] text-xs font-bold uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2">
                                Join The Community <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {LIVE_FEEDS.map((feed, idx) => (
                                <motion.div
                                    key={feed.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                                    className="p-6 rounded-3xl bg-[#060608]/80 border border-white/10 backdrop-blur-3xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:bg-[#060608]/90 hover:border-[#F6CF4B]/40 transition-all group"
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-2 h-2 rounded-full bg-[#F6CF4B] animate-pulse" />
                                        <span className="text-[10px] text-white/40 uppercase tracking-widest font-black">{feed.time}</span>
                                    </div>
                                    <p className="text-sm text-white/80 group-hover:text-white transition-colors">{feed.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Wall of Prayer (Submission) */}
            <section id="submit-prayer" className="py-32 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-black/50 to-transparent pointer-events-none" />
                <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F6CF4B]/5 blur-[200px] rounded-full pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-6xl font-[family-name:var(--font-playfair)] text-white mb-6">Send Your <span className="text-[#F6CF4B] italic">Petition</span></h2>
                            <p className="text-white/50 max-w-2xl mx-auto">
                                Our intercessory teams pray over these requests daily. If you stand in need of a miracle, breakthrough, or peace, let us agree with you.
                            </p>
                        </div>

                        <div className="bg-[#060608]/90 border border-white/10 p-8 md:p-12 rounded-[2.5rem] backdrop-blur-3xl relative shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)]">
                            <div className="absolute -inset-1 bg-gradient-to-br from-[#F6CF4B]/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700 blur outline-none rounded-[2.5rem]" />

                            <AnimatePresence mode="wait">
                                {!submitted ? (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit}
                                        className="relative z-10 flex flex-col gap-6"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="flex flex-col gap-2">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-white/40 ml-4">Full Name (Optional)</label>
                                                <input
                                                    type="text"
                                                    placeholder="John Doe"
                                                    aria-label="Full Name"
                                                    className="w-full bg-white/[0.03] border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-[#F6CF4B]/50 transition-colors"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-white/40 ml-4">Email (For Follow-up)</label>
                                                <input
                                                    type="email"
                                                    placeholder="john@example.com"
                                                    aria-label="Email"
                                                    className="w-full bg-white/[0.03] border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-[#F6CF4B]/50 transition-colors"
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-white/40 ml-4">Your Prayer Request</label>
                                            <textarea
                                                required
                                                aria-label="Your Prayer Request"
                                                value={request}
                                                onChange={(e) => setRequest(e.target.value)}
                                                placeholder="Share your burden with us..."
                                                className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-6 py-6 text-white min-h-[160px] resize-none focus:outline-none focus:border-[#F6CF4B]/50 transition-colors"
                                            />
                                        </div>
                                        <div className="flex justify-end mt-4">
                                            <button
                                                type="submit"
                                                disabled={isSubmitting || !request.trim()}
                                                className="btn-solid min-w-[200px] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {isSubmitting ? (
                                                    <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                                                ) : (
                                                    <>Send to Altar <Send className="w-4 h-4" /></>
                                                )}
                                            </button>
                                        </div>
                                    </motion.form>
                                ) : (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="relative z-10 flex flex-col items-center justify-center py-16 text-center"
                                    >
                                        <div className="w-20 h-20 rounded-full bg-[#F6CF4B]/10 flex items-center justify-center mb-8">
                                            <Heart className="w-10 h-10 text-[#F6CF4B]" />
                                        </div>
                                        <h3 className="text-3xl font-[family-name:var(--font-playfair)] text-white mb-4">Request Received</h3>
                                        <p className="text-white/50 max-w-md">Your faith is now joined with ours. We will stand in agreement with you for your miracle.</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </section>

            {/* Daily Devotional Hook */}
            <section className="py-24 relative overflow-hidden border-t border-white/5">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="bg-[#060608]/80 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 border border-white/10 relative overflow-hidden">
                        <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#F6CF4B]/5 blur-[100px] rounded-full" />

                        <div className="max-w-xl">
                            <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-playfair)] text-white mb-6">Fuel for your <span className="text-[#F6CF4B] italic">Fire</span></h2>
                            <p className="text-white/50 mb-8 leading-relaxed">
                                Don't let your prayer life run dry. Access our daily devotional resources, prophetic words, and deep Bible teachings designed to elevate your spiritual capacity.
                            </p>
                            <Link href="/bible">
                                <button className="btn-outline flex items-center gap-3">
                                    <BookOpen className="w-4 h-4" /> Open The Word
                                </button>
                            </Link>
                        </div>

                        <div className="w-full md:w-auto relative">
                            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border border-white/10 flex items-center justify-center relative bg-[#09090B]">
                                <div className="absolute inset-4 rounded-full border border-dashed border-white/20 animate-spin-slow" />
                                <BookOpen className="w-20 h-20 text-[#F6CF4B] opacity-80" />
                                <div className="absolute top-0 right-10 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2 transform rotate-12">
                                    <Clock className="w-3 h-3 text-[#F6CF4B]" />
                                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">Daily Audio</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

