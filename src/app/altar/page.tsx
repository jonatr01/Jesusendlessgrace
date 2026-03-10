"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import {
    Music, Users, Zap, Mic2, Flame, ArrowLeft, Maximize2, Minimize2
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

// Simple deterministic PRNG to avoid React hydration mismatches on client renders
function prng(seed: number) {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const LIVE_PRAYERS = [
    { id: 1, user: "Elena", location: "Athens", content: "Strength for my family during this trial." },
    { id: 2, user: "Samuel", location: "Lagos", content: "Peace in the region and hope for the youth." },
    { id: 3, user: "Yuki", location: "Tokyo", content: "Guidance for my studies and future path." },
    { id: 4, user: "Gabriel", location: "Rio", content: "Healing for my grandmother's illness." },
    { id: 5, user: "Hanna", location: "Berlin", content: "Gratitude for new beginnings and grace." },
    { id: 6, user: "David", location: "New York", content: "Praying for reconciliation in my marriage." },
    { id: 7, user: "Aisha", location: "Cairo", content: "Comfort for those mourning loss today." },
    { id: 8, user: "Mateo", location: "Madrid", content: "Courage to spread the Gospel in my workplace." },
    { id: 9, user: "Ruth", location: "Nairobi", content: "Provision and blessing for our local orphanage." },
    { id: 10, user: "Lucas", location: "Sydney", content: "Protection over our children at school." },
    { id: 11, user: "Sarah", location: "London", content: "Wisdom for church leadership in this season." },
    { id: 12, user: "Isaac", location: "Jerusalem", content: "Praying for peace and profound unity." },
    { id: 13, user: "Mei", location: "Beijing", content: "Strength to stand firm in my faith." },
    { id: 14, user: "Carlos", location: "Mexico City", content: "Financial breakthrough to support my family." },
    { id: 15, user: "Anya", location: "Moscow", content: "Hope and light in a time of darkness." }
];

const ATMOSPHERES = [
    { id: "atmo_peace", name: "Deep Peace", color: "#4444FF", audioUrl: "https://assets.mixkit.co/music/preview/mixkit-ethereal-meditation-167.mp3" },
    { id: "atmo_joy", name: "Radiant Joy", color: "#F6CF4B", audioUrl: "https://assets.mixkit.co/music/preview/mixkit-hazy-spirit-147.mp3" },
    { id: "atmo_fire", name: "Holy Fire", color: "#FF4400", audioUrl: "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3" },
    { id: "atmo_spirit", name: "Spirit Wind", color: "#00FFCC", audioUrl: "https://assets.mixkit.co/active_storage/sfx/2405/2405-preview.mp3" }
];

export default function GlobalAltar() {
    const { t, language } = useLanguage();
    const isRtl = language === "ar" || language === "fa" || language === "ur";

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const rotateX = useSpring(useMotionValue(0), { stiffness: 70, damping: 20 });
    const rotateY = useSpring(useMotionValue(0), { stiffness: 70, damping: 20 });

    const [pulseIntensity, setPulseIntensity] = useState(0.5);
    const [syncedSouls, setSyncedSouls] = useState(1240);
    const [activeAtmoId, setActiveAtmoId] = useState(ATMOSPHERES[0].id);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isVocalizing, setIsVocalizing] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [activePrayer, setActivePrayer] = useState(LIVE_PRAYERS[0]);
    const [hoveredNodes, setHoveredNodes] = useState<{ id: number, x: number, y: number, color: string }[]>([]);
    const [isMounted, setIsMounted] = useState(false);

    const audioRefs = useRef<(HTMLAudioElement | null)[]>([]);
    const activeAtmo = ATMOSPHERES.find(a => a.id === activeAtmoId) || ATMOSPHERES[0];

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Mouse Tracking
    const handleMouseMove = (e: React.MouseEvent) => {
        const { innerWidth, innerHeight } = window;
        const xPct = (e.clientX / innerWidth) - 0.5;
        const yPct = (e.clientY / innerHeight) - 0.5;
        rotateX.set(yPct * 20); // Tilt up to 20deg
        rotateY.set(xPct * -20);
    };

    // Simulated global pulse
    useEffect(() => {
        const interval = setInterval(() => {
            setPulseIntensity(prev => {
                const change = (Math.random() - 0.5) * 0.2;
                return Math.max(0.3, Math.min(1, prev + change));
            });
            setSyncedSouls(prev => prev + Math.floor(Math.random() * 5));
            setActivePrayer(LIVE_PRAYERS[Math.floor(Math.random() * LIVE_PRAYERS.length)]);

            const newNode = {
                id: Date.now(),
                x: Math.random() * 100,
                y: Math.random() * 100,
                color: activeAtmo.color
            };
            setHoveredNodes(prev => [...prev.slice(-15), newNode]);

        }, 4500);
        return () => clearInterval(interval);
    }, [activeAtmo]);

    // Audio Crossfading Logic
    useEffect(() => {
        let animationFrameId: number;
        const tick = () => {
            ATMOSPHERES.forEach((atm, i) => {
                const audio = audioRefs.current[i];
                if (!audio) return;

                const isTarget = isPlaying && activeAtmoId === atm.id;
                const targetVolume = isTarget ? 0.6 : 0;

                if (Math.abs(audio.volume - targetVolume) > 0.01) {
                    audio.volume += (targetVolume - audio.volume) * 0.05;
                    if (isTarget && audio.paused) {
                        const playPromise = audio.play();
                        if (playPromise !== undefined) {
                            playPromise.catch(() => { });
                        }
                    }
                } else {
                    audio.volume = targetVolume;
                    if (!isTarget && !audio.paused && audio.volume === 0) {
                        audio.pause();
                    }
                }
            });
            animationFrameId = requestAnimationFrame(tick);
        };
        tick();
        return () => cancelAnimationFrame(animationFrameId);
    }, [activeAtmoId, isPlaying]);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            setIsFullscreen(true);
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                setIsFullscreen(false);
            }
        }
    };

    return (
        <main
            className="fixed inset-0 bg-[#060608] overflow-hidden select-none cinematic-grain perspective-[1500px]"
            dir={isRtl ? 'rtl' : 'ltr'}
            onMouseMove={handleMouseMove}
        >
            {/* Immersive 3D Space */}
            <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
            >
                <div className="absolute inset-0 translate-z-[-400px]">
                    <motion.div
                        animate={{ scale: [1.2, 1.4, 1.2], x: ["-1%", "1%", "-1%"], y: ["-1%", "1%", "-1%"] }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                        className="relative w-full h-full"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&q=80&w=2400"
                            alt="Global Network"
                            fill
                            className="object-cover opacity-[0.25] brightness-[0.25] mix-blend-screen"
                        />
                    </motion.div>
                </div>

                <motion.div
                    animate={{
                        background: [
                            `radial-gradient(circle at 50% 50%, ${activeAtmo.color}10 0%, transparent 70%)`,
                            `radial-gradient(circle at 50% 50%, ${activeAtmo.color}20 0%, transparent 60%)`,
                            `radial-gradient(circle at 50% 50%, ${activeAtmo.color}10 0%, transparent 70%)`
                        ]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 opacity-80 blur-[150px] translate-z-[-200px]"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#000000_90%)]" />

                {/* Simulated Global Prayer Nodes */}
                <div className="absolute inset-0 opacity-40 translate-z-[100px]">
                    {[...Array(40)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [null, -150],
                                x: [null, (prng(i) - 0.5) * 60],
                                opacity: [0, 0.6, 0]
                            }}
                            transition={{ duration: 10 + prng(i + 40) * 20, repeat: Infinity, ease: "linear" }}
                            className="absolute w-2 h-2 rounded-full blur-[2px]"
                            style={{
                                backgroundColor: activeAtmo.color,
                                left: `${prng(i + 80) * 100}%`,
                                top: `${prng(i + 120) * 100 + 20}%`
                            }}
                        />
                    ))}
                </div>

                {/* Soul Nodes / Ripples */}
                <AnimatePresence>
                    {hoveredNodes.map(node => (
                        <motion.div
                            key={node.id}
                            initial={{ scale: 0, opacity: 0, x: `${node.x}%`, y: `${node.y}%`, z: Math.random() * 200 - 100 }}
                            animate={{
                                scale: [1, 4, 1],
                                opacity: [0, 0.5, 0],
                                z: [0, Math.random() * 300, 100],
                                boxShadow: `0 0 80px ${node.color}50`
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 15, ease: "easeInOut" }}
                            className="absolute rounded-full blur-2xl mix-blend-screen w-[100px] h-[100px] pointer-events-none"
                            style={{ backgroundColor: node.color, left: 0, top: 0 }}
                        />
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Audio Generation */}
            {ATMOSPHERES.map((atm, i) => (
                <audio
                    key={atm.id}
                    ref={el => { audioRefs.current[i] = el; }}
                    src={atm.audioUrl}
                    loop
                />
            ))}

            {/* Top Navigation */}
            <div className={`absolute top-8 left-8 z-50 transition-opacity duration-1000 ${isFullscreen ? "opacity-0 hover:opacity-100" : "opacity-100"}`}>
                <Link
                    href="/pray"
                    className="flex items-center gap-4 text-white/50 hover:text-white transition-all group"
                >
                    <div className="w-14 h-14 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md flex items-center justify-center group-hover:border-[#F6CF4B]/40 group-hover:bg-[#F6CF4B]/10 transition-all">
                        <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-[0.4em] font-black text-[#F6CF4B]">The Global Base</span>
                        <span className="text-sm font-bold font-[family-name:var(--font-playfair)] tracking-wide">Exit Altar</span>
                    </div>
                </Link>
            </div>

            <div className={`absolute top-8 right-8 z-50 flex flex-col gap-4 transition-opacity duration-1000 ${isFullscreen ? "opacity-0 hover:opacity-100" : "opacity-100"}`}>
                <button
                    onClick={toggleFullscreen}
                    className="w-14 h-14 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
                    title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                >
                    {isFullscreen ? <Minimize2 className="w-6 h-6" /> : <Maximize2 className="w-6 h-6" />}
                </button>
            </div>

            {/* Main Altar UI */}
            <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="relative z-10 w-full h-full flex flex-col items-center justify-center pointer-events-none"
            >
                {/* Center Core Pulse */}
                <div className="absolute inset-0 flex items-center justify-center translate-z-[100px]">
                    <motion.div
                        animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.05, 0.2, 0.05],
                        }}
                        transition={{
                            duration: 5 / pulseIntensity,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="w-[700px] h-[700px] rounded-full border border-white/10"
                    />
                </div>

                <div className="translate-z-[150px] flex flex-col items-center text-center mt-[-10vh]">
                    <h1 className="text-7xl md:text-[10rem] font-bold text-white font-[family-name:var(--font-playfair)] tracking-tighter mb-4 leading-none drop-shadow-[0_0_100px_rgba(255,255,255,0.2)]">
                        Sacred <span className="text-[#F6CF4B] italic drop-shadow-[0_0_80px_rgba(246,207,75,0.4)]">Synchrony</span>
                    </h1>
                    <p className="text-white/50 text-xs md:text-sm font-black uppercase tracking-[0.6em] drop-shadow-2xl mb-16">
                        The Global Altar
                    </p>

                    {/* Stats Dashboard */}
                    <div className="flex items-center justify-center gap-12 md:gap-24 px-12 py-10 rounded-[4rem] bg-[#060608]/80 border border-white/10 backdrop-blur-3xl shadow-[0_0_100px_rgba(246,207,75,0.1)] relative overflow-hidden pointer-events-auto">
                        <div className="flex flex-col items-center relative z-10">
                            <Users className="w-6 h-6 text-[#F6CF4B] mb-2" />
                            <span className="text-5xl md:text-6xl font-black tabular-nums tracking-tighter text-white">{syncedSouls.toLocaleString()}</span>
                            <span className="text-[9px] uppercase tracking-[0.4em] text-white/40 font-bold mt-2">Souls Synced</span>
                        </div>
                        <div className="w-px h-24 bg-gradient-to-b from-transparent via-white/20 to-transparent relative z-10" />
                        <div className="flex flex-col items-center relative z-10">
                            <Zap className="w-6 h-6 text-[#F6CF4B] mb-2" />
                            <span className="text-5xl md:text-6xl font-black tabular-nums tracking-tighter text-white">{(pulseIntensity * 100).toFixed(0)}%</span>
                            <span className="text-[9px] uppercase tracking-[0.4em] text-white/40 font-bold mt-2">Prayer Intensity</span>
                        </div>
                    </div>
                </div>

                {/* 3D Prayer Feed (Matches Tabernacle Floating Logic) */}
                <div className="absolute bottom-40 left-1/2 w-full max-w-5xl px-8 text-center translate-z-[200px]" style={{ transform: "translateX(-50%)" }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activePrayer.id}
                            initial={{ opacity: 0, y: 30, filter: "blur(20px)", scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                            exit={{ opacity: 0, y: -40, filter: "blur(20px)", scale: 1.1 }}
                            transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="inline-flex items-center gap-4 px-10 py-3.5 rounded-full border border-white/10 bg-[#060608]/90 backdrop-blur-3xl mb-10 shadow-[0_10px_40px_rgba(0,0,0,0.8),0_0_20px_rgba(246,207,75,0.15)]">
                                <span className="text-xs font-black uppercase tracking-[0.5em]" style={{ color: activeAtmo.color }}>
                                    {activePrayer.user} &bull; {activePrayer.location}
                                </span>
                            </div>
                            <p className="text-4xl md:text-6xl text-white font-[family-name:var(--font-playfair)] italic leading-[1.4] drop-shadow-2xl tracking-tight">
                                &ldquo;{activePrayer.content}&rdquo;
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Interactive Overlay Bottom Panel */}
            <div className={`absolute bottom-0 left-0 right-0 p-8 flex justify-between items-end z-50 pointer-events-auto transition-opacity duration-1000 ${isFullscreen ? "opacity-0 hover:opacity-100" : "opacity-100"}`}>

                {/* Atmosphere Controls */}
                <div className="flex gap-4">
                    {ATMOSPHERES.map((atmo) => (
                        <button
                            key={atmo.id}
                            onClick={() => {
                                setActiveAtmoId(atmo.id);
                                setIsPlaying(true);
                            }}
                            className={`px-8 py-5 rounded-[2.5rem] border transition-all duration-500 backdrop-blur-3xl flex flex-col items-start min-w-[160px] ${activeAtmoId === atmo.id
                                ? "bg-white/[0.06] border-white/30 shadow-[0_0_60px_rgba(255,255,255,0.05)] scale-105"
                                : "bg-[#060608]/60 border-white/[0.05] hover:border-white/15 hover:bg-white/[0.04]"
                                }`}
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className={`w-2.5 h-2.5 rounded-full ${activeAtmoId === atmo.id ? "animate-pulse shadow-[0_0_15px_currentColor]" : "opacity-40"}`} style={{ color: atmo.color, backgroundColor: atmo.color }} />
                                <span className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${activeAtmoId === atmo.id ? "text-white" : "text-white/40"}`}>
                                    {atmo.name}
                                </span>
                            </div>
                            {activeAtmoId === atmo.id && isPlaying && (
                                <div className="flex gap-0.5 items-end h-2 mt-auto">
                                    {[1, 2, 3, 4].map(i => (
                                        <motion.div
                                            key={i}
                                            animate={{ height: ["20%", "100%", "20%"] }}
                                            transition={{ duration: 0.5 + prng(i), repeat: Infinity }}
                                            className="w-[2px] rounded-full"
                                            style={{ backgroundColor: atmo.color }}
                                        />
                                    ))}
                                </div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Vocalize / Play Button */}
                <div className="flex items-center gap-6">
                    <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className={`w-16 h-16 rounded-full border backdrop-blur-xl flex items-center justify-center transition-all duration-500 hover:scale-105 ${isPlaying ? "text-black bg-white border-white shadow-[0_0_60px_rgba(255,255,255,0.6)]" : "border-white/10 bg-[#060608]/80 text-white/50 hover:text-white hover:border-white/40 shadow-2xl"}`}
                        title={isPlaying ? "Silence Music" : "Start Global Worship"}
                    >
                        <Music className={`w-6 h-6 ${isPlaying ? "" : "opacity-50"}`} />
                    </button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onMouseDown={() => setIsVocalizing(true)}
                        onMouseUp={() => setIsVocalizing(false)}
                        onMouseLeave={() => setIsVocalizing(false)}
                        onTouchStart={() => setIsVocalizing(true)}
                        onTouchEnd={() => setIsVocalizing(false)}
                        className={`px-10 py-5 rounded-[2.5rem] border transition-all duration-500 flex items-center gap-4 shadow-2xl ${isVocalizing
                            ? "bg-[#F6CF4B] border-[#F6CF4B] text-black shadow-[0_0_100px_rgba(246,207,75,0.8)] scale-95"
                            : "bg-[#060608]/90 backdrop-blur-3xl border-white/10 text-white hover:border-[#F6CF4B]/40 hover:bg-[#F6CF4B]/10 hover:shadow-[0_0_40px_rgba(246,207,75,0.3)]"
                            }`}
                    >
                        <Mic2 className="w-5 h-5" />
                        <span className="text-[11px] font-black uppercase tracking-[0.4em]">Hold & Pray</span>
                    </motion.button>
                </div>
            </div>
        </main>
    );
}
