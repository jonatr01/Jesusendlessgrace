"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    BookOpen, Star, Shield, Flame, Compass,
    ChevronRight, Lock, CheckCircle2, Trophy,
    ArrowLeft, Sparkles, Zap, Activity, Users, Video, X
} from "lucide-react";
import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

export default function AcademyPage() {
    const { user } = useAuth();
    const { t } = useLanguage();

    const [soulState, setSoulState] = useState({
        key: "peaceful",
        label: "Peaceful",
        color: "#F6CF4B",
        intensity: 0.5,
        secondary: "#FFFFFF"
    });

    const [activeQuests, setActiveQuests] = useState([
        { id: 1, title: "Dwell in Prayer", completed: false, xp: 50 },
        { id: 2, title: "Read The Word", completed: false, xp: 50 },
        { id: 3, title: "Share Grace", completed: false, xp: 100 }
    ]);

    const [liveEvents, setLiveEvents] = useState([
        { id: 1, text: "Sarah in London just completed 'The Cross'", time: "Just now" },
        { id: 2, text: "David in Lagos started 'New Believer's Path'", time: "2m ago" },
        { id: 3, text: "Maria in São Paulo earned the 'Prayer Warrior' badge", time: "5m ago" }
    ]);

    const [selectedNode, setSelectedNode] = useState<any>(null);

    // Rotate live events to simulate activity
    useEffect(() => {
        const interval = setInterval(() => {
            setLiveEvents(prev => {
                const newEvents = [...prev];
                const templates = [
                    "A soul in Seoul just started 'Finding Peace'",
                    "James in New York completed 'The Story'",
                    "Elena in Madrid unlocked 'Rhythms of Grace'",
                    "Someone in Tokyo just began their journey"
                ];
                newEvents.unshift({
                    id: Date.now(),
                    text: templates[Math.floor(Math.random() * templates.length)],
                    time: "Just now"
                });
                return newEvents.slice(0, 4);
            });
        }, 12000);
        return () => clearInterval(interval);
    }, []);

    const completeQuest = (id: number) => {
        setActiveQuests(quests =>
            quests.map(q => q.id === id ? { ...q, completed: true } : q)
        );
    };

    useEffect(() => {
        // Soul State Sync
        const amenedCount = parseInt(localStorage.getItem("prayers_amened_count") || "0");
        const storedMood = localStorage.getItem("divine_guide_mood");

        if (storedMood === "anxious") {
            setSoulState({ key: "anxious", label: "Seeking Rest", color: "#FFFFFF", intensity: 0.8, secondary: "#FFFFFF" });
        } else if (storedMood === "heavy") {
            setSoulState({ key: "heavy", label: "Spirit Strength", color: "#FFFFFF", intensity: 0.9, secondary: "#FFFFFF" });
        } else if (storedMood === "joyous") {
            setSoulState({ key: "joyous", label: "Radiant Grace", color: "#F6CF4B", intensity: 1, secondary: "#F6CF4B" });
        } else if (amenedCount > 10) {
            setSoulState({ key: "compassionate", label: "Compassionate", color: "#FFFFFF", intensity: 0.8, secondary: "#FFFFFF" });
        } else {
            setSoulState({ key: "peaceful", label: "Peaceful", color: "#F6CF4B", intensity: 0.5, secondary: "#FFFFFF" });
        }
    }, []);

    const ACADEMY_LEVELS = [
        {
            id: "foundation",
            title: t.dashboard.academy.level_foundation_title,
            desc: t.dashboard.academy.level_foundation_desc,
            icon: BookOpen,
            color: "bg-[#F6CF4B]",
            nodes: [
                { id: "story", title: t.dashboard.academy.node_story, type: "video", completed: true, locked: false },
                { id: "cross", title: t.dashboard.academy.node_cross, type: "lesson", completed: true, locked: false },
                { id: "decision", title: t.dashboard.academy.node_decision, type: "quiz", completed: false, locked: false },
            ]
        },
        {
            id: "rhythms",
            title: t.dashboard.academy.level_rhythms_title,
            desc: t.dashboard.academy.level_rhythms_desc,
            icon: Flame,
            color: "bg-white/60",
            nodes: [
                { id: "prayer", title: t.dashboard.academy.node_prayer, type: "lesson", completed: false, locked: true },
                { id: "word", title: t.dashboard.academy.node_word, type: "video", completed: false, locked: true },
                { id: "community", title: t.dashboard.academy.node_community, type: "lesson", completed: false, locked: true },
            ]
        },
        {
            id: "mission",
            title: t.dashboard.academy.level_mission_title,
            desc: t.dashboard.academy.level_mission_desc,
            icon: Compass,
            color: "bg-white",
            nodes: [
                { id: "purpose", title: t.dashboard.academy.node_purpose, type: "lesson", completed: false, locked: true },
                { id: "share", title: t.dashboard.academy.node_share, type: "video", completed: false, locked: true },
                { id: "commission", title: t.dashboard.academy.node_commission, type: "final", completed: false, locked: true },
            ]
        }
    ];

    return (
        <>
            <Navbar />
            <main
                className="min-h-screen bg-[#09090B] pt-32 pb-24 relative overflow-hidden soul-state-engine"
                data-soul-state={soulState.key}
            >
                {/* Cinematic Atmosphere */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:100px_100px]" />
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.05, 0.1, 0.05]
                        }}
                        transition={{ duration: 20, repeat: Infinity }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] blur-[150px] rounded-full bg-[var(--soul-color)]"
                    />
                </div>

                <div className="max-w-5xl mx-auto px-6 relative z-10">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row items-center justify-between mb-24 gap-8">
                        <Link href="/grow" className="flex items-center gap-3 text-white/40 hover:text-white transition-all group px-6 py-3 rounded-full border border-white/5 hover:border-white/10 bg-white/[0.03] backdrop-blur-xl">
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">{t.dashboard.academy.back_to_grow}</span>
                        </Link>

                        <div className="flex items-center gap-10 px-10 py-5 rounded-[2.5rem] bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-2xl">
                            <div className="text-center md:text-right">
                                <div className="text-white/20 text-[9px] font-black uppercase tracking-widest mb-1.5">{t.dashboard.academy.xp_label}</div>
                                <motion.div
                                    className="text-3xl font-black tabular-nums soul-color-text tracking-tighter"
                                >
                                    {user?.xp || 0}
                                </motion.div>
                            </div>
                            <div className="w-px h-12 bg-white/10" />
                            <div className="flex items-center gap-6">
                                <div className="text-center md:text-left">
                                    <div className="text-white/20 text-[9px] font-black uppercase tracking-widest mb-1.5">{t.dashboard.academy.lessons_completed}</div>
                                    <div className="text-2xl font-bold text-white/60">
                                        <span className="text-white">{user?.completedLessons.length || 0}</span> <span className="text-white/20 text-sm font-black mx-1">/</span> <span className="text-white/40">50</span>
                                    </div>
                                </div>
                                <div
                                    className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden group shadow-inner"
                                    title={t.dashboard.academy.achievements_label || "Your Achievements"}
                                >
                                    <Trophy className="w-7 h-7 text-white/20 group-hover:text-white transition-all duration-500 group-hover:scale-110" />
                                    <motion.div
                                        animate={{ x: ["-100%", "100%"] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mb-40">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-4 px-6 py-3 rounded-full border border-white/10 bg-white/[0.04] mb-12 backdrop-blur-md shadow-xl"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.5, 1, 0.5]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="soul-color-text"
                            >
                                <Sparkles className="w-4 h-4 fill-current" />
                            </motion.div>
                            <span className="text-white/50 text-[10px] uppercase tracking-[0.5em] font-black">{t.dashboard.academy.badge}</span>
                        </motion.div>
                        <h1 className="text-6xl md:text-9xl font-black text-white mb-10 tracking-[ -0.05em] leading-[0.85] font-[family-name:var(--font-playfair)] italic">
                            {t.dashboard.academy.hero_title}
                        </h1>
                        <p className="text-white/30 text-2xl max-w-2xl mx-auto italic font-medium leading-relaxed selection:bg-white/10">
                            {t.dashboard.academy.hero_subtitle}
                        </p>
                    </div>

                    {/* Ultra-Detailed Addition: Daily Rhythms & Global Feed */}
                    <div className="grid lg:grid-cols-3 gap-8 mb-40">
                        {/* Daily Quests */}
                        <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 md:p-12 hover:bg-white/[0.03] transition-colors relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--soul-color)] opacity-5 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:opacity-10 transition-opacity duration-1000" />
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-3 rounded-2xl bg-white/5 text-white/40">
                                        <Activity className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white tracking-tight">Daily Rhythms</h3>
                                        <p className="text-white/40 text-sm">Spiritual disciplines to ground your day.</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {activeQuests.map((quest) => (
                                        <div key={quest.id} className="flex items-center justify-between p-5 rounded-2xl bg-black/50 border border-white/5">
                                            <div className="flex items-center gap-4">
                                                <button
                                                    onClick={() => completeQuest(quest.id)}
                                                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${quest.completed ? "bg-[var(--soul-color)] border-[var(--soul-color)] text-black" : "border-white/20 hover:border-white/50"}`}
                                                >
                                                    {quest.completed && <CheckCircle2 className="w-5 h-5" />}
                                                </button>
                                                <span className={`font-medium ${quest.completed ? "text-white/40 line-through" : "text-white"}`}>{quest.title}</span>
                                            </div>
                                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5">
                                                <Zap className="w-3 h-3 text-[var(--soul-color)]" />
                                                <span className="text-[10px] font-bold text-white/60">+{quest.xp} XP</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Live Global Feed */}
                        <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.03)_0%,transparent_60%)]" />
                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex items-center gap-3 mb-8">
                                    <Users className="w-5 h-5 soul-color-text" />
                                    <h3 className="font-bold text-white uppercase tracking-widest text-sm">Global Movement</h3>
                                </div>
                                <div className="flex-1 space-y-6 relative">
                                    <AnimatePresence>
                                        {liveEvents.map((event) => (
                                            <motion.div
                                                key={event.id}
                                                initial={{ opacity: 0, x: -20, height: 0 }}
                                                animate={{ opacity: 1, x: 0, height: "auto" }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className="flex gap-4 border-l-2 border-white/10 pl-4 py-1"
                                            >
                                                <div>
                                                    <p className="text-sm text-white/80 leading-relaxed mb-1">{event.text}</p>
                                                    <p className="text-[10px] font-bold text-[var(--soul-color)] uppercase tracking-widest opacity-80">{event.time}</p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mastery Map */}
                    <div className="space-y-64 relative pb-48">
                        {/* Central Energy Thread Overhaul */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full pointer-events-none">
                            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.15] via-white/5 to-transparent" />
                            <motion.div
                                animate={{
                                    y: ["0%", "100%"],
                                    opacity: [0, 1, 0]
                                }}
                                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-32 bg-gradient-to-b from-transparent via-[var(--soul-color)] to-transparent blur-[2px]"
                            />
                        </div>

                        {ACADEMY_LEVELS.map((level, lIndex) => (
                            <div key={level.id} className="relative">
                                {/* Level Header Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    className="flex flex-col items-center mb-32 text-center group"
                                >
                                    <div className="relative mb-12">
                                        <div className={`w-32 h-32 rounded-[3.5rem] ${level.color} flex items-center justify-center shadow-[0_30px_60px_rgba(0,0,0,0.5)] relative z-10 transition-all duration-1000 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-[var(--shadow-color)]`}
                                            style={{ "--shadow-color": 'rgba(255,255,255,0.1)' } as any}
                                        >
                                            <level.icon className="w-14 h-14 text-black" />
                                        </div>
                                        <motion.div
                                            animate={{
                                                scale: [1, 1.5, 1],
                                                opacity: [0.1, 0.3, 0.1],
                                                rotate: [0, 45, 0]
                                            }}
                                            transition={{ duration: 6, repeat: Infinity }}
                                            className={`absolute inset-0 rounded-[3.5rem] ${level.color} blur-[60px] -z-0`}
                                        />
                                    </div>
                                    <h2 className="text-5xl font-black text-white mb-6 tracking-tighter uppercase italic font-[family-name:var(--font-playfair)] group-hover:tracking-widest transition-all duration-1000">{level.title}</h2>
                                    <p className="text-white/40 text-lg max-w-sm italic leading-relaxed group-hover:text-white/60 transition-colors">{level.desc}</p>
                                </motion.div>

                                {/* Cinematic Nodes */}
                                <div className="flex flex-col items-center gap-32">
                                    {level.nodes.map((node, nIndex) => (
                                        <motion.div
                                            key={node.id}
                                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            className="relative"
                                        >
                                            <Link
                                                href={node.locked ? "#" : `/learn?lesson=${node.id}`}
                                                className={`
                                                    group relative w-28 h-28 rounded-full flex items-center justify-center transition-all duration-1000
                                                    ${node.completed
                                                        ? "bg-white border-4 border-white text-black shadow-[0_0_60px_rgba(255,255,255,0.3)] hover:scale-110 hover:-rotate-6"
                                                        : node.locked
                                                            ? "bg-white/[0.03] border-2 border-white/[0.08] text-white/5 cursor-not-allowed grayscale"
                                                            : "bg-black border-2 soul-border text-white hover:border-white shadow-[0_20px_40px_rgba(0,0,0,0.5)] hover:scale-110 active:scale-95"
                                                    }
                                                `}
                                            >
                                                {/* Node Core Icon */}
                                                <div className="relative z-10 transition-transform duration-700 group-hover:scale-125">
                                                    {node.completed ? (
                                                        <CheckCircle2 className="w-12 h-12" />
                                                    ) : node.locked ? (
                                                        <Lock className="w-10 h-10" />
                                                    ) : (
                                                        <Star className="w-12 h-12 fill-current soul-color-text" />
                                                    )}
                                                </div>

                                                {/* Animated Border for Active Node */}
                                                {!node.completed && !node.locked && (
                                                    <motion.div
                                                        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                                                        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                                        className="absolute -inset-3 rounded-full border border-dashed opacity-20 soul-border blur-[1px]"
                                                    />
                                                )}

                                                {/* Mastery Label Overhang Upgraded */}
                                                <div className="absolute left-full ml-12 top-1/2 -translate-y-1/2 w-64 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-x-8 group-hover:translate-x-0 pointer-events-none">
                                                    <div className="bg-[#09090B]/90 backdrop-blur-3xl border border-white/10 p-8 rounded-[2.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.8)] relative group/tooltip overflow-hidden">
                                                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent" />
                                                        <div className="absolute left-0 top-1/2 -translate-x-full -translate-y-1/2 w-8 h-[1px] bg-white/20" />

                                                        <div className="relative z-10">
                                                            <div className="inline-flex items-center gap-2.5 mb-4 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                                                                <Activity className="w-3.5 h-3.5 text-white/40" />
                                                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">{node.type}</span>
                                                            </div>
                                                            <div className="text-2xl font-black text-white tracking-tighter italic font-[family-name:var(--font-playfair)] leading-tight">{node.title}</div>

                                                            {node.locked && (
                                                                <div className="mt-4 flex items-center gap-2 text-[#F6CF4B] text-[9px] font-black uppercase tracking-widest">
                                                                    <Lock className="w-3 h-3" />
                                                                    {t.dashboard.academy.locked_label || "Path Sealed"}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* Modified: Click to open Interactive Modal instead of immediate Link if available */}
                                                <div
                                                    className="absolute inset-0 cursor-pointer z-20"
                                                    onClick={(e) => {
                                                        if (!node.locked) {
                                                            e.preventDefault();
                                                            setSelectedNode({ ...node, levelColor: level.color });
                                                        }
                                                    }}
                                                />
                                            </Link>

                                            {/* Holographic Connector Upgraded */}
                                            {nIndex < level.nodes.length - 1 && (
                                                <div className="absolute top-full left-1/2 -translate-x-1/2 h-32 w-16 flex items-center justify-center overflow-visible">
                                                    <svg width="2" height="128" viewBox="0 0 2 128" fill="none" className="overflow-visible">
                                                        <motion.path
                                                            d="M1 0V128"
                                                            stroke="white"
                                                            strokeOpacity="0.05"
                                                            strokeWidth="1"
                                                        />
                                                        <motion.path
                                                            d="M1 0V128"
                                                            className={node.completed ? "stroke-white" : "soul-stroke"}
                                                            strokeOpacity="0.4"
                                                            strokeWidth="2"
                                                            animate={{
                                                                strokeDashoffset: [0, -40],
                                                                opacity: [0.2, 0.5, 0.2]
                                                            }}
                                                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                                            strokeDasharray="20 40"
                                                        />
                                                    </svg>

                                                    {/* Central Energy Pulse */}
                                                    <motion.div
                                                        animate={{
                                                            y: [0, 128, 0],
                                                            opacity: [0, 1, 0],
                                                            scale: [1, 2, 1]
                                                        }}
                                                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                                        className="absolute top-0 w-2 h-2 rounded-full blur-[3px] z-20 soul-bg shadow-[0_0_15px_var(--soul-color)]"
                                                    />
                                                </div>
                                            )
                                            }
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* Grand Final Destination Overhaul */}
                        <div className="flex flex-col items-center py-64 group">
                            <motion.div
                                initial={{ opacity: 0.1, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 2 }}
                                className="relative mb-16"
                            >
                                <div className="w-64 h-64 rounded-[5rem] bg-white/[0.02] border border-white/10 flex items-center justify-center relative z-10 group-hover:border-white/20 transition-all duration-[2s] group-hover:scale-110 shadow-2xl backdrop-blur-3xl overflow-hidden">
                                    <Shield className="w-24 h-24 text-white/10 group-hover:text-white group-hover:scale-125 transition-all duration-[3s] ease-out" />
                                    <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_70%)] animate-pulse" />

                                    {/* Rotating Light Ray */}
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-0 bg-gradient-to-tr from-[#F6CF4B]/10 via-transparent to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
                                    />
                                </div>
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                    className="absolute -inset-16 border border-dashed border-white/5 rounded-full"
                                />
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                                    className="absolute -inset-24 border border-dashed border-white/[0.03] rounded-full"
                                />
                            </motion.div>
                            <h3 className="text-4xl font-black text-white/20 tracking-[0.5em] uppercase group-hover:text-white transition-all duration-1000 italic font-[family-name:var(--font-playfair)] group-hover:tracking-widest">
                                {t.dashboard.academy.final_commission}
                            </h3>
                            <p className="mt-8 text-white/5 text-[10px] font-black uppercase tracking-[0.8em] opacity-0 group-hover:opacity-100 transition-all duration-[2s]">
                                {t.dashboard.academy.final_commission_subtitle || "THE END IS ONLY THE BEGINNING"}
                            </p>
                        </div>
                    </div>

                    {/* Final Mastery CTA Overhaul */}
                    <motion.section
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-64 p-24 md:p-32 rounded-[6rem] bg-white/[0.02] border border-white/[0.08] text-center relative overflow-hidden shadow-[0_100px_200px_rgba(0,0,0,0.6)] backdrop-blur-3xl"
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--glow),transparent_70%)] opacity-30"
                            style={{ "--glow": soulState.color + "22" } as any} />

                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.3, 0.6, 0.3]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="soul-color-text"
                        >
                            <Zap className="w-20 h-20 mx-auto mb-12 drop-shadow-[0_0_30px_rgba(246,207,75,0.5)]" />
                        </motion.div>

                        <h2 className="text-6xl md:text-9xl font-black text-white mb-10 tracking-tighter leading-none italic font-[family-name:var(--font-playfair)]">
                            {t.dashboard.academy.cta_title}
                        </h2>
                        <p className="text-white/40 text-3xl mb-20 max-w-2xl mx-auto italic font-medium leading-relaxed">
                            {t.dashboard.academy.cta_subtitle}
                        </p>

                        <Link
                            href="/learn?lesson=gospel-2"
                            className="inline-flex items-center gap-6 h-24 px-20 text-black font-black text-2xl rounded-3xl hover:shadow-[0_30px_90px_var(--glow)] transition-all relative group overflow-hidden active:scale-95"
                            style={{ backgroundColor: "var(--soul-color)", "--glow": "var(--soul-color-glow)" } as any}
                        >
                            <span className="relative z-10">{t.dashboard.academy.btn_next}</span>
                            <ChevronRight className="w-8 h-8 relative z-10 group-hover:translate-x-2 transition-transform duration-500 ease-out" />
                            <motion.div
                                animate={{ x: ["-100%", "100%"] }}
                                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                            />
                        </Link>
                    </motion.section>
                </div>
            </main >

            {/* Ultra-Detailed Addition: Interactive Node Cinematic Modal */}
            <AnimatePresence>
                {
                    selectedNode && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
                        >
                            <div className="absolute inset-0 bg-black/80 backdrop-blur-2xl" onClick={() => setSelectedNode(null)} />

                            <motion.div
                                initial={{ scale: 0.95, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.95, y: 20 }}
                                className="relative w-full max-w-5xl bg-[#09090B] border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] flex flex-col md:flex-row min-h-[600px]"
                            >
                                {/* Cinematic Video Mockup Side */}
                                <div className="w-full md:w-1/2 relative bg-neutral-900 border-b md:border-b-0 md:border-r border-white/10 hidden md:flex items-center justify-center p-12 overflow-hidden group">
                                    <div className={`absolute inset-0 ${selectedNode.levelColor} opacity-20 bg-cover bg-center`} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1493246507139-91e8bef99c02?q=80')] bg-cover bg-center opacity-40 mix-blend-overlay" />

                                    <div className="relative z-10 w-24 h-24 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all cursor-pointer">
                                        <Video className="w-8 h-8 ml-1" />
                                    </div>
                                    <div className="absolute bottom-8 left-8 right-8 text-center text-white/40 text-xs font-bold uppercase tracking-[0.3em]">
                                        Cinematic Teaching Module
                                    </div>
                                </div>

                                {/* Content Side */}
                                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col relative overflow-y-auto">
                                    <button
                                        onClick={() => setSelectedNode(null)}
                                        className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>

                                    <div className="inline-flex items-center gap-2.5 mb-8 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit">
                                        <Activity className="w-3.5 h-3.5 text-white/40" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60">{selectedNode.type} MODULE</span>
                                    </div>

                                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter italic font-[family-name:var(--font-playfair)] mb-6">
                                        {selectedNode.title}
                                    </h2>

                                    <div className="prose prose-invert prose-p:text-white/60 prose-p:leading-relaxed mb-auto space-y-6">
                                        <p>Welcome to this foundational module. Here you will encounter deep truths designed to reframe your perspective and anchor your soul in the finished work of the Cross.</p>
                                        <div className="p-6 rounded-2xl bg-[var(--soul-color)]/5 border-l-2 border-[var(--soul-color)] italic text-white/80">
                                            "The journey of a thousand miles begins with a single step of grace."
                                        </div>
                                        <p>Take your time. There is no rush in the Kingdom. Review the cinematic teaching on the left, reflect on the core questions, and when you are ready, lock in your progress.</p>
                                    </div>

                                    <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
                                        <div className="flex items-center gap-3 text-[var(--soul-color)]">
                                            <Zap className="w-5 h-5" />
                                            <span className="font-black">+250 XP</span>
                                        </div>
                                        <button
                                            className="h-14 px-8 rounded-full font-bold text-black shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                                            style={{ backgroundColor: "var(--soul-color)" }}
                                            onClick={() => {
                                                // Simulate completion
                                                setTimeout(() => setSelectedNode(null), 500);
                                            }}
                                        >
                                            Complete Module
                                            <CheckCircle2 className="w-5 h-5" />
                                        </button>
                                    </div >
                                </div >
                            </motion.div >
                        </motion.div >
                    )
                }
            </AnimatePresence >
            <Footer />
        </>
    );
}
