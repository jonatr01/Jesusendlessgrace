"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import {
    Search, BookOpen, Video, Headphones, Download, ExternalLink,
    ArrowRight, Star, Heart, Shield, GraduationCap, Compass, Volume2, Bookmark, FolderOpen
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const CATEGORIES = [
    { name: "All", icon: FolderOpen },
    { name: "Theology", icon: Compass },
    { name: "Devotionals", icon: Heart },
    { name: "Warfare", icon: Shield },
    { name: "Leadership", icon: GraduationCap }
];

const TYPES = ["Any", "Video", "Audio", "PDF", "Article"];

const RESOURCES = [
    {
        id: 1,
        title: "The Architecture of Grace",
        category: "Theology",
        type: "PDF",
        desc: "A comprehensive 40-page technical theological guide on systematic grace.",
        readTime: "2 hours",
        author: "Rev. Thomas",
        icon: BookOpen,
        image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=800",
        featured: true
    },
    {
        id: 2,
        title: "Navigating Silence",
        category: "Devotionals",
        type: "Audio",
        desc: "Listening to the quiet voice of the Spirit in a loud generation.",
        readTime: "45 mins",
        author: "Sarah J.",
        icon: Headphones,
        image: "https://images.unsplash.com/photo-1516382799247-87df95d790b7?auto=format&fit=crop&q=80&w=800",
        featured: false
    },
    {
        id: 3,
        title: "Spiritual Defense Mechanisms",
        category: "Warfare",
        type: "Video",
        desc: "Understanding the armor of God for modern cultural battles.",
        readTime: "1 hour",
        author: "Dr. K. Williams",
        icon: Video,
        image: "https://images.unsplash.com/photo-1544254471-1ac60492cbcf?auto=format&fit=crop&q=80&w=800",
        featured: false
    },
    {
        id: 4,
        title: "Shepherding The Digital Flock",
        category: "Leadership",
        type: "Article",
        desc: "Pastoral care strategies for online communities and discord servers.",
        readTime: "15 mins",
        author: "Elders Board",
        icon: BookOpen,
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800",
        featured: false
    },
    {
        id: 5,
        title: "The Names of Al-Quddus",
        category: "Theology",
        type: "PDF",
        desc: "Linguistic and historical study of the holy names of God.",
        readTime: "3 hours",
        author: "Prof. Ahmed",
        icon: Compass,
        image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=800",
        featured: true
    },
    {
        id: 6,
        title: "Worship Atmos: Vol 1",
        category: "Devotionals",
        type: "Audio",
        desc: "Instrumental, spontaneous prophetic worship sessions for your quiet time.",
        readTime: "2.5 hours",
        author: "Grace Sound",
        icon: Volume2,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
        featured: false
    }
];

function FloatingParticle({ x, y, size, duration, delay }: { x: string; y: string; size: number; duration: number; delay: number }) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none opacity-20 [background:radial-gradient(circle,rgba(246,207,75,0.15)_0%,transparent_70%)]"
            style={{
                left: x,
                top: y,
                width: `${size}px`,
                height: `${size}px`
            }}
            animate={{ y: [0, -60, 0], opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
        />
    );
}

type ResourceItem = {
    id: string;
    title: string;
    desc: string;
    category: string;
    type: string;
    icon: React.ElementType;
    author: string;
    readTime: string;
};

