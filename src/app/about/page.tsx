"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Heart, Globe, Users, ShieldCheck, Star, Sparkles, Target, Flame } from "lucide-react";
import { useRef } from "react";
import { Navbar, Footer } from "@/components/layout";
import { useLanguage } from "@/context/LanguageContext";

/* ─── Animation Variants ─── */
const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any },
};

/* ─── Particles ─── */
function FloatingParticle({ x, y, size, duration, delay }: { x: string; y: string; size: number; duration: number; delay: number }) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none opacity-20 bg-[radial-gradient(circle,_rgba(246,207,75,0.15)_0%,_transparent_70%)] [left:var(--p-x)] [top:var(--p-y)] [width:var(--p-s)] [height:var(--p-s)]"
            style={{
                "--p-x": x,
                "--p-y": y,
                "--p-s": `${size}px`
            } as any}
            animate={{ y: [0, -40, 0], opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
        />
    );
}

/* ─── Main Page ─── */
export default function AboutPage() {
    const { t } = useLanguage();
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const STATS = [
        { number: "50K+", label: t.about.stats.impacted, icon: Users },
        { number: "152", label: t.about.stats.countries, icon: Globe },
        { number: "12K+", label: t.about.stats.prayers, icon: Heart },
        { number: "100%", label: t.about.stats.free, icon: ShieldCheck },
    ];

    const BELIEFS = [
        { title: t.about.beliefs.bible_title, desc: t.about.beliefs.bible_desc },
        { title: t.about.beliefs.one_god_title, desc: t.about.beliefs.one_god_desc },
        { title: t.about.beliefs.jesus_title, desc: t.about.beliefs.jesus_desc },
        { title: t.about.beliefs.salvation_title, desc: t.about.beliefs.salvation_desc },
        { title: t.about.beliefs.church_title, desc: t.about.beliefs.church_desc },
    ];

    const TIMELINE = [
        { year: "2018", title: t.about.timeline.item1_title, desc: t.about.timeline.item1_desc },
        { year: "2020", title: t.about.timeline.item2_title, desc: t.about.timeline.item2_desc },
        { year: "2022", title: t.about.timeline.item3_title, desc: t.about.timeline.item3_desc },
        { year: "2024", title: t.about.timeline.item4_title, desc: t.about.timeline.item4_desc },
    ];

    return (
        <>
            <Navbar />
            <main className="overflow-hidden bg-[#09090B] cinematic-grain">

                {/* ═══════════════════════════
                    CINEMATIC HERO
                ═══════════════════════════ */}
                <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
                    <motion.div
                        className="absolute inset-0 z-0 [transform:translateY(var(--y-p))]"
                        style={{ "--y-p": heroY } as any}
                    >
                        <div className="absolute inset-0 bg-[#09090B]" />
                        <Image
                            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000"
                            alt="The Vision"
                            fill
                            className="object-cover opacity-30 brightness-50"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,_rgba(246,207,75,0.06)_0%,_transparent_70%)]" />

                        {/* Particles */}
                        <FloatingParticle x="15%" y="25%" size={250} duration={10} delay={0} />
                        <FloatingParticle x="75%" y="20%" size={200} duration={13} delay={2} />
                        <FloatingParticle x="50%" y="60%" size={300} duration={11} delay={1} />
                    </motion.div>

                    <motion.div
                        className="max-w-4xl mx-auto px-6 relative z-10 text-center [opacity:var(--h-o)]"
                        style={{ "--h-o": heroOpacity } as any}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F6CF4B]/20 bg-[#F6CF4B]/5 mb-10"
                        >
                            <Star className="w-3.5 h-3.5 text-[#F6CF4B] fill-current" />
                            <span className="text-[#F6CF4B] text-xs uppercase tracking-[0.3em] font-bold">{t.about.hero_badge}</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as any }}
                            className="typo-display-1 text-white mb-8"
                        >
                            {t.about.hero_title_top} <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#F6CF4B] to-[#F6CF4B]">{t.about.hero_title_accent}</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.4 }}
                            className="typo-body text-white/70 max-w-2xl mx-auto leading-relaxed"
                        >
                            {t.about.hero_subtitle}
                        </motion.p>
                    </motion.div>
                </section>

                {/* ═══════════════════════════
                    IMPACT STATS
                ═══════════════════════════ */}
                <section className="py-20 border-y border-white/[0.05] bg-white/[0.01]">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                            {STATS.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <stat.icon className="w-5 h-5 text-[#F6CF4B] mx-auto mb-4" />
                                    <div className="text-4xl md:text-5xl text-white font-bold mb-2 font-[family-name:var(--font-playfair)] tracking-tighter">{stat.number}</div>
                                    <div className="typo-caption text-white/40 uppercase tracking-[0.2em] font-bold">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    TIMELINE OF GRACE
                ═══════════════════════════ */}
                <section className="py-24 md:py-32 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#F6CF4B]/20 to-transparent hidden md:block" />

                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div {...fadeUp} className="text-center mb-24">
                            <p className="typo-caption text-[#F6CF4B] font-bold uppercase tracking-[0.3em] mb-4">{t.about.timeline.badge}</p>
                            <h2 className="typo-headline text-white">{t.about.timeline.title}</h2>
                        </motion.div>

                        <div className="space-y-24 md:space-y-48">
                            {TIMELINE.map((item, i) => (
                                <motion.div
                                    key={item.year}
                                    initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                    className={`relative flex flex-col md:flex-row items-center gap-12 ${i % 2 === 0 ? "" : "md:flex-row-reverse"}`}
                                >
                                    {/* Timeline Dot */}
                                    <div className="absolute left-1/2 -translate-x-1/2 top-0 md:top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#F6CF4B] shadow-[0_0_20px_#F6CF4B] z-20 hidden md:block" />

                                    <div className="flex-1 text-center md:text-right w-full">
                                        <div className={`space-y-4 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                                            <span className="text-6xl md:text-8xl font-bold text-white/[0.05] font-[family-name:var(--font-playfair)] block leading-none">{item.year}</span>
                                            <h3 className="text-2xl md:text-3xl font-bold text-white font-[family-name:var(--font-playfair)]">{item.title}</h3>
                                            <p className="typo-body text-white/50 leading-relaxed max-w-md mx-auto md:mx-0 inline-block font-[family-name:var(--font-inter)]">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex-1" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    GLOBAL PULSE MAP
                ═══════════════════════════ */}
                <section className="py-24 md:py-32 bg-white/[0.01] overflow-hidden">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <motion.div {...fadeUp}>
                                <div className="inline-flex items-center gap-2 text-[#F6CF4B] mb-8 font-bold text-xs uppercase tracking-widest">
                                    <Globe className="w-4 h-4" /> {t.about.global.badge}
                                </div>
                                <h2 className="typo-headline text-white mb-8">
                                    {t.about.global.title_top} <br />
                                    <span className="italic text-white/30 text-3xl md:text-4xl">{t.about.global.title_accent}</span>
                                </h2>
                                <p className="typo-body text-white/60 mb-8 max-w-lg">
                                    {t.about.global.desc}
                                </p>
                                <div className="grid grid-cols-2 gap-8">
                                    <div>
                                        <div className="text-3xl text-white font-bold font-[family-name:var(--font-playfair)] tracking-tighter">150+</div>
                                        <div className="typo-caption text-white/40 uppercase tracking-widest font-bold">{t.about.global.nations}</div>
                                    </div>
                                    <div>
                                        <div className="text-3xl text-white font-bold font-[family-name:var(--font-playfair)] tracking-tighter">12+</div>
                                        <div className="typo-caption text-white/40 uppercase tracking-widest font-bold">{t.about.global.languages}</div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="relative aspect-square md:aspect-video rounded-[3rem] bg-white/[0.02] border border-white/[0.05] overflow-hidden group"
                            >
                                <div className="absolute inset-0 opacity-20 transition-opacity duration-1000 group-hover:opacity-40">
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,207,75,0.1)_0%,transparent_70%)]" />
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,_rgba(255,255,255,0.05)_1px,_transparent_0)] bg-[length:24px_24px]" />
                                </div>
                                {[
                                    { x: "20%", y: "30%", d: 0 },
                                    { x: "45%", y: "40%", d: 2 },
                                    { x: "70%", y: "25%", d: 1 },
                                    { x: "35%", y: "60%", d: 3 },
                                    { x: "60%", y: "70%", d: 0.5 },
                                    { x: "85%", y: "55%", d: 2.5 },
                                ].map((orb, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute w-2 h-2 rounded-full bg-[#F6CF4B] shadow-[0_0_15px_#F6CF4B] [left:var(--o-x)] [top:var(--o-y)]"
                                        style={{ "--o-x": orb.x, "--o-y": orb.y } as any}
                                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 3, delay: orb.d, repeat: Infinity }}
                                    />
                                ))}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Globe className="w-32 h-32 text-white/[0.03] animate-pulse" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    EDITORIAL MISSION
                ═══════════════════════════ */}
                <section className="py-24 md:py-32">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                            <motion.div {...fadeUp}>
                                <div className="inline-flex items-center gap-2 text-[#F6CF4B] mb-8 font-bold text-xs uppercase tracking-widest">
                                    <Target className="w-4 h-4" /> {t.about.purpose.badge}
                                </div>
                                <h2 className="typo-headline text-white mb-8">
                                    {t.about.purpose.title_top} <br />
                                    <span className="italic text-white/30 text-3xl md:text-4xl">{t.about.purpose.title_accent}</span>
                                </h2>
                                <div className="space-y-8 typo-body text-white/60">
                                    <p>{t.about.purpose.desc1}</p>
                                    <p>{t.about.purpose.desc2}</p>
                                    <div className="pt-8 border-t border-white/[0.06] flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-[#F6CF4B]/10 flex items-center justify-center">
                                            <Flame className="w-6 h-6 text-[#F6CF4B]" />
                                        </div>
                                        <p className="text-white font-bold italic text-sm">{t.about.purpose.free_always}</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl group"
                            >
                                <Image
                                    src="https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&q=80&w=900"
                                    alt="Foundation of prayer"
                                    fill
                                    className="object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />
                                <div className="absolute bottom-8 left-8 right-8">
                                    <p className="typo-caption text-[#F6CF4B] font-bold uppercase tracking-[0.3em] mb-2">{t.about.purpose.foundation_badge}</p>
                                    <p className="text-white text-xl font-bold font-[family-name:var(--font-playfair)] italic">{t.about.purpose.foundation_title}</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    SIGNATURE VISION
                ═══════════════════════════ */}
                <section className="py-24 md:py-40 relative overflow-hidden">
                    <div className="max-w-4xl mx-auto px-6 relative z-10">
                        <motion.div {...fadeUp} className="text-center">
                            <h2 className="typo-headline text-white mb-12">{t.about.vision.title}</h2>
                            <div className="relative p-12 md:p-20 bg-[#060608]/80 border border-white/10 rounded-[4rem] backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)]">
                                <blockquote className="text-2xl md:text-3xl text-white/80 leading-relaxed italic font-[family-name:var(--font-playfair)] block mb-12">
                                    &ldquo;{t.about.vision.quote}&rdquo;
                                </blockquote>

                                <div className="flex flex-col items-center gap-4">
                                    <div className="typo-caption text-[#F6CF4B] font-bold tracking-[0.2em] uppercase">{t.about.vision.visionary}</div>
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                        className="h-16 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity"
                                    >
                                        <span className="text-4xl font-[family-name:var(--font-playfair)] italic text-white/60 tracking-tighter">{t.about.vision.signature}</span>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    WHAT WE BELIEVE
                ═══════════════════════════ */}
                <section className="py-24 md:py-32 bg-white/[0.01] border-y border-white/[0.04]">
                    <div className="max-w-4xl mx-auto px-6">
                        <motion.div {...fadeUp} className="text-center mb-16 px-4">
                            <p className="typo-caption text-[#F6CF4B] font-bold uppercase tracking-[0.3em] mb-4">{t.about.beliefs.badge}</p>
                            <h2 className="typo-headline text-white">{t.about.beliefs.title}</h2>
                        </motion.div>

                        <div className="grid gap-4">
                            {BELIEFS.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group flex gap-8 p-10 bg-[#060608]/80 backdrop-blur-3xl border border-white/10 rounded-[2rem] hover:border-[#F6CF4B]/40 hover:shadow-[0_0_60px_rgba(246,207,75,0.15)] transition-all duration-500"
                                >
                                    <div className="text-[#F6CF4B]/20 text-5xl font-bold font-[family-name:var(--font-playfair)] group-hover:text-[#F6CF4B]/40 transition-colors shrink-0">
                                        0{i + 1}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl text-white font-bold mb-3 group-hover:text-[#F6CF4B] transition-colors font-[family-name:var(--font-playfair)]">{item.title}</h3>
                                        <p className="typo-body text-white/50 leading-relaxed">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    FINAL CTA
                ═══════════════════════════ */}
                <section className="py-32 relative overflow-hidden text-center">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(246,207,75,0.08) 0%,transparent_70%)]" />
                    <div className="max-w-4xl mx-auto px-6 relative z-10">
                        <motion.div {...fadeUp}>
                            <Sparkles className="w-14 h-14 text-[#F6CF4B]/40 mx-auto mb-10" />
                            <h2 className="typo-display-2 text-white mb-8">
                                {t.about.cta.title_top} <span className="italic text-[#F6CF4B]">{t.about.cta.title_accent}</span>
                            </h2>
                            <p className="typo-body text-white/60 mb-14 max-w-2xl mx-auto leading-relaxed">
                                {t.about.cta.desc}
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link
                                    href="/donate"
                                    className="group inline-flex items-center gap-3 h-16 px-12 bg-[#F6CF4B] text-black font-bold text-lg rounded-full hover:shadow-[0_0_60px_rgba(246,207,75,0.35)] hover:scale-105 transition-all duration-300 typo-button"
                                >
                                    {t.about.cta.btn_support}
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 h-16 px-10 border border-white/10 text-white font-semibold text-lg rounded-full hover:bg-white/5 transition-all duration-300 typo-button"
                                >
                                    {t.about.cta.btn_contact}
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
