"use client";

import { useState, useEffect, ReactNode } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";

/* ─── 3D Tilt Card Component ─── */
type StatData = {
    color: string;
    icon: React.ElementType;
    value: string | number;
    label: string;
};

function TiltStatCard({ stat, i }: { stat: StatData, i: number }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="p-8 rounded-[2.5rem] bg-[#060608]/80 border border-white/10 backdrop-blur-2xl relative group shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-shadow duration-500 hover:shadow-[0_0_60px_rgba(246,207,75,0.15)]"
        >
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden pointer-events-none" style={{ transform: "translateZ(-10px)" }}>
                <div className={`absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-10 transition-opacity blur-3xl ${stat.color.replace('text-', 'bg-')}`} />
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <motion.div style={{ transform: "translateZ(30px)" }} className="relative z-10 w-fit">
                <stat.icon className={`w-5 h-5 ${stat.color} mb-6 drop-shadow-md`} />
            </motion.div>

            <motion.div style={{ transform: "translateZ(50px)" }} className="text-4xl md:text-5xl font-bold mb-2 font-[family-name:var(--font-playfair)] tracking-tight tabular-nums relative z-10 drop-shadow-lg">
                {stat.value}
            </motion.div>

            <motion.div style={{ transform: "translateZ(20px)" }} className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em] relative z-10">
                {stat.label}
            </motion.div>

            <motion.div style={{ transform: "translateZ(10px)" }} className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#F6CF4B]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-10 pointer-events-none" />
        </motion.div>
    );
}
import {
    LayoutDashboard,
    Heart,
    BookOpen,
    Star,
    Sparkles,
    CheckCircle2,
    Clock,
    MessageSquare,
    ArrowRight,
    Settings,
    Bell,
    User,
    Calendar,
    Zap,
    Activity,
    Wind,
    MousePointer2,
    Volume2,
    Info,
    RefreshCw
} from "lucide-react";
import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import DivineGuide from "@/components/portal/DivineGuide";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

/* ─── Mock Data Logic for Dashboard ─── */
// In a real app, this would come from an API or central store. 
// For this masterpiece, we visualize data from localStorage where available.