function ResourceCardTilt({ res }: { res: ResourceItem }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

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
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="group relative rounded-[2.5rem] bg-[#060608]/80 backdrop-blur-3xl border border-white/10 hover:bg-[#060608]/90 p-8 transition-all duration-700 hover:shadow-[0_0_100px_rgba(246,207,75,0.15),_inset_0_0_40px_rgba(255,255,255,0.02)] flex flex-col h-[450px]"
        >
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden pointer-events-none translate-z-negative-10">
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="flex justify-between items-start mb-8 relative z-10 translate-z-30">
                <div className="w-14 h-14 rounded-2xl bg-[#060608]/90 border border-white/10 flex items-center justify-center text-white/60 group-hover:text-[#F6CF4B] group-hover:border-[#F6CF4B]/40 transition-all duration-500 shadow-2xl group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(246,207,75,0.2)]">
                    <res.icon className="w-6 h-6" />
                </div>
                <button aria-label="Bookmark Resource" title="Bookmark Resource" className="text-white/20 hover:text-white transition-colors">
                    <Bookmark className="w-5 h-5" />
                </button>
            </div>

            <div className="flex gap-2 mb-4 relative z-10 translate-z-20">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#F6CF4B]">{res.category}</span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-white/30">• {res.type}</span>
            </div>

            <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4 line-clamp-2 leading-snug relative z-10 drop-shadow-md translate-z-40">{res.title}</h3>
            <p className="text-sm text-white/40 leading-relaxed line-clamp-3 mb-8 relative z-10 translate-z-20">{res.desc}</p>

            <div className="mt-auto flex items-center justify-between border-t border-white/[0.05] pt-6 relative z-10 translate-z-30">
                <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">{res.author}</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-white/30">{res.readTime}</span>
                </div>
                <Link href={`/resources/${res.id}`} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white text-white/50 hover:text-black transition-all">
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#F6CF4B]/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-10 pointer-events-none" />
        </motion.div>
    );
}

