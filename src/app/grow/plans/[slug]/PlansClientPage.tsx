"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowLeft, ArrowRight, CheckCircle2,
    Sparkles, Quote, Play, Pause, Volume2, RotateCcw
} from "lucide-react";
import { Navbar, Footer } from "@/components/layout";
import { Plan, Lesson } from "@/lib/spiritualData";

export default function PlansClientPage({ plan }: { plan: Plan }) {
    const [activeLessonIndex, setActiveLessonIndex] = useState(0);
    const [completedDays, setCompletedDays] = useState<string[]>([]);
    const [showCelebration, setShowCelebration] = useState(false);
    const [reflections, setReflections] = useState<Record<string, string>>({});
    const [isLoaded, setIsLoaded] = useState(false);

    // Audio Player State Mockup
    const [isPlaying, setIsPlaying] = useState(false);
    const [audioProgress, setAudioProgress] = useState(0);

    // Scripture Flip Card State
    const [isFlipped, setIsFlipped] = useState(false);

    const activeLesson = plan.lessons[activeLessonIndex];

    // Reset interaction states on lesson change
    useEffect(() => {
        setIsPlaying(false);
        setAudioProgress(0);
        setIsFlipped(false);
    }, [activeLessonIndex]);

    // Simulate Audio Progress
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isPlaying) {
            interval = setInterval(() => {
                setAudioProgress(p => (p >= 100 ? 0 : p + 0.5));
                if (audioProgress >= 100) setIsPlaying(false);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, audioProgress]);

    useEffect(() => {
        const saved = localStorage.getItem(`plan_progress_${plan.slug}`);
        if (saved) setCompletedDays(JSON.parse(saved));

        const savedReflections = localStorage.getItem(`plan_reflections_${plan.slug}`);
        if (savedReflections) setReflections(JSON.parse(savedReflections));

        setIsLoaded(true);
    }, [plan.slug]);

    const toggleComplete = (id: string) => {
        const isNowCompleted = !completedDays.includes(id);
        const updated = isNowCompleted
            ? [...completedDays, id]
            : completedDays.filter(d => d !== id);

        setCompletedDays(updated);
        localStorage.setItem(`plan_progress_${plan.slug}`, JSON.stringify(updated));

        if (isNowCompleted) {
            setShowCelebration(true);
            setTimeout(() => setShowCelebration(false), 5000); // Extended for grander sequence
        }
    };

    const updateReflection = (id: string, text: string) => {
        const updated = { ...reflections, [id]: text };
        setReflections(updated);
        localStorage.setItem(`plan_reflections_${plan.slug}`, JSON.stringify(updated));
    };

    if (!isLoaded || !activeLesson) return null;

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-32 pb-20 bg-[#09090B] cinematic-grain">
                <div className="max-w-6xl mx-auto px-6 relative z-10">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                            <Link href="/grow/plans" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-4 text-xs font-bold uppercase tracking-[0.2em]">
                                <ArrowLeft className="w-4 h-4" /> All Plans
                            </Link>
                            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight font-[family-name:var(--font-playfair)]">
                                {plan.title.split(" ").slice(0, -1).join(" ")} <span style={{ color: plan.colorHex }}>{plan.title.split(" ").slice(-1)}</span>
                            </h1>
                            <p className="text-white/40 italic font-[family-name:var(--font-playfair)] text-xl mt-4">
                                {plan.shortDesc}
                            </p>
                        </motion.div>
                        <div className="flex items-center gap-4">
                            <div className="text-right">
                                <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">Your Progress</p>
                                <p className="text-white font-bold tabular-nums">{completedDays.length} / {plan.lessons.length} Days</p>
                            </div>
                            <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full"
                                    style={{ backgroundColor: plan.colorHex }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(completedDays.length / plan.lessons.length) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-4 gap-12">

                        {/* Sidebar Navigation */}
                        <div className="lg:col-span-1 space-y-2">
                            {plan.lessons.map((lesson, idx) => {
                                const isCompleted = completedDays.includes(lesson.id);
                                const isActive = activeLessonIndex === idx;

                                return (
                                    <button
                                        key={lesson.id}
                                        onClick={() => setActiveLessonIndex(idx)}
                                        className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-300 text-left group ${isActive
                                            ? "bg-white/[0.05] border border-white/20"
                                            : "bg-white/[0.02] border border-white/5 hover:bg-white/[0.05]"
                                            }`}
                                        style={{ borderColor: isActive ? plan.colorHex + "80" : undefined, backgroundColor: isActive ? plan.colorHex + "15" : undefined }}
                                    >
                                        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${isCompleted
                                            ? "text-black"
                                            : isActive ? "opacity-100" : "border-white/20 text-white/40"
                                            }`}
                                            style={{
                                                backgroundColor: isCompleted ? plan.colorHex : "transparent",
                                                borderColor: isCompleted || isActive ? plan.colorHex : undefined,
                                                color: isActive && !isCompleted ? plan.colorHex : undefined
                                            }}
                                        >
                                            {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                                        </div>
                                        <div className="overflow-hidden">
                                            <p className={`text-[10px] font-bold uppercase tracking-widest mb-0.5 ${isActive ? "opacity-100" : "text-white/40"}`}
                                                style={{ color: isActive ? plan.colorHex : undefined }}>Day {lesson.day}</p>
                                            <p className={`text-sm font-semibold truncate ${isActive ? "text-white" : "text-white/60 group-hover:text-white"}`}>{lesson.title}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Main Content Area */}
                        <div className="lg:col-span-3">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeLesson.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.4 }}
                                    className="bg-white/[0.02] border border-white/[0.05] rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden"
                                >
                                    {/* Decorative background orb */}
                                    <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px] pointer-events-none opacity-20"
                                        style={{ backgroundColor: plan.colorHex }}
                                    />

                                    <div className="relative z-10">
                                        <div className="flex items-center gap-3 mb-8">
                                            <div className="px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest"
                                                style={{ backgroundColor: plan.colorHex + "15", borderColor: plan.colorHex + "30", color: plan.colorHex }}>
                                                Day {activeLesson.day}
                                            </div>
                                            <div className="h-px flex-1 bg-white/10" />
                                        </div>

                                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight font-[family-name:var(--font-playfair)]">
                                            {activeLesson.title}
                                        </h2>

                                        {/* Ultra-Detailed Addition: Audio Player Mockup */}
                                        <div className="bg-black/40 border border-white/5 rounded-[2rem] p-6 mb-12 flex items-center gap-6 backdrop-blur-xl shadow-2xl">
                                            <button
                                                onClick={() => setIsPlaying(!isPlaying)}
                                                className="w-16 h-16 shrink-0 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                                                style={{ backgroundColor: plan.colorHex }}
                                            >
                                                {isPlaying ? (
                                                    <Pause className="w-8 h-8 text-black fill-black" />
                                                ) : (
                                                    <Play className="w-8 h-8 text-black fill-black ml-1" />
                                                )}
                                            </button>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-end mb-2">
                                                    <div>
                                                        <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Audio Devotional</p>
                                                        <p className="text-white font-medium">{activeLesson.title}</p>
                                                    </div>
                                                    <Volume2 className="w-4 h-4 text-white/20" />
                                                </div>
                                                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden relative cursor-pointer group">
                                                    <motion.div
                                                        className="absolute top-0 left-0 h-full rounded-full bg-white/40 group-hover:bg-white transition-colors"
                                                        style={{ width: `${audioProgress}%` }}
                                                    />
                                                </div>
                                                <div className="flex justify-between mt-2 text-[10px] text-white/40 font-mono">
                                                    <span>0:{Math.floor(audioProgress * 0.6).toString().padStart(2, '0')}</span>
                                                    <span>5:00</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Ultra-Detailed Addition: Interactive Scripture Flip Card */}
                                        <div className="mb-12 perspective-1000">
                                            <motion.div
                                                className="relative w-full preserve-3d cursor-pointer min-h-[250px]"
                                                animate={{ rotateX: isFlipped ? 180 : 0 }}
                                                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                                                onClick={() => setIsFlipped(!isFlipped)}
                                            >
                                                {/* Front (Scripture Reference) */}
                                                <div
                                                    className="absolute inset-0 backface-hidden bg-white/[0.03] border-l-4 p-8 rounded-r-3xl flex flex-col justify-center items-center text-center group hover:bg-white/[0.05] transition-colors"
                                                    style={{ borderColor: plan.colorHex }}
                                                >
                                                    <Quote className="w-8 h-8 mb-6 opacity-40 group-hover:scale-110 transition-transform" style={{ color: plan.colorHex }} />
                                                    <p className="text-3xl text-white font-[family-name:var(--font-playfair)] tracking-tight mb-4">
                                                        {activeLesson.scripture.ref}
                                                    </p>
                                                    <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest group-hover:text-white/60">
                                                        <RotateCcw className="w-3 h-3" />
                                                        Click to Reveal
                                                    </div>
                                                </div>

                                                {/* Back (Scripture Text) */}
                                                <div
                                                    className="absolute inset-0 backface-hidden bg-[var(--cardColor)] border border-white/5 p-8 rounded-3xl flex flex-col justify-center items-center text-center shadow-2xl rotate-x-180"
                                                    style={{ "--cardColor": plan.colorHex + "10" } as any}
                                                >
                                                    <p className="text-xl md:text-2xl text-white/90 italic font-[family-name:var(--font-playfair)] leading-relaxed mb-4">
                                                        &ldquo;{activeLesson.scripture.text}&rdquo;
                                                    </p>
                                                    <div className="flex items-center gap-2 text-[var(--accent)]/50 text-xs font-bold uppercase tracking-widest mt-auto" style={{ "--accent": plan.colorHex } as any}>
                                                        <RotateCcw className="w-3 h-3" />
                                                        Flip Back
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </div>

                                        {/* Lesson Content with Rich Styling Simulation */}
                                        <div className="space-y-6 text-lg text-white/70 leading-relaxed font-[family-name:var(--font-inter)] mb-12">
                                            <p dangerouslySetInnerHTML={{ __html: activeLesson.content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>').replace(/\*(.*?)\*/g, '<em class="text-white/90 italic font-[family-name:var(--font-playfair)] text-xl">$1</em>') }} />
                                        </div>

                                        {/* Action Step */}
                                        <div className="rounded-3xl p-8 border mb-12" style={{ backgroundColor: plan.colorHex + "08", borderColor: plan.colorHex + "20" }}>
                                            <div className="flex items-center gap-3 mb-4" style={{ color: plan.colorHex }}>
                                                <Sparkles className="w-5 h-5" />
                                                <h4 className="font-bold uppercase tracking-widest text-sm" style={{ color: plan.colorHex }}>Today's Action</h4>
                                            </div>
                                            <p className="text-white text-lg font-medium">{activeLesson.action}</p>
                                        </div>

                                        {/* Reflection Journal */}
                                        <div className="mb-12">
                                            <label className="block text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Personal Reflection</label>
                                            <textarea
                                                className="w-full h-32 bg-white/[0.03] border border-white/5 rounded-2xl p-6 text-white text-base placeholder:text-white/10 focus:ring-1 transition-all resize-none"
                                                style={{ "--tw-ring-color": plan.colorHex + "40" } as any}
                                                placeholder="What is God speaking to your heart today?"
                                                value={reflections[activeLesson.id] || ""}
                                                onChange={(e) => updateReflection(activeLesson.id, e.target.value)}
                                            />
                                        </div>

                                        {/* Actions */}
                                        <div className="flex flex-col sm:flex-row items-center gap-4">
                                            <button
                                                onClick={() => toggleComplete(activeLesson.id)}
                                                className={`w-full sm:w-auto h-14 px-10 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-3 ${completedDays.includes(activeLesson.id)
                                                    ? "bg-green-500/10 text-green-500 border border-green-500/30"
                                                    : "text-black shadow-lg"
                                                    }`}
                                                style={{ backgroundColor: !completedDays.includes(activeLesson.id) ? plan.colorHex : undefined }}
                                            >
                                                {completedDays.includes(activeLesson.id) ? (
                                                    <>
                                                        <CheckCircle2 className="w-5 h-5" />
                                                        Day Completed
                                                    </>
                                                ) : (
                                                    <>
                                                        Complete Day {activeLesson.day}
                                                        <ArrowRight className="w-5 h-5" />
                                                    </>
                                                )}
                                            </button>

                                            {activeLessonIndex < plan.lessons.length - 1 && (
                                                <button
                                                    onClick={() => setActiveLessonIndex(i => i + 1)}
                                                    className="w-full sm:w-auto h-14 px-10 rounded-full font-semibold text-white/60 hover:text-white border border-white/10 hover:bg-white/5 transition-all"
                                                >
                                                    Next Lesson
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Grand Heavenly Glow Celebration Overlay */}
                                    <AnimatePresence>
                                        {showCelebration && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="fixed inset-0 z-[100] flex items-center justify-center flex-col overflow-hidden"
                                            >
                                                <div className="absolute inset-0 bg-black/90 backdrop-blur-3xl" />

                                                {/* Expanding God Ray */}
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "200vh", opacity: 0.3 }}
                                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                                    className="absolute w-32 bg-gradient-to-b from-transparent via-white to-transparent blur-[50px] rotate-45"
                                                    style={{ filter: `drop-shadow(0 0 100px ${plan.colorHex})` }}
                                                />
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "200vh", opacity: 0.3 }}
                                                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                                    className="absolute w-32 bg-gradient-to-b from-transparent via-white to-transparent blur-[50px] -rotate-45"
                                                    style={{ filter: `drop-shadow(0 0 100px ${plan.colorHex})` }}
                                                />

                                                <motion.div
                                                    initial={{ scale: 0.8, opacity: 0, y: 50 }}
                                                    animate={{ scale: 1, opacity: 1, y: 0 }}
                                                    transition={{ type: "spring", bounce: 0.5, duration: 1 }}
                                                    className="relative z-10 flex flex-col items-center text-center"
                                                >
                                                    <motion.div
                                                        animate={{ rotate: 360 }}
                                                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                                        className="w-48 h-48 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center mb-8 relative"
                                                    >
                                                        <div className="absolute inset-0 rounded-full blur-[40px] opacity-40 mix-blend-screen animate-pulse" style={{ backgroundColor: plan.colorHex }} />
                                                        <Sparkles className="w-20 h-20 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
                                                    </motion.div>

                                                    <h3 className="text-5xl md:text-7xl font-black text-white font-[family-name:var(--font-playfair)] italic mb-4 tracking-tighter shadow-black drop-shadow-2xl">Grace Abounds!</h3>
                                                    <p className="text-xl md:text-2xl text-white/60 tracking-widest uppercase font-bold">
                                                        Day {activeLesson.day} Completed
                                                    </p>

                                                    <motion.div
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        transition={{ delay: 1 }}
                                                        className="mt-12 px-8 py-4 rounded-full bg-white/10 border border-white/20 backdrop-blur-md"
                                                    >
                                                        <span className="text-white font-bold tracking-[0.2em] uppercase text-sm">Divine Peace Restored</span>
                                                    </motion.div>
                                                </motion.div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
