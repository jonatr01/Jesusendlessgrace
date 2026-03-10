"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ArrowRight, CheckCircle, XCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import confetti from "canvas-confetti";
import BadgeOverlay from "@/components/academy/BadgeOverlay";

export type ProblemType = "assemble" | "fill-blank" | "match";

export interface Problem {
    id: string;
    type: ProblemType;
    prompt: string;
    correctAnswer: string | string[]; // String for exact match, array for order
    options: string[]; // Distractors + correct parts
}

interface LessonEngineProps {
    lessonId: string;
    title: string;
    problems: Problem[];
    xpReward: number;
}

export default function LessonEngine({ lessonId, title, problems, xpReward }: LessonEngineProps) {
    const { user, updateUser, refillHearts } = useAuth();
    const router = useRouter();

    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null); // For single select
    const [assembledWords, setAssembledWords] = useState<string[]>([]); // For assemble
    const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
    const [heartsLoss, setHeartsLoss] = useState(0);
    const [earnedBadge, setEarnedBadge] = useState<{ id: string; title: string; desc: string } | null>(null);

    const currentProblem = problems[currentIndex];
    const progress = ((currentIndex) / problems.length) * 100;

    // Sound effects (simulated with console logs or actual Audio objects if assets existed)
    const playSound = (type: "correct" | "wrong") => {
        // console.log(`Playing ${type} sound`);
    };

    const handleCheck = () => {
        let isCorrect = false;

        if (currentProblem.type === "assemble") {
            const userString = assembledWords.join(" ");
            const correctString = Array.isArray(currentProblem.correctAnswer)
                ? currentProblem.correctAnswer.join(" ")
                : currentProblem.correctAnswer;
            isCorrect = userString === correctString;
        } else if (currentProblem.type === "fill-blank") {
            isCorrect = selectedOption === currentProblem.correctAnswer;
        }

        if (isCorrect) {
            setStatus("correct");
            playSound("correct");
            if (currentIndex === problems.length - 1) {
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#FFD400', '#ffffff'] // Gold & White
                });
            }
        } else {
            setStatus("wrong");
            playSound("wrong");
            updateUser({ hearts: Math.max(0, (user?.hearts || 5) - 1) });
            setHeartsLoss(h => h + 1);
        }
    };

    const handleContinue = () => {
        if (status === "wrong") {
            // Reset current problem state
            setStatus("idle");
            setSelectedOption(null);
            setAssembledWords([]);
            return;
        }

        if (currentIndex < problems.length - 1) {
            setCurrentIndex(i => i + 1);
            setStatus("idle");
            setSelectedOption(null);
            setAssembledWords([]);
        } else {
            // Lesson Complete!
            handleComplete();
        }
    };

    const handleComplete = () => {
        if (user) {
            updateUser({
                xp: user.xp + xpReward,
                gems: user.gems + Math.floor(xpReward / 10),
                completedLessons: [...user.completedLessons, lessonId],
                streak: user.streak
            });

            // Check if this was a certification lesson
            if (lessonId === "gospel-2") {
                setEarnedBadge({
                    id: "seed-of-grace",
                    title: "Seed of Grace",
                    desc: "You have mastered the foundation of the Gospel and the decision to follow Jesus."
                });
            } else {
                router.push("/grow/academy");
            }
        }
    };

    if (!user) return null;

    if (user.hearts <= 0) {
        return (
            <div className="fixed inset-0 bg-[#09090B] flex flex-col items-center justify-center text-center p-6 z-50">
                <Heart className="w-20 h-20 text-red-500 mb-6 animate-pulse" />
                <h2 className="text-2xl font-bold text-white mb-2">Out of Hearts!</h2>
                <p className="text-white/60 mb-8 max-w-sm">Refill your hearts with grace points or wait.</p>
                <button
                    onClick={() => { refillHearts(); }}
                    className="bg-[#FFD400] text-black font-bold px-8 py-4 rounded-xl hover:scale-105 transition-transform"
                >
                    Refill Full Health
                </button>
                <button onClick={() => router.push("/learn")} className="mt-4 text-white/40 hover:text-white text-sm font-bold uppercase tracking-widest">
                    Quit Lesson
                </button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#09090B] flex flex-col text-white">
            {/* Header */}
            <div className="px-6 py-4 flex items-center justify-between max-w-2xl mx-auto w-full">
                <button onClick={() => router.push("/learn")} aria-label="Close lesson">
                    <X className="w-6 h-6 text-white/40 hover:text-white" />
                </button>
                {/* Progress Bar */}
                <div className="flex-1 mx-6 h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-[#FFD400] rounded-full transition-all duration-500"
                    />
                </div>
                <div className="flex items-center gap-1.5 text-red-500">
                    <Heart className="w-6 h-6 fill-current" />
                    <span className="font-bold">{user.hearts}</span>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full p-6 pb-32">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="w-full"
                >
                    <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 leading-tight">
                        {currentProblem.prompt}
                    </h2>

                    {/* Assemble Exercise */}
                    {currentProblem.type === "assemble" && (
                        <div className="space-y-12">
                            {/* Answer Area */}
                            <div className="min-h-[80px] border-b-2 border-white/10 flex flex-wrap justify-center gap-2 p-4">
                                {assembledWords.map((word, i) => (
                                    <button
                                        key={`${word}-${i}`}
                                        onClick={() => setAssembledWords(prev => prev.filter((_, idx) => idx !== i))}
                                        className="bg-[#060608]/90 backdrop-blur-xl shadow-[0_5px_15px_rgba(0,0,0,0.5)] border border-white/20 px-4 py-2 rounded-xl font-medium text-lg animate-in zoom-in duration-200"
                                    >
                                        {word}
                                    </button>
                                ))}
                            </div>

                            {/* Word Bank */}
                            <div className="flex flex-wrap justify-center gap-3">
                                {currentProblem.options.map((word, i) => {
                                    // Check how many times this word appears in assembled array vs options array to handle duplicates
                                    const isUsed = assembledWords.filter(w => w === word).length >= currentProblem.options.filter(w => w === word).length;

                                    // Actually a simpler logic for now: just remove if clicked? 
                                    // Better: Filter out words that are already in assembled list by index? 
                                    // For simplicity in this demo: we allow re-selecting unless we track unique IDs per word option.
                                    // Let's assume unique words for now or simple "count" logic.
                                    // Simple "hide if used" logic:
                                    const usedCount = assembledWords.filter(w => w === word).length;
                                    const totalCount = currentProblem.options.filter(w => w === word).length;
                                    const isDisabled = usedCount >= totalCount; // Actually this logic is flawed without unique IDs. 

                                    // Fixing logic: map options to objects with ID in real app. For demo, just checking boolean.

                                    return (
                                        <button
                                            key={i}
                                            disabled={isDisabled || status !== "idle"}
                                            onClick={() => setAssembledWords(prev => [...prev, word])}
                                            className={`px-5 py-3 rounded-xl font-medium text-lg border-b-4 transition-all active:translate-y-[2px] active:border-b-0 ${isDisabled
                                                ? "bg-white/5 text-transparent border-transparent pointer-events-none"
                                                : "bg-white/10 border-white/5 hover:bg-white/15"
                                                }`}
                                        >
                                            {word}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Fill Blank Exercise */}
                    {currentProblem.type === "fill-blank" && (
                        <div className="grid grid-cols-1 gap-4">
                            {currentProblem.options.map((option, i) => (
                                <button
                                    key={i}
                                    disabled={status !== "idle"}
                                    onClick={() => setSelectedOption(option)}
                                    className={`w-full p-5 rounded-2xl border-2 text-left font-bold text-lg transition-all ${selectedOption === option
                                        ? "border-[#FFD400] bg-[#FFD400]/10 text-[#FFD400]"
                                        : "border-white/10 bg-[#060608]/50 backdrop-blur-xl shadow-lg hover:bg-white/10"
                                        } ${status === "correct" && option === currentProblem.correctAnswer ? "!bg-green-500/20 !border-green-500 !text-green-500" : ""
                                        } ${status === "wrong" && selectedOption === option ? "!bg-red-500/20 !border-red-500 !text-red-500" : ""
                                        }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Footer Area */}
            <div className={`fixed bottom-0 inset-x-0 p-6 pb-8 border-t transition-colors duration-300 ${status === "correct" ? "bg-[#052e05] border-green-500/30" :
                status === "wrong" ? "bg-[#2e0505] border-red-500/30" :
                    "bg-[#09090B] border-white/10"
                }`}>
                <div className="max-w-2xl mx-auto flex items-center justify-between">
                    {status === "idle" && (
                        <button
                            onClick={handleCheck}
                            disabled={(!selectedOption && assembledWords.length === 0)}
                            className="w-full bg-[#FFD400] disabled:opacity-50 disabled:translate-y-0 hover:translate-y-[-2px] active:translate-y-[2px] transition-all text-black font-bold text-lg h-14 rounded-2xl border-b-4 border-[#ccaa00]"
                        >
                            Check Answer
                        </button>
                    )}

                    {status === "correct" && (
                        <div className="w-full flex items-center justify-between animate-in slide-in-from-bottom-5 fade-in duration-300">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                                    <CheckCircle className="w-8 h-8 text-black" />
                                </div>
                                <div>
                                    <div className="text-green-500 font-bold text-xl">Excellent!</div>
                                    {/* <div className="text-green-500/60 text-sm">You're making progress.</div> */}
                                </div>
                            </div>
                            <button
                                onClick={handleContinue}
                                className="bg-green-500 text-black font-bold text-lg px-8 py-3 rounded-2xl border-b-4 border-green-700 hover:scale-105 transition-transform"
                            >
                                Continue
                            </button>
                        </div>
                    )}

                    {status === "wrong" && (
                        <div className="w-full flex items-center justify-between animate-in slide-in-from-bottom-5 fade-in duration-300">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center">
                                    <XCircle className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <div className="text-red-500 font-bold text-xl">Incorrect</div>
                                    <div className="text-red-400 text-sm mt-1">
                                        Correct: <span className="font-bold">{Array.isArray(currentProblem.correctAnswer) ? currentProblem.correctAnswer.join(" ") : currentProblem.correctAnswer}</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={handleContinue}
                                className="bg-red-500 text-white font-bold text-lg px-8 py-3 rounded-2xl border-b-4 border-red-700 hover:scale-105 transition-transform"
                            >
                                Got it
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {earnedBadge && (
                <BadgeOverlay
                    badgeId={earnedBadge.id}
                    title={earnedBadge.title}
                    description={earnedBadge.desc}
                    onClose={() => router.push("/grow/academy")}
                />
            )}
        </div>
    );
}