export default function DashboardPage() {
    const { t, language } = useLanguage();
    const [stats, setStats] = useState({
        prayersAmened: 0,
        reflectionsCount: 0,
        plansCompleted: 0,
        streak: 0,
        academyXP: 0,
        currentAcademyLevel: "Foundation"
    });

    const { user } = useAuth();

    const [recentReflections, setRecentReflections] = useState<Array<{ id: string; text: string; date: string }>>([]);
    const [soulState, setSoulState] = useState({
        label: "Peaceful",
        color: "#F6CF4B",
        intensity: 0.5,
        secondary: "#60A5FA"
    });

    const [recommendations, setRecommendations] = useState<Array<{ title: string; desc: string; type: string }>>([]);

    useEffect(() => {
        // Hydrate from localStorage
        const reflections = JSON.parse(localStorage.getItem("prayer_reflections") || "{}");
        const amenedCount = parseInt(localStorage.getItem("prayers_amened_count") || "0");
        const completedPlans = JSON.parse(localStorage.getItem("completed_plans") || "[]");

        const reflectionList = Object.entries(reflections).map(([id, text]) => ({
            id,
            text,
            date: "Recently" // Mock date
        })).reverse().slice(0, 3);

        setStats({
            prayersAmened: amenedCount,
            reflectionsCount: Object.keys(reflections).length,
            plansCompleted: completedPlans.length,
            streak: 3,
            academyXP: user?.xp || 0,
            currentAcademyLevel: "Foundation Stage"
        });

        setRecentReflections(reflectionList);

        // Calculate Soul State (Sync with potential stored mood)
        const storedMood = localStorage.getItem("divine_guide_mood");
        if (storedMood === "anxious") {
            setSoulState({ label: t.dashboard.soul_state_labels.seeking_rest, color: "#FFFFFF", intensity: 0.8, secondary: "#E2E8F0" });
        } else if (storedMood === "heavy") {
            setSoulState({ label: t.dashboard.soul_state_labels.spirit_strength, color: "#F6CF4B", intensity: 0.9, secondary: "#E5C07B" });
        } else if (storedMood === "joyous") {
            setSoulState({ label: t.dashboard.soul_state_labels.radiant_grace, color: "#F6CF4B", intensity: 1, secondary: "#F6CF4B" });
        } else if (amenedCount > 10) {
            setSoulState({ label: t.dashboard.soul_state_labels.compassionate, color: "#E5C07B", intensity: 0.8, secondary: "#F6CF4B" });
        } else {
            setSoulState({ label: t.dashboard.soul_state_labels.peaceful, color: "#F6CF4B", intensity: 0.5, secondary: "#FFFFFF" });
        }

        // Mock Recommendations
        setRecommendations([
            { title: "Deep Dive: John 1", category: "Bible", icon: BookOpen, url: "/bible" },
            { title: "7 Days of Prayer", category: "Journey", icon: Heart, url: "/grow/plans/7-days-prayer" },
            { title: "Grace Foundation", category: "Academy", icon: Sparkles, url: "/grow/academy" }
        ]);

    }, [user]);

    const [intercessionWinds, setIntercessionWinds] = useState({
        direction: "North-East",
        speed: "Persistent",
        activeRegions: ["Levant", "Maghreb", "Khorasan"]
    });
    const [urgencyLevel, setUrgencyLevel] = useState(72);

    const fadeUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any }
    };

    // Global Soul Tracker Parallax
    const globalX = useMotionValue(0);
    const globalY = useMotionValue(0);
    const soulRotateX = useSpring(useTransform(globalY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], ["15deg", "-15deg"]), { stiffness: 100, damping: 30 });
    const soulRotateY = useSpring(useTransform(globalX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], ["-15deg", "15deg"]), { stiffness: 100, damping: 30 });

    useEffect(() => {
        const handleGlobalMove = (e: MouseEvent) => {
            globalX.set(e.clientX);
            globalY.set(e.clientY);
        };
        window.addEventListener('mousemove', handleGlobalMove);
        return () => window.removeEventListener('mousemove', handleGlobalMove);
    }, [globalX, globalY]);

    return (
        <div className="bg-[#09090B] min-h-screen text-white font-[family-name:var(--font-inter)] relative overflow-hidden">
            <Navbar />

            {/* Global Holographic Background Reactive */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(246,207,75,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(246,207,75,0.1)_1px,transparent_1px)] bg-[length:60px_60px]" />
                <motion.div
                    animate={{
                        backgroundColor: soulState.color,
                        opacity: [0.05, 0.08, 0.05],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-0 right-0 w-[1000px] h-[1000px] blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"
                />
                <motion.div
                    animate={{
                        backgroundColor: soulState.secondary,
                        opacity: [0.03, 0.06, 0.03]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-0 left-0 w-[800px] h-[800px] blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2"
                />
            </div>

            <main className="pt-32 pb-24 px-6 relative z-10">
                <div className="max-w-7xl mx-auto">

                    {/* ═══════════════════════════
                        DASHBOARD HEADER
                    ═══════════════════════════ */}
                    <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-8">
                        <motion.div {...fadeUp}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F6CF4B]/20 bg-[#F6CF4B]/5 mb-6">
                                <LayoutDashboard className="w-3.5 h-3.5 text-[#F6CF4B]" />
                                <span className="text-[#F6CF4B] text-[10px] uppercase tracking-[0.3em] font-bold">{t.dashboard.hero_badge}</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-[family-name:var(--font-playfair)]">
                                {t.dashboard.greeting} <br />
                                <span className="text-white/40">{t.dashboard.subtitle}</span>
                            </h1>
                        </motion.div>

                        <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="flex items-center gap-4">
                            <div className="text-right hidden md:block">
                                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">{t.dashboard.date_label}</p>
                                <p className="text-white font-medium">{new Date().toLocaleDateString(language, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                            </div>
                            <div className="h-12 w-12 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/40">
                                <Calendar className="w-5 h-5" />
                            </div>
                        </motion.div>
                    </div>

                    {/* ═══════════════════════════
                        STATS GRID
                    ═══════════════════════════ */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {[
                            { label: t.dashboard.stats.amens, value: stats.prayersAmened, icon: Heart, color: "text-white" },
                            { label: t.dashboard.stats.insights, value: stats.reflectionsCount, icon: BookOpen, color: "text-[#F6CF4B]" },
                            { label: t.dashboard.stats.plans, value: stats.plansCompleted, icon: CheckCircle2, color: "text-white/80" },
                            { label: t.dashboard.stats.xp, value: stats.academyXP, icon: Sparkles, color: "text-[#F6CF4B]" },
                        ].map((stat, i) => (
                            <TiltStatCard key={i} stat={stat} i={i} />
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
                        {/* ═══════════════════════════
                            SOUL STATE (AI VISUALIZATION)
                        ═══════════════════════════ */}
                        <motion.div
                            {...fadeUp}
                            transition={{ delay: 0.3 }}
                            style={{ rotateX: soulRotateX, rotateY: soulRotateY, transformStyle: "preserve-3d" }}
                            className="p-10 rounded-[3rem] bg-[#060608]/90 backdrop-blur-3xl border border-white/10 relative flex flex-col items-center justify-center text-center shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] group min-h-[450px] perspective-1000"
                        >
                            {/* Sacred Rhythm Tracker (Circular) */}
                            <motion.div style={{ transform: "translateZ(40px)" }} className="relative mb-12 drop-shadow-2xl">
                                <svg className="w-56 h-56 -rotate-90">
                                    {/* Quiet Time Ring */}
                                    <circle cx="112" cy="112" r="90" className="stroke-white/5 fill-none" strokeWidth="6" />
                                    <motion.circle
                                        cx="112" cy="112" r="90"
                                        className="stroke-[#F6CF4B] fill-none"
                                        strokeWidth="6" strokeLinecap="round" strokeDasharray="565"
                                        initial={{ strokeDashoffset: 565 }}
                                        animate={{ strokeDashoffset: 565 - (565 * 0.75) }}
                                        transition={{ duration: 2, delay: 0.5 }}
                                    />
                                    {/* Intercession Ring */}
                                    <circle cx="112" cy="112" r="75" className="stroke-white/5 fill-none" strokeWidth="6" />
                                    <motion.circle
                                        cx="112" cy="112" r="75"
                                        className="stroke-white/80 fill-none"
                                        strokeWidth="6" strokeLinecap="round" strokeDasharray="471"
                                        initial={{ strokeDashoffset: 471 }}
                                        animate={{ strokeDashoffset: 471 - (471 * 0.4) }}
                                        transition={{ duration: 2, delay: 0.7 }}
                                    />
                                    {/* Word Ring */}
                                    <circle cx="112" cy="112" r="60" className="stroke-white/5 fill-none" strokeWidth="6" />
                                    <motion.circle
                                        cx="112" cy="112" r="60"
                                        className="stroke-white/40 fill-none"
                                        strokeWidth="6" strokeLinecap="round" strokeDasharray="377"
                                        initial={{ strokeDashoffset: 377 }}
                                        animate={{ strokeDashoffset: 377 - (377 * 0.85) }}
                                        transition={{ duration: 2, delay: 0.9 }}
                                    />
                                </svg>

                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <Activity className="w-8 h-8 text-[#F6CF4B] mb-2 animate-pulse" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">{t.dashboard.label_rhythm}</span>
                                </div>
                            </motion.div>

                            <motion.div style={{ transform: "translateZ(80px)" }} className="relative z-10">
                                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] mb-4 block">{t.dashboard.label_soul_state}</span>
                                <motion.h3
                                    animate={{ color: soulState.color }}
                                    className="text-3xl font-bold mb-2 font-[family-name:var(--font-playfair)]"
                                >
                                    {soulState.label}
                                </motion.h3>
                                <div className="flex items-center justify-center gap-4 mt-6">
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="w-2 h-2 rounded-full bg-[#F6CF4B]" />
                                        <span className="text-[8px] text-white/30 uppercase font-bold tracking-widest">Wait</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="w-2 h-2 rounded-full bg-white/80" />
                                        <span className="text-[8px] text-white/30 uppercase font-bold tracking-widest">Inter</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="w-2 h-2 rounded-full bg-white/40" />
                                        <span className="text-[8px] text-white/30 uppercase font-bold tracking-widest">Word</span>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* ═══════════════════════════
                            JOURNEY PROGRESS
                        ═══════════════════════════ */}
                        <motion.div
                            {...fadeUp}
                            transition={{ delay: 0.4 }}
                            className="lg:col-span-2 p-10 rounded-[3rem] bg-[#060608]/70 border border-white/10 relative overflow-hidden backdrop-blur-3xl shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
                        >
                            <div className="flex items-center justify-between mb-12">
                                <div>
                                    <h3 className="text-2xl font-bold mb-1 font-[family-name:var(--font-playfair)]">{t.dashboard.roadmap.title}</h3>
                                    <p className="text-white/40 text-sm">{t.dashboard.roadmap.subtitle}</p>
                                </div>
                                <Link href="/grow" className="p-3 rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-[#F6CF4B] transition-colors">
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            </div>

                            <div className="relative pt-8 pb-12">
                                {/* Visual Path */}
                                <div className="absolute top-1/2 left-0 w-full h-px bg-white/[0.05] -translate-y-1/2 hidden md:block" />
                                <div className="flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
                                    {[
                                        { title: t.dashboard.roadmap.steps.start, status: "completed", id: "start" },
                                        { title: t.dashboard.roadmap.steps.grace, status: "in-progress", id: "grace" },
                                        { title: t.dashboard.roadmap.steps.intercess, status: "locked", id: "intercess" },
                                        { title: t.dashboard.roadmap.steps.legacy, status: "locked", id: "legacy" },
                                    ].map((step, i) => (
                                        <div key={i} className="flex flex-col items-center text-center group">
                                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border transition-all duration-500 mb-4 ${step.status === 'completed' ? "bg-[#F6CF4B]/20 border-[#F6CF4B]/30 text-[#F6CF4B] shadow-[0_0_20px_rgba(246,207,75,0.15)]" :
                                                step.status === 'in-progress' ? "bg-white/10 border-white/20 text-white shadow-[0_0_20px_rgba(255,255,255,0.15)]" :
                                                    "bg-white/[0.03] border-white/[0.08] text-white/20"
                                                }`}>
                                                {step.status === 'completed' ? <CheckCircle2 className="w-6 h-6" /> : <Star className="w-6 h-6" />}
                                            </div>
                                            <span className={`text-[10px] font-bold uppercase tracking-widest ${step.status === 'locked' ? "text-white/20" : "text-white/60"
                                                }`}>{step.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Recommendations / Network */}
                            <div className="grid md:grid-cols-2 gap-4">
                                <Link href="/grow/academy" className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] transition-all group">
                                    <div className="flex items-center gap-4 mb-4">
                                        <Sparkles className="w-5 h-5 text-[#F6CF4B]" />
                                        <h4 className="font-bold text-sm">{t.dashboard.academy.title}</h4>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-2">
                                        <div className="h-full bg-[#F6CF4B] w-[45%]" />
                                    </div>
                                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{t.dashboard.academy.stage}</span>
                                </Link>
                                <div className="p-6 rounded-2xl bg-[#F6CF4B]/5 border border-[#F6CF4B]/10">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Zap className="w-4 h-4 text-[#F6CF4B]" />
                                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#F6CF4B]">{t.dashboard.label_ai_recommended}</h4>
                                    </div>
                                    <div className="space-y-3">
                                        {recommendations.slice(0, 2).map((rec, i) => (
                                            <Link key={i} href={rec.url} className="flex items-center justify-between text-white/70 hover:text-white transition-colors group/rec">
                                                <div className="flex items-center gap-2">
                                                    <rec.icon className="w-3.5 h-3.5 opacity-50" />
                                                    <span className="text-xs font-medium">{rec.title}</span>
                                                </div>
                                                <ArrowRight className="w-3 h-3 opacity-0 group-hover/rec:opacity-100 transition-opacity" />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#F6CF4B]/10 flex items-center justify-center text-[#F6CF4B]">
                                        <Sparkles className="w-5 h-5" />
                                    </div>
                                    <p className="text-sm font-medium">{t.dashboard.quote}</p>
                                </div>
                                <span className="text-[10px] font-bold text-[#F6CF4B] uppercase tracking-widest">{t.dashboard.btn_keep_going}</span>
                            </div>
                        </motion.div>

                        {/* ═══════════════════════════
                            INTERCESSION WINDS & URGENCY
                        ═══════════════════════════ */}
                        <motion.div
                            {...fadeUp}
                            transition={{ delay: 0.5 }}
                            className="p-10 rounded-[3rem] bg-[#060608]/90 border border-white/10 relative overflow-hidden flex flex-col justify-between group shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] backdrop-blur-3xl"
                        >
                            {/* Spirit Threads Animation Overlay */}
                            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                                <motion.div
                                    animate={{ x: [-100, 1000], opacity: [0, 1, 0] }}
                                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                    className="absolute top-1/4 left-0 h-px w-64 bg-gradient-to-r from-transparent via-[#F6CF4B] to-transparent blur-sm rotate-12"
                                />
                                <motion.div
                                    animate={{ x: [-500, 600], opacity: [0, 1, 0] }}
                                    transition={{ duration: 12, repeat: Infinity, delay: 2, ease: "linear" }}
                                    className="absolute bottom-1/3 right-0 h-px w-96 bg-gradient-to-r from-transparent via-white to-transparent blur-sm -rotate-6"
                                />
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-2 text-[#F6CF4B] mb-6 font-bold text-[10px] uppercase tracking-widest">
                                    <Wind className="w-4 h-4" />
                                    {t.dashboard.label_threads}
                                </div>
                                <h3 className="text-2xl font-bold mb-2 font-[family-name:var(--font-playfair)]">{t.dashboard.winds_label}</h3>
                                <p className="text-white/40 text-sm mb-8 leading-relaxed">Intercession flows are merging over {intercessionWinds.activeRegions.join(" & ")}. Global urgency pulse is high.</p>

                                <div className="space-y-4">
                                    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-between group-hover:bg-white/[0.06] transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-[#F6CF4B] animate-pulse shadow-[0_0_10px_rgba(246,207,75,0.5)]" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{t.dashboard.flow_direction}</span>
                                        </div>
                                        <span className="text-sm font-bold text-white tracking-tight">{intercessionWinds.direction}</span>
                                    </div>
                                    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-between group-hover:bg-white/[0.06] transition-colors">
                                        <div className="flex items-center gap-3">
                                            <RefreshCw className="w-3 h-3 text-white/60 animate-spin-slow" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{t.dashboard.intensity}</span>
                                        </div>
                                        <span className="text-sm font-bold text-white tracking-tight">{intercessionWinds.speed}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-12 border-t border-white/5 relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-[10px] uppercase tracking-widest font-black text-white/20">{t.dashboard.urgency_label}</span>
                                    <span className="text-xs font-black text-[#F6CF4B]">{urgencyLevel}%</span>
                                </div>
                                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${urgencyLevel}%` }}
                                        transition={{ duration: 2, delay: 1 }}
                                        className="h-full bg-gradient-to-r from-transparent via-[#F6CF4B] to-transparent"
                                    />
                                </div>
                            </div>
                        </motion.div>

                        {/* ═══════════════════════════
                            RECENT REFLECTIONS
                        ═══════════════════════════ */}
                        <motion.div
                            {...fadeUp}
                            transition={{ delay: 0.6 }}
                            className="p-10 rounded-[3rem] bg-[#060608]/90 backdrop-blur-3xl border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] relative flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)]">{t.dashboard.reflections.title}</h3>
                                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6CF4B]/10 border border-[#F6CF4B]/20">
                                    <Sparkles className="w-3 h-3 text-[#F6CF4B]" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-[#F6CF4B]">{t.dashboard.label_distillation}</span>
                                </div>
                            </div>

                            {recentReflections.length > 0 ? (
                                <div className="space-y-6 flex-grow">
                                    {/* AI Insight Card Distillation */}
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="p-6 rounded-2xl bg-gradient-to-br from-white/[0.04] to-transparent border border-[#F6CF4B]/20 mb-4"
                                    >
                                        <p className="text-xs text-white/60 leading-relaxed italic border-l-2 border-[#F6CF4B] pl-4">
                                            &ldquo;Your recent focus on {recentReflections[0].text.substring(0, 15)}... suggests a deepening hunger for absolute truth and peace.&rdquo;
                                        </p>
                                    </motion.div>

                                    {recentReflections.slice(0, 2).map((ref, i) => (
                                        <div key={i} className="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.05] hover:border-white/10 transition-all">
                                            <div className="flex items-center gap-2 mb-3 text-[9px] font-bold text-white/20 uppercase tracking-[0.3em]">
                                                <Calendar className="w-3 h-3" /> {ref.date === "Recently" ? t.dashboard.label_recently : ref.date}
                                            </div>
                                            <p className="text-xs text-white/50 line-clamp-2 leading-relaxed">{ref.text}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex-grow flex flex-col items-center justify-center py-12 text-center">
                                    <div className="w-16 h-16 rounded-full bg-white/[0.02] flex items-center justify-center mb-6">
                                        <MessageSquare className="w-6 h-6 text-white/10" />
                                    </div>
                                    <p className="text-white/30 text-xs leading-relaxed" dangerouslySetInnerHTML={{ __html: t.dashboard.reflections.empty }} />
                                    <Link href="/grow/plans/7-days-prayer" className="mt-8 px-6 py-2.5 rounded-xl bg-white/5 text-xs text-white hover:bg-[#F6CF4B] hover:text-black transition-all font-bold uppercase tracking-widest border border-white/10">{t.dashboard.reflections.btn_start}</Link>
                                </div>
                            )}

                            <div className="mt-auto pt-10">
                                <Link href="/grow" className="flex items-center justify-between group py-4 border-t border-white/5">
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 group-hover:text-white transition-colors">{t.dashboard.reflections.view_all}</span>
                                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#F6CF4B] group-hover:text-black transition-all">
                                        <ArrowRight className="w-4 h-4" />
                                    </div>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>

            <DivineGuide />
            <Footer />
        </div>
    );
}
