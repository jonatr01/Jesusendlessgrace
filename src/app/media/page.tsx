"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

function TiltVideoCard({ children, className }: { children: React.ReactNode, className?: string }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className={`relative perspective-1000 ${className}`}
        >
            {children}
        </motion.div>
    );
}
import { Play, PlayCircle, Clock, Share2, Star, Sparkles, ChevronRight, PlaySquare, Film, Music, Mic2, ArrowRight, Volume2, Info, BookOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import DivineGuide from "@/components/portal/DivineGuide";
import { useLanguage } from "@/context/LanguageContext";
import { MEDIA_VAULT, SOUNDSCAPES } from "@/lib/spiritualData";

const CATEGORIES = ["All", "parables", "teachings", "worship", "interviews"];

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any },
};

export default function MediaPage() {
    const { t } = useLanguage();
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedVideo, setSelectedVideo] = useState<typeof MEDIA_VAULT[0] | null>(null);
    const [playingSoundscape, setPlayingSoundscape] = useState<typeof SOUNDSCAPES[0] | null>(null);

    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

    const filteredContent = activeCategory === "All"
        ? MEDIA_VAULT
        : MEDIA_VAULT.filter(item => item.category === activeCategory);

    const featuredVideo = MEDIA_VAULT.find(v => v.featured);

    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] cinematic-grain">
            <Navbar />

            <main className="overflow-hidden">
                {/* ═══════════════════════════
                    CINEMATIC HERO
                ═══════════════════════════ */}
                <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-white/[0.05]">
                    <motion.div
                        className="absolute inset-0 z-0"
                        style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
                    >
                        <div className="absolute inset-0 bg-[#09090B]/60 z-10" />
                        <Image
                            src={featuredVideo?.image || "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=2400"}
                            alt="Featured content"
                            fill
                            className="object-cover scale-110 blur-[2px] opacity-40 brightness-50"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B] z-10" />
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_top,_rgba(246,207,75,0.08)_0%,_transparent_60%)] z-10" />
                    </motion.div>

                    <div className="max-w-6xl mx-auto px-6 relative z-20 w-full mt-20">
                        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md mb-10">
                                <Sparkles className="w-3.5 h-3.5 text-[#F6CF4B] fill-current" />
                                <span className="text-[#F6CF4B] text-[10px] uppercase tracking-[0.3em] font-bold">{t.media.hero_badge}</span>
                            </div>

                            <div className="grid lg:grid-cols-2 gap-16 items-center">
                                <div>
                                    <h1 className="typo-display-1 text-white mb-8">
                                        {t.media.hero_title_top} <br />
                                        <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#F6CF4B] to-[#F6CF4B]">{t.media.hero_title_bottom}</span>
                                    </h1>
                                    <p className="typo-body text-white/50 max-w-xl leading-relaxed mb-10">
                                        {t.media.hero_subtitle} Immerse yourself in hours of deep theological teachings, spontaneous worship sessions, and cinematic parables designed to elevate your spirit.
                                    </p>
                                    <div className="flex flex-wrap gap-4">
                                        <button
                                            onClick={() => setSelectedVideo(featuredVideo!)}
                                            className="group inline-flex items-center gap-3 h-16 px-10 bg-[#F6CF4B] text-black font-bold uppercase tracking-widest text-[11px] rounded-full hover:shadow-[0_0_60px_rgba(246,207,75,0.4)] hover:scale-105 transition-all duration-300"
                                        >
                                            <Play className="fill-current w-5 h-5" />
                                            {t.media.btn_watch_latest}
                                        </button>
                                        <button className="inline-flex items-center gap-3 h-16 px-10 border border-white/10 text-white font-bold uppercase tracking-widest text-[11px] rounded-full hover:bg-white/5 transition-all duration-300">
                                            {t.media.btn_library_details}
                                        </button>
                                    </div>
                                </div>

                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    className="relative aspect-video rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group cursor-pointer"
                                    onClick={() => setSelectedVideo(featuredVideo!)}
                                >
                                    <Image src={featuredVideo?.image || "https://images.unsplash.com/photo-1518609878373-06d740f60d8b"} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-[2s] grayscale-[0.3] group-hover:grayscale-0" />
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-[0_0_40px_rgba(246,207,75,0.2)]">
                                            <Play className="w-10 h-10 text-[#F6CF4B] fill-current" />
                                        </div>
                                    </div>
                                    <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                                        <div className="bg-black/60 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-[#F6CF4B]">
                                            {featuredVideo?.duration || "1:45:00"}
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    SACRED SOUNDSCAPES
                ═══════════════════════════ */}
                <section className="py-32 relative z-10 px-6 border-b border-white/[0.05]">
                    <div className="max-w-7xl mx-auto">
                        <motion.div {...fadeUp} className="mb-20 text-center">
                            <Volume2 className="w-10 h-10 text-[#F6CF4B] animate-pulse mx-auto mb-6 opacity-60" />
                            <h2 className="typo-headline text-white mb-6">{t.media.soundscapes_title}</h2>
                            <p className="typo-body text-white/40 max-w-2xl mx-auto">{t.media.soundscapes_subtitle}</p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {SOUNDSCAPES.map((s, idx) => (
                                <motion.div
                                    key={s.id}
                                    {...fadeUp}
                                    transition={{ delay: idx * 0.1 }}
                                    className={`relative p-10 rounded-[3rem] transition-all duration-700 cursor-pointer group overflow-hidden ${playingSoundscape?.id === s.id
                                        ? "bg-[#060608]/90 backdrop-blur-3xl border border-[#F6CF4B]/40 shadow-[0_0_60px_rgba(246,207,75,0.15),_inset_0_0_30px_rgba(255,255,255,0.02)]"
                                        : "bg-[#060608]/80 backdrop-blur-xl border border-white/10 hover:border-[#F6CF4B]/30 hover:shadow-[0_0_40px_rgba(246,207,75,0.1)]"
                                        }`}
                                    onClick={() => setPlayingSoundscape(playingSoundscape?.id === s.id ? null : s)}
                                >
                                    {/* Animated Ring background */}
                                    {playingSoundscape?.id === s.id && (
                                        <motion.div
                                            animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1], backgroundColor: s.color }}
                                            transition={{ duration: 4, repeat: Infinity }}
                                            className="absolute inset-0 rounded-full blur-[80px]"
                                        />
                                    )}

                                    <div className="relative z-10 flex items-start justify-between">
                                        <div>
                                            <motion.div
                                                animate={{ backgroundColor: `${s.color}20`, color: s.color }}
                                                className="w-16 h-16 rounded-[2rem] flex items-center justify-center mb-8 shadow-xl transition-transform group-hover:scale-110 border"
                                                style={{ borderColor: `${s.color}40` }}
                                            >
                                                {playingSoundscape?.id === s.id ? <Volume2 className="w-6 h-6 animate-pulse" /> : <Music className="w-6 h-6" />}
                                            </motion.div>
                                            <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)] mb-3">{s.title}</h3>
                                            <p className="text-white/40 text-sm mb-6 leading-relaxed line-clamp-2">{s.desc}</p>
                                        </div>
                                    </div>

                                    <div className="mt-8 flex items-center justify-between border-t border-white/[0.05] pt-6">
                                        <motion.span
                                            animate={{ color: s.color }}
                                            className="text-[10px] font-black uppercase tracking-widest text-[#F6CF4B]"
                                        >
                                            {s.focus}
                                        </motion.span>
                                        <div className="flex items-center gap-4">
                                            <span className="text-white/30 text-[10px] font-bold uppercase tracking-widest">{s.duration}</span>
                                            <button className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${playingSoundscape?.id === s.id ? "bg-[#F6CF4B] text-black" : "bg-white/[0.05] text-white/50 group-hover:bg-white/10 group-hover:text-white"
                                                }`}>
                                                {playingSoundscape?.id === s.id ? <Clock className="w-5 h-5 animate-spin-slow" /> : <Play className="w-5 h-5 ml-1" />}
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    LIBRARY SECTION
                ═══════════════════════════ */}
                <section className="py-32 relative z-10 px-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
                            <motion.div {...fadeUp} className="max-w-xl">
                                <h2 className="typo-headline text-white mb-6">{t.media.library_title}</h2>
                                <p className="typo-body text-white/50">{t.media.library_subtitle}</p>
                            </motion.div>

                            <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="flex flex-wrap gap-3">
                                {Object.entries(t.media.categories).map(([key, label]) => (
                                    <button
                                        key={key}
                                        onClick={() => setActiveCategory(key === 'all' ? 'All' : (label as string))}
                                        className={`px-8 py-4 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-300 border ${activeCategory === (key === 'all' ? 'All' : label)
                                            ? "bg-[#F6CF4B] text-black border-[#F6CF4B] shadow-[0_0_30px_rgba(246,207,75,0.3)]"
                                            : "bg-white/[0.02] text-white/40 border-white/[0.05] hover:bg-white/[0.05] hover:text-white"
                                            }`}
                                    >
                                        {label as string}
                                    </button>
                                ))}
                            </motion.div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <AnimatePresence mode="popLayout">
                                {filteredContent.map((item, i) => {
                                    const translatedCategory = (t.media.categories as any)[item.category.toLowerCase().split(' ').pop() || ''] || item.category;
                                    return (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.5, delay: i * 0.05 }}
                                            className="group relative"
                                        >
                                            <TiltVideoCard>
                                                <div
                                                    className="relative aspect-[4/5] rounded-[3rem] overflow-hidden cursor-pointer border border-white/10 bg-[#060608]/80 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.5)] transition-all duration-700 hover:border-[#F6CF4B]/40 hover:shadow-[0_0_80px_rgba(246,207,75,0.15),_inset_0_0_30px_rgba(255,255,255,0.02)]"
                                                    onClick={() => setSelectedVideo(item)}
                                                >
                                                    <Image src={item.image} alt={item.title} fill className="object-cover grayscale-[0.4] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s]" />

                                                    <div style={{ transform: "translateZ(30px)" }} className="absolute inset-x-6 bottom-6 p-8 rounded-[2.5rem] bg-black/60 backdrop-blur-xl border border-white/10 group-hover:translate-y-0 transition-transform duration-500">
                                                        <div className="flex items-center gap-3 mb-4">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-[#F6CF4B] animate-pulse" />
                                                            <span className="text-[#F6CF4B]/80 text-[10px] font-bold uppercase tracking-widest">{translatedCategory}</span>
                                                        </div>
                                                        <h3 className="text-2xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)] leading-snug">{item.title}</h3>

                                                        <div className="flex items-center justify-between border-t border-white/10 pt-6">
                                                            <div className="flex items-center gap-4">
                                                                <div className="flex items-center gap-2 text-[10px] text-white/50 font-bold uppercase tracking-widest">
                                                                    <Clock className="w-4 h-4 text-[#F6CF4B]/40" /> {item.duration}
                                                                </div>
                                                            </div>
                                                            <div className="w-12 h-12 rounded-full bg-[#F6CF4B] flex items-center justify-center text-black shadow-lg group-hover:scale-110 transition-transform">
                                                                <Play className="w-5 h-5 fill-current ml-1" />
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div style={{ transform: "translateZ(40px)" }} className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                        <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                                                            <Share2 className="w-5 h-5" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </TiltVideoCard>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════
                    CALL TO ACTION
                ═══════════════════════════ */}
                <section className="py-40 relative overflow-hidden bg-[#0D0D10] border-y border-white/[0.05]">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-[#111118] to-transparent pointer-events-none blur-[100px]" />
                    <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                        <motion.div {...fadeUp}>
                            <Star className="w-14 h-14 text-[#F6CF4B]/40 mx-auto mb-10" />
                            <h2 className="typo-display-2 text-white mb-8" dangerouslySetInnerHTML={{ __html: t.media.cta_title.replace('text-[#F6CF4B]', 'text-[#F6CF4B]') }} />
                            <p className="typo-body text-white/50 max-w-2xl mx-auto mb-16">
                                {t.media.cta_subtitle} Join the inner circle to receive unreleased teachings and encrypted devotionals.
                            </p>
                            <Link
                                href="/newsletter"
                                className="group inline-flex items-center justify-center gap-3 h-20 px-16 bg-[#F6CF4B] text-black font-bold uppercase tracking-widest text-[11px] rounded-[2rem] hover:shadow-[0_0_60px_rgba(246,207,75,0.4)] transition-all duration-300 hover:scale-[1.02]"
                            >
                                {t.media.btn_get_access}
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    </div>
                </section>
            </main>

            <Footer />

            {/* ═══════════════════════════
                VIDEO PLAYER MODAL
            ═══════════════════════════ */}
            <AnimatePresence>
                {selectedVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-12 bg-black/95 backdrop-blur-2xl"
                        onClick={() => setSelectedVideo(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 40 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 40 }}
                            transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
                            className="w-full max-w-6xl aspect-video rounded-[3rem] overflow-hidden bg-[#060608]/90 backdrop-blur-3xl border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8),_inset_0_0_50px_rgba(255,255,255,0.02)] relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="absolute inset-0 flex items-center justify-center bg-[#09090B] bg-[url('https://images.unsplash.com/photo-1518609878373-06d740f60d8b')] bg-cover grayscale-[0.5] opacity-20" />
                            <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                                <div className="text-center px-6 max-w-2xl">
                                    <div className="mb-12">
                                        <PlayCircle className="w-24 h-24 text-[#F6CF4B]/40 mx-auto mb-8 animate-pulse" />
                                        <h3 className="text-2xl font-bold text-white tracking-widest uppercase mb-6 font-[family-name:var(--font-playfair)]">{t.media.modal_initializing}</h3>
                                        <div className="flex items-center justify-center gap-4 opacity-60">
                                            <div className="h-[1px] w-12 bg-[#F6CF4B]/40" />
                                            <p className="text-[#F6CF4B] text-[10px] uppercase tracking-[0.4em] font-black animate-pulse">{t.media.modal_connecting}</p>
                                            <div className="h-[1px] w-12 bg-[#F6CF4B]/40" />
                                        </div>
                                    </div>

                                    {/* Revelation Metadata */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="text-left p-10 rounded-[2.5rem] bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-2xl"
                                    >
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="w-10 h-10 rounded-xl bg-[#F6CF4B]/10 border border-[#F6CF4B]/20 flex items-center justify-center">
                                                <BookOpen className="w-5 h-5 text-[#F6CF4B]" />
                                            </div>
                                            <div>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-[#F6CF4B]/50 block mb-1">{t.media.label_foundation}</span>
                                                <p className="text-white font-bold text-base tracking-wide">{selectedVideo.foundation}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4 p-6 bg-white/[0.02] rounded-2xl border border-white/5">
                                            <div className="w-10 h-10 rounded-xl bg-[#F6CF4B]/10 border border-[#F6CF4B]/20 flex items-center justify-center shrink-0">
                                                <Info className="w-5 h-5 text-[#F6CF4B]" />
                                            </div>
                                            <div>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-[#F6CF4B]/50 block mb-2">{t.media.label_reveal}</span>
                                                <p className="text-white/70 text-sm leading-relaxed italic">&ldquo;{selectedVideo.reveal}&rdquo;</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedVideo(null)}
                                className="absolute top-8 right-8 w-14 h-14 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all z-[1010]"
                                title="Close Video Player"
                            >
                                <PlaySquare className="w-6 h-6 rotate-45" />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
            <DivineGuide />
        </div>
    );
}
