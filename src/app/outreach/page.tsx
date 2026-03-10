"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import {
    Target, Gift, Zap, ExternalLink, ArrowRight, MapPin, Calendar, HandHeart,
    ShieldAlert, Heart, Globe, Flame, CheckCircle2, Search, PlayCircle
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Mock impact counter logic
function AnimatedCounter({ end, label }: { end: string, label: string }) {
    return (
        <div className="flex flex-col items-center justify-center p-8 rounded-3xl bg-[#060608]/80 backdrop-blur-3xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <span className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] text-[#F6CF4B] mb-2">{end}</span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-white/40">{label}</span>
        </div>
    );
}

export default function OutreachPage() {
    const { t, dir } = useLanguage();

    // Scroll Effects
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const PROJECTS = [
        {
            id: "silent-bibles",
            title: "The Silent Bread",
            subtitle: "Digital Bibles & Encrypted Scriptures",
            desc: "Delivering fully encrypted scripture apps to believers in the top 50 most restricted nations where owning a Bible is a severe criminal offense.",
            impact: "125,000+ Downloads",
            status: "Urgent Mission",
            image: "https://images.unsplash.com/photo-1544411047-c45ba28fae05?auto=format&fit=crop&q=80&w=1200",
            percentage: 85
        },
        {
            id: "orphans-hope",
            title: "Seeds of Grace",
            subtitle: "Holistic Care for War-Torn Orphans",
            desc: "Providing safe housing, trauma-informed care, and Gospel-centered education to children displaced by conflict in Eastern Europe and the Middle East.",
            impact: "450 Children Fully Sponsored",
            status: "Active Ongoing",
            image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200",
            percentage: 60
        },
        {
            id: "media-missions",
            title: "Cinematic Parables",
            subtitle: "High-End Localized Gospel Films",
            desc: "Producing world-class cinematic stories that communicate the Gospel to unreached linguistic groups in their own heart language.",
            impact: "2.4M Verified Regional Views",
            status: "Steady Growth",
            image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=1200",
            percentage: 45
        }
    ];

    const [formState, setFormState] = useState("idle"); // idle, loading, success

    const handleVolunteerSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState("loading");
        setTimeout(() => setFormState("success"), 2000);
    }

    return (
        <div className="min-h-screen bg-[#09090B] text-white selection:bg-[#F6CF4B] selection:text-black cinematic-grain" dir={dir}>
            <Navbar />

            {/* ═══════════════════════════
                HERO SECTION
            ═══════════════════════════ */}
            <section ref={heroRef} className="relative min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-white/[0.05]">
                <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
                    <Image
                        src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=2400"
                        alt="Global Compassion"
                        fill
                        className="object-cover opacity-30 brightness-[0.4] grayscale"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(246,207,75,0.08)_0%,_transparent_60%)]" />
                </motion.div>

                <motion.div
                    className="max-w-5xl mx-auto px-6 relative z-10 text-center mt-20"
                    style={{ opacity: heroOpacity }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-[#F6CF4B] text-[10px] font-bold tracking-[0.3em] uppercase mb-8"
                    >
                        <Flame className="w-4 h-4" /> The Front Lines
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 1 }}
                        className="typo-display-1 text-white leading-tight mb-8"
                    >
                        Love in <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#F6CF4B]">Action.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 1 }}
                        className="typo-body text-white/60 max-w-2xl mx-auto leading-relaxed"
                    >
                        We are called to be the hands and feet of Jesus. Join us in carrying the light of the Gospel to the darkest and most desperate corners of the earth.
                    </motion.p>
                </motion.div>
            </section>

            <main className="relative z-20">
                {/* ═══════════════════════════
                    IMPACT STATS
                ═══════════════════════════ */}
                <section className="py-20 bg-black/50 border-b border-white/[0.05]">
                    <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                        <AnimatedCounter end="152" label="Nations Reached" />
                        <AnimatedCounter end="2.4M" label="Gospel Tracts" />
                        <AnimatedCounter end="12K+" label="Bibles Safely Delivered" />
                        <AnimatedCounter end="100%" label="Donations to Field" />
                    </div>
                </section>

                {/* ═══════════════════════════
                    STRATEGIC MISSIONS (CASE STUDIES)
                ═══════════════════════════ */}
                <section className="py-32 px-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-24">
                            <h2 className="typo-headline text-white mb-6">Active Campaigns</h2>
                            <p className="typo-body text-white/40 max-w-xl mx-auto">Where we are currently directing our resources, prayers, and manpower. Click to view detailed impact reports.</p>
                        </div>

                        <div className="space-y-32">
                            {PROJECTS.map((project, idx) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                    className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
                                >
                                    {/* Image Side */}
                                    <div className="w-full lg:w-1/2">
                                        <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden group border border-white/[0.08]">
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-80" />

                                            <div className="absolute bottom-8 left-8 right-8">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <div className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/20">
                                                        <MapPin className="w-4 h-4 text-[#F6CF4B]" />
                                                    </div>
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white drop-shadow-md">Strategic Zone</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content Side */}
                                    <div className="w-full lg:w-1/2 space-y-8">
                                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6CF4B]">
                                            <Target className="w-3.5 h-3.5" />
                                            {project.status}
                                        </div>

                                        <div>
                                            <h3 className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:var(--font-playfair)] text-white">{project.title}</h3>
                                            <p className="text-xl text-white/50 font-[family-name:var(--font-playfair)] italic mb-6">{project.subtitle}</p>
                                            <p className="typo-body text-white/70 leading-relaxed border-l-2 border-[#F6CF4B]/50 pl-6">
                                                {project.desc}
                                            </p>
                                        </div>

                                        <div className="bg-[#060608]/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
                                            <div className="flex justify-between items-end mb-4">
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Current Impact</span>
                                                <span className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[#F6CF4B]">{project.impact}</span>
                                            </div>
                                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${project.percentage}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1.5, delay: 0.5 }}
                                                    className="h-full bg-gradient-to-r from-[#FFD700] to-[#F6CF4B]"
                                                />
                                            </div>
                                        </div>

                                        <Link
                                            href={`/donate?project=${project.id}`}
                                            className="inline-flex items-center gap-4 px-10 h-16 bg-[#F6CF4B] text-black font-bold uppercase tracking-[0.2em] text-xs rounded-full hover:shadow-[0_0_40px_rgba(246,207,75,0.4)] transition-all group w-full justify-center md:w-auto md:justify-start"
                                        >
                                            Fund this Mission
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    SECURITY PROTOCOL BANNER
                ═══════════════════════════ */}
                <section className="py-20 bg-[#F6CF4B]/[0.02] border-y border-[#F6CF4B]/10">
                    <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
                        <div className="w-24 h-24 rounded-full bg-[#F6CF4B]/10 flex items-center justify-center shrink-0 border border-[#F6CF4B]/20">
                            <ShieldAlert className="w-10 h-10 text-[#F6CF4B]" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-[#F6CF4B] uppercase tracking-widest mb-3">Security Protocol Active</h4>
                            <p className="typo-body text-white/60">
                                Due to the sensitive nature of our front-line missions in restricted nations, identifying details of our partners, specific location coordinates, and unblurred photos are kept strictly within our secure intercession network. Access requires verified pastoral clearance.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    VOLUNTEER / PARTNER FORM
                ═══════════════════════════ */}
                <section className="py-32 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(246,207,75,0.05)_0%,_transparent_60%)]" />

                    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
                        <div>
                            <HandHeart className="w-16 h-16 text-[#F6CF4B] mb-8" />
                            <h2 className="typo-display-2 text-white mb-6">Become a <span className="italic text-[#F6CF4B]">Sender.</span></h2>
                            <p className="typo-body text-white/50 mb-10">
                                We partner with passionate individuals, local churches, and Kingdom-minded businesses to scale our impact. Fill out the expression of interest form to see how your specific skills or resources can be utilized on the front lines.
                            </p>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.05]">
                                    <Globe className="w-6 h-6 text-[#F6CF4B] mb-4" />
                                    <h4 className="font-bold text-white mb-2">Translation</h4>
                                    <p className="text-xs text-white/40 leading-relaxed font-[family-name:var(--font-inter)]">Help us localize apps and cinematic content into new languages.</p>
                                </div>
                                <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.05]">
                                    <Target className="w-6 h-6 text-[#F6CF4B] mb-4" />
                                    <h4 className="font-bold text-white mb-2">Logistics</h4>
                                    <p className="text-xs text-white/40 leading-relaxed font-[family-name:var(--font-inter)]">Assist in organizing secure hardware deliveries to restricted zones.</p>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Form */}
                        <div className="bg-[#060608]/90 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 md:p-14 shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F6CF4B]/5 blur-[100px] pointer-events-none" />

                            {formState === "success" ? (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 relative z-10">
                                    <div className="w-20 h-20 bg-[#F6CF4B]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 className="w-10 h-10 text-[#F6CF4B]" />
                                    </div>
                                    <h3 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">Application Received</h3>
                                    <p className="text-white/50 mb-8">Our missions director will review your profile and reach out shortly.</p>
                                    <button onClick={() => setFormState("idle")} className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6CF4B] hover:underline">Submit Another</button>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleVolunteerSubmit} className="space-y-6 relative z-10">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2 block ml-2">Name</label>
                                            <input type="text" required aria-label="Name" className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-5 text-white focus:border-[#F6CF4B]/50 focus:outline-none transition-colors" placeholder="Jane Doe" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2 block ml-2">Email</label>
                                            <input type="email" required aria-label="Email" className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-5 text-white focus:border-[#F6CF4B]/50 focus:outline-none transition-colors" placeholder="jane@church.com" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2 block ml-2">Area of Interest</label>
                                        <select aria-label="Select Area of Interest" className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-5 text-white focus:border-[#F6CF4B]/50 focus:outline-none transition-colors appearance-none cursor-pointer">
                                            <option className="bg-[#111]">Financial Partnership</option>
                                            <option className="bg-[#111]">Translation & Localization</option>
                                            <option className="bg-[#111]">Digital Security / Tech</option>
                                            <option className="bg-[#111]">Logistics & Coordination</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2 block ml-2">Your Message</label>
                                        <textarea required rows={4} aria-label="Your Message" className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-5 text-white focus:border-[#F6CF4B]/50 focus:outline-none transition-colors resize-none" placeholder="Tell us about yourself and your church/org..." />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={formState === "loading"}
                                        className="w-full h-16 bg-white text-black font-bold uppercase tracking-widest text-[11px] rounded-xl hover:bg-[#F6CF4B] transition-colors flex items-center justify-center gap-3 disabled:opacity-50"
                                    >
                                        {formState === "loading" ? "Submitting..." : "Apply to Volunteer"}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

