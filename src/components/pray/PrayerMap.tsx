"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import { Globe, Heart, Users } from "lucide-react";

interface PrayerPulse {
    id: number;
    x: number;
    y: number;
    color: string;
}

export default function PrayerMap() {
    const [pulses, setPulses] = useState<PrayerPulse[]>([]);
    const [activeCount, setActiveCount] = useState(12847);

    useEffect(() => {
        const interval = setInterval(() => {
            const newPulse: PrayerPulse = {
                id: Date.now(),
                x: Math.random() * 100,
                y: Math.random() * 100,
                color: ["#F6CF4B", "#F43F5E", "#10B981", "#60A5FA"][Math.floor(Math.random() * 4)]
            };

            setPulses(prev => [...prev.slice(-15), newPulse]);
            setActiveCount(prev => prev + 1);
        }, 1500);

        return () => clearInterval(interval);
    }, []);

    const staticDots = useMemo(() => Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: `${(i * 13) % 100}%`,
        top: `${(i * 17) % 100}%`
    })), []);

    return (
        <div className="relative w-full aspect-[2/1] bg-white/[0.02] border border-white/[0.05] rounded-[3rem] overflow-hidden group shadow-[0_0_60px_rgba(0,0,0,0.5)]">
            {/* Map Background (Abstract Grid) */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(246,207,75,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(246,207,75,0.1)_1px,transparent_1px)] bg-[length:40px_40px]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,207,75,0.05)_0%,transparent_80%)]" />

            {/* Spirit Threads Layer */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <AnimatePresence>
                    {pulses.length > 1 && pulses.map((pulse, i) => {
                        if (i === 0) return null;
                        const prevPulse = pulses[i - 1];
                        return (
                            <motion.line
                                key={`thread-${pulse.id}`}
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: [0, 0.2, 0] }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 3, ease: "easeInOut" }}
                                x1={`${prevPulse.x}%`}
                                y1={`${prevPulse.y}%`}
                                x2={`${pulse.x}%`}
                                y2={`${pulse.y}%`}
                                stroke={pulse.color}
                                strokeWidth="0.5"
                                strokeDasharray="4 4"
                            />
                        );
                    })}
                </AnimatePresence>
            </svg>

            {/* Pulses */}
            {pulses.map(pulse => (
                <motion.div
                    key={pulse.id}
                    initial={{ scale: 0, opacity: 0, x: `${pulse.x}%`, y: `${pulse.y}%` }}
                    animate={{
                        scale: [1, 4],
                        opacity: [0.8, 0],
                        backgroundColor: pulse.color,
                        boxShadow: `0 0 20px ${pulse.color}`
                    }}
                    transition={{ duration: 3, ease: "easeOut" }}
                    className="absolute w-4 h-4 rounded-full pointer-events-none left-0 top-0"
                />
            ))}

            {/* Static Dots (Simulated Nations) */}
            {staticDots.map(dot => (
                <motion.div
                    key={dot.id}
                    className="absolute w-1 h-1 bg-white/10 rounded-full"
                    initial={{ left: dot.left, top: dot.top }}
                />
            ))}

            {/* Overlay Info */}
            <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3 bg-[#060608]/80 backdrop-blur-2xl px-5 py-2.5 rounded-2xl border border-white/10 shadow-2xl">
                        <Users className="w-4 h-4 text-[#F6CF4B]" />
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Active Orbits</span>
                            <span className="text-white font-bold tabular-nums">1,243</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 bg-[#060608]/80 backdrop-blur-2xl px-5 py-2.5 rounded-2xl border border-white/10 shadow-2xl">
                        <Globe className="w-4 h-4 text-emerald-500" />
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Nations Lifting</span>
                            <span className="text-white font-bold tabular-nums">143</span>
                        </div>
                    </div>
                </div>

                <div className="bg-[#F6CF4B] text-black px-6 py-2.5 rounded-2xl font-bold flex items-center gap-2 shadow-[0_0_40px_rgba(246,207,75,0.3)]">
                    <Heart className="w-4 h-4 fill-current" />
                    <span className="tabular-nums">{activeCount.toLocaleString()}</span>
                    <span className="text-[10px] uppercase tracking-widest">Total Amens</span>
                </div>
            </div>

            {/* Title Eyebrow */}
            <div className="absolute top-8 left-8 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Global Intercession Pulse • Real-time</span>
            </div>
        </div>
    );
}