export default function ResourcesPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCat, setActiveCat] = useState("All");
    const [activeType, setActiveType] = useState("Any");
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const filtered = RESOURCES.filter(r => {
        const matchC = activeCat === "All" || r.category === activeCat;
        const matchT = activeType === "Any" || r.type === activeType;
        const matchS = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchC && matchT && matchS;
    });

    const featuredResource = RESOURCES.find(r => r.featured);

    return (
        <div className="min-h-screen bg-[#09090B] text-white font-[family-name:var(--font-inter)] cinematic-grain">
            <Navbar />

            {/* ═══════════════════════════
                CINEMATIC HERO
            ═══════════════════════════ */}
            <header ref={heroRef} className="relative min-h-[50vh] flex items-end justify-center overflow-hidden border-b border-white/[0.05] pb-20 pt-40">
                <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
                    <Image
                        src="https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&q=80&w=2400"
                        alt="The Library"
                        fill
                        className="object-cover opacity-[0.15] brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/80 to-transparent" />

                    {/* Floating Atmospheric Particles */}
                    <FloatingParticle x="15%" y="30%" size={250} duration={12} delay={0} />
                    <FloatingParticle x="85%" y="40%" size={300} duration={14} delay={2} />
                    <FloatingParticle x="50%" y="60%" size={200} duration={10} delay={1} />
                </motion.div>

                <motion.div
                    className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center"
                    style={{ opacity: heroOpacity }}
                >
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 mb-8 backdrop-blur-md">
                        <BookOpen className="w-4 h-4 text-[#F6CF4B]" />
                        <span className="text-white/70 text-[10px] font-bold uppercase tracking-[0.3em]">Knowledge Base</span>
                    </div>
                    <h1 className="typo-display-1 text-white mb-6 tracking-tight">Equipping the <span className="italic text-[#F6CF4B]">Saints.</span></h1>
                    <p className="typo-body text-white/50 max-w-2xl mx-auto leading-relaxed">Explore high-fidelity teachings, technical theological papers, and immersive audio experiences designed to fuel your walk.</p>
                </motion.div>
            </header>

            <main className="relative z-20 max-w-7xl mx-auto px-6 py-20">

                {/* ═══════════════════════════
                    SEARCH & FILTER COMMAND CENTER
                ═══════════════════════════ */}
                <div className={`bg-[#060608]/90 border rounded-[3rem] p-6 md:p-10 mb-24 shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative overflow-hidden backdrop-blur-3xl transition-all duration-700 ${isSearchFocused ? 'border-[#F6CF4B]/40 shadow-[0_0_80px_rgba(246,207,75,0.2)]' : 'border-white/10'}`}>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#F6CF4B]/5 blur-[100px] pointer-events-none" />

                    <div className="relative z-10 grid gap-8">
                        {/* Search Input */}
                        <div className="relative w-full group">
                            <Search className={`absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 transition-colors duration-300 ${isSearchFocused ? 'text-[#F6CF4B]' : 'text-white/30'}`} />
                            <input
                                type="text"
                                placeholder="Search by title, author, or keyword..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onFocus={() => setIsSearchFocused(true)}
                                onBlur={() => setIsSearchFocused(false)}
                                className="w-full h-20 pl-16 pr-8 bg-transparent border-b-2 border-white/10 text-xl text-white placeholder:text-white/20 focus:outline-none focus:border-[#F6CF4B] transition-colors font-[family-name:var(--font-playfair)]"
                            />
                            {/* Focus glow border */}
                            <div className={`absolute bottom-0 left-0 h-[2px] bg-[#F6CF4B] transition-all duration-500 ease-out ${isSearchFocused ? 'w-full shadow-[0_0_15px_rgba(246,207,75,0.5)]' : 'w-0'}`} />
                        </div>

                        {/* Filters */}
                        <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
                            <div className="flex flex-wrap gap-2">
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat.name}
                                        onClick={() => setActiveCat(cat.name)}
                                        className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeCat === cat.name ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105" : "bg-white/[0.04] border border-white/5 text-white/50 hover:bg-white/10 hover:text-white"}`}
                                    >
                                        <cat.icon className="w-4 h-4" /> {cat.name}
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-2 p-2 bg-white/[0.03] rounded-2xl border border-white/5">
                                {TYPES.map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setActiveType(type)}
                                        className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${activeType === type ? "bg-[#F6CF4B] text-black shadow-md" : "text-white/40 hover:text-white hover:bg-white/5"}`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ═══════════════════════════
                    FEATURED HIGHLIGHT (If searching is empty)
                ═══════════════════════════ */}
                {!searchQuery && activeCat === "All" && activeType === "Any" && featuredResource && (
                    <div className="mb-20">
                        <h2 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-white mb-8 flex items-center gap-3">
                            <Star className="w-5 h-5 text-[#F6CF4B]" /> Editors' Choice
                        </h2>
                        <Link href={`/resources/${featuredResource.id}`} className="group block relative rounded-[3rem] overflow-hidden border border-white/10 aspect-[21/9] bg-black">
                            <Image src={featuredResource.image} alt="Featured" fill className="object-cover opacity-60 group-hover:scale-105 transition-all duration-[2s] grayscale group-hover:grayscale-0" />
                            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

                            <div className="absolute inset-0 p-12 md:p-20 flex flex-col justify-center max-w-3xl">
                                <div className="flex gap-3 mb-6">
                                    <span className="px-4 py-1.5 rounded-full bg-[#F6CF4B]/10 border border-[#F6CF4B]/20 text-[#F6CF4B] text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">{featuredResource.category}</span>
                                    <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">{featuredResource.type}</span>
                                </div>
                                <h3 className="typo-display-2 text-white mb-6 group-hover:text-[#F6CF4B] transition-colors">{featuredResource.title}</h3>
                                <p className="text-white/60 text-lg md:text-xl font-[family-name:var(--font-playfair)] italic mb-10">{featuredResource.desc}</p>

                                <div className="flex items-center gap-4">
                                    <div className="h-14 px-8 bg-white text-black font-bold uppercase tracking-[0.2em] text-xs rounded-full flex items-center justify-center gap-2 group-hover:bg-[#F6CF4B] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(246,207,75,0.4)]">
                                        Access Material <ArrowRight className="w-4 h-4" />
                                    </div>
                                    <div className="text-white/40 text-[10px] font-bold uppercase tracking-widest">
                                        <span className="text-white/80">{featuredResource.author}</span> • {featuredResource.readTime}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                )}

                {/* ═══════════════════════════
                    RESOURCES GRID
                ═══════════════════════════ */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-white/50 mb-8 border-b border-white/[0.05] pb-4">
                        {filtered.length} Resources Found
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
                    <AnimatePresence mode="popLayout">
                        {filtered.map(res => (
                            <ResourceCardTilt key={res.id} res={res} />
                        ))}
                    </AnimatePresence>
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-32 border-2 border-dashed border-white/10 rounded-[3rem] bg-white/[0.01]">
                        <Search className="w-12 h-12 text-white/20 mx-auto mb-6" />
                        <h3 className="text-xl font-bold text-white mb-2 font-[family-name:var(--font-playfair)]">No matches found</h3>
                        <p className="text-white/40 text-sm max-w-md mx-auto">Try adjusting your filters or search query to find what you're looking for.</p>
                        <button onClick={() => { setSearchQuery(""); setActiveCat("All"); setActiveType("Any"); }} className="mt-8 text-[#F6CF4B] text-[10px] font-bold uppercase tracking-widest hover:underline">Clear all filters</button>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
