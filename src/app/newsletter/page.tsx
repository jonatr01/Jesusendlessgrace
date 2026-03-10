"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Mail, Sparkles, Send, CheckCircle, Star, Heart,
    BookOpen, ArrowRight, MessageCircle, MapPin,
    Shield, CheckCircle2, FileText, CalendarClock
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { useLanguage } from "@/context/LanguageContext";

const ARCHIVE = [
    { id: 1, title: "The Grace Note: Vol 12", date: "Oct 2025", desc: "A reflection on sustaining faith in seasons of drought.", readTime: "5 min" },
    { id: 2, title: "The Grace Note: Vol 11", date: "Sep 2025", desc: "Unpacking the parables of the Kingdom.", readTime: "8 min" },
    { id: 3, title: "The Grace Note: Vol 10", date: "Aug 2025", desc: "Testimonies from the Underground Church.", readTime: "12 min" },
];

export default function NewsletterPage() {
    const { t, dir } = useLanguage();
    const [email, setEmail] = useState("");
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsLoading(false);
        setIsSubscribed(true);
    };

    const fadeUp = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }
    };

    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] cinematic-grain" dir={dir}>
            <Navbar />

            <main className="overflow-hidden">
                {/* ═══════════════════════════
                    HERO SECTION
                ═══════════════════════════ */}
                <section className="relative pt-44 pb-32 px-6 flex items-center justify-center overflow-hidden border-b border-white/[0.05]">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=2400"
                            alt="The Word"
                            fill
                            className="object-cover opacity-[0.15] brightness-50"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_top,_rgba(246,207,75,0.06)_0%,_transparent_70%)] opacity-80" />
                    </div>

                    <div className="max-w-3xl mx-auto text-center relative z-20">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F6CF4B]/20 bg-[#F6CF4B]/5 mb-10 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-[#F6CF4B] fill-current" />
                                <span className="text-[#F6CF4B] text-[10px] uppercase tracking-[0.3em] font-bold">{t.newsletter.hero_badge}</span>
                            </div>

                            <h1 className="typo-display-1 text-white mb-8">
                                Wisdom & Grace <br />
                                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#F6CF4B] to-[#F6CF4B]">Delivered.</span>
                            </h1>

                            <p className="typo-body text-white/50 max-w-2xl mx-auto leading-relaxed mb-16">
                                Join over 50,000 believers receiving our weekly pastoral reflections, strategic prayer alerts, and curated theological deep-dives directly to their inbox.
                            </p>

                            <AnimatePresence mode="wait">
                                {!isSubscribed ? (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        onSubmit={handleSubmit}
                                        className="relative group p-2 rounded-full bg-[#060608]/90 border border-white/10 focus-within:border-[#F6CF4B]/40 transition-all duration-500 max-w-xl mx-auto backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)]"
                                    >
                                        <div className="flex flex-col md:flex-row items-center gap-2">
                                            <div className="flex-1 w-full relative">
                                                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-[#F6CF4B]/60 transition-colors" />
                                                <input
                                                    type="email"
                                                    required
                                                    aria-label="Email address"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    placeholder="Enter your best email..."
                                                    className="w-full h-16 bg-transparent border-none focus:ring-0 text-white pl-16 text-sm placeholder:text-white/20 font-[family-name:var(--font-inter)]"
                                                />
                                            </div>
                                            <button
                                                disabled={isLoading}
                                                className="w-full md:w-auto h-16 px-10 bg-[#F6CF4B] text-black font-bold text-[11px] uppercase tracking-widest rounded-full hover:shadow-[0_0_30px_rgba(246,207,75,0.3)] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                                            >
                                                {isLoading ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" /> : "Subscribe"}
                                                <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </motion.form>
                                ) : (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="p-10 rounded-[3rem] bg-[#060608]/90 border border-[#F6CF4B]/40 text-center max-w-xl mx-auto backdrop-blur-3xl shadow-[0_40px_100px_rgba(246,207,75,0.1),_inset_0_0_40px_rgba(255,255,255,0.02)]"
                                    >
                                        <div className="w-20 h-20 rounded-full bg-[#F6CF4B]/10 border border-[#F6CF4B]/20 flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(246,207,75,0.2)]">
                                            <CheckCircle2 className="w-10 h-10 text-[#F6CF4B]" />
                                        </div>
                                        <h3 className="text-3xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">{t.newsletter.success_title}</h3>
                                        <p className="text-white/40 mb-10 text-sm">{t.newsletter.success_subtitle}</p>
                                        <Link
                                            href="/"
                                            className="inline-flex items-center gap-2 text-[#F6CF4B] font-bold text-[10px] uppercase tracking-widest hover:translate-x-1 transition-transform"
                                        >
                                            <ArrowRight className="w-4 h-4 rotate-180" />
                                            {t.newsletter.btn_back}
                                        </Link>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    EDITORIAL PREVIEWS
                ═══════════════════════════ */}
                <section className="py-32 px-6 relative">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-24">
                            <motion.h2 {...fadeUp} className="typo-headline text-white mb-4">Inside the Dispatch</motion.h2>
                            <motion.p {...fadeUp} className="typo-body text-white/40 max-w-xl mx-auto">No spam, no fluff. Just pure, unadulterated biblical truth, field reports, and curated resources.</motion.p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    title: "Theological Essays",
                                    desc: "Carefully reasoned, scripture-saturated essays tackling the complexities of modern faith.",
                                    icon: BookOpen,
                                    img: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=800"
                                },
                                {
                                    title: "Field Reports",
                                    desc: "Encrypted testimonies and high-security updates from our underground church networks.",
                                    icon: Shield,
                                    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=800"
                                },
                                {
                                    title: "Prayer Strategies",
                                    desc: "Targeted intercession points to help you pray effectively for global awakening.",
                                    icon: MessageCircle,
                                    img: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&q=80&w=800"
                                }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    {...fadeUp}
                                    transition={{ delay: i * 0.1, duration: 0.8 }}
                                    className="group relative h-[500px] rounded-[3rem] overflow-hidden border border-white/10"
                                >
                                    <Image src={item.img} alt={item.title} fill className="object-cover transition-transform duration-[2s] group-hover:scale-110 grayscale-[0.5] group-hover:grayscale-0 opacity-40 group-hover:opacity-60" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/60 to-transparent" />

                                    <div className="absolute inset-x-0 bottom-0 p-10 flex flex-col justify-end">
                                        <div className="w-12 h-12 rounded-2xl bg-[#060608]/80 backdrop-blur-2xl border border-[#F6CF4B]/30 flex items-center justify-center mb-6 shadow-xl text-[#F6CF4B]">
                                            <item.icon className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-3xl font-bold text-white mb-4 font-[family-name:var(--font-playfair)]">{item.title}</h3>
                                        <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    NEWSLETTER ARCHIVE
                ═══════════════════════════ */}
                <section className="py-24 px-6 bg-white/[0.01] border-y border-white/[0.05]">
                    <div className="max-w-5xl mx-auto">
                        <div className="flex justify-between items-end mb-12">
                            <div>
                                <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-2">Previous Editions</h2>
                                <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Catch up on what you missed</p>
                            </div>
                            <button className="text-[#F6CF4B] text-[10px] font-bold uppercase tracking-widest hover:underline flex items-center gap-2">
                                View Vault <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            {ARCHIVE.map((doc, idx) => (
                                <motion.div
                                    key={doc.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="group flex flex-col md:flex-row md:items-center justify-between p-8 rounded-3xl bg-[#060608]/80 border border-white/10 hover:border-[#F6CF4B]/40 hover:bg-[#060608]/90 transition-all cursor-pointer backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                                >
                                    <div className="flex items-center gap-6 mb-6 md:mb-0">
                                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#F6CF4B]/10 group-hover:text-[#F6CF4B] text-white/40 transition-colors shrink-0">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white mb-1 font-[family-name:var(--font-playfair)]">{doc.title}</h4>
                                            <p className="text-white/40 text-sm">{doc.desc}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-white/30 shrink-0">
                                        <span className="flex items-center gap-2"><CalendarClock className="w-3.5 h-3.5" /> {doc.date}</span>
                                        <span className="text-[#F6CF4B] flex items-center gap-1 group-hover:translate-x-1 transition-transform">Read <ArrowRight className="w-3.5 h-3.5" /></span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    COMMITMENT
                ═══════════════════════════ */}
                <section className="py-32">
                    <div className="max-w-3xl mx-auto px-6 text-center">
                        <motion.div {...fadeUp}>
                            <Shield className="w-14 h-14 text-[#F6CF4B]/40 mx-auto mb-10" />
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-[family-name:var(--font-playfair)] leading-tight">{t.newsletter.commitment_title}</h2>
                            <p className="text-white/40 text-lg leading-relaxed mb-12">
                                {t.newsletter.commitment_desc}
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-white/30 text-[10px] font-bold uppercase tracking-[0.2em] bg-white/[0.02] py-4 px-8 rounded-full border border-white/5 w-fit mx-auto">
                                <span className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[#F6CF4B]" /> Secure Transport</span>
                                <span className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[#F6CF4B]" /> Never Shared</span>
                                <span className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[#F6CF4B]" /> 1-Click Opt-out</span>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

