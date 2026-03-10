"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Compass,
    Zap,
    Heart,
    Star,
    Shield,
} from "lucide-react";
import { getHeartbeatMetrics, PILLAR_ANCHORS, SpiritualMetrics, getTrekProgress } from "@/lib/spiritualData";

const PILLARS = [
    { id: "truth", label: "Pillar of Truth", icon: Zap, color: "#F6CF4B", angle: 0, desc: "Immutable Word." },
    { id: "grace", label: "Pillar of Grace", icon: Heart, color: "#F87171", angle: 90, desc: "Infinite Love." },
    { id: "power", label: "Pillar of Power", icon: Shield, color: "#60A5FA", angle: 180, desc: "Divine Strength." },
    { id: "life", label: "Pillar of Life", icon: Star, color: "#34D399", angle: 270, desc: "Eternal Growth." }
];

interface SpiritualCompassProps {
    onPillarChange?: (color: string) => void;
}

const SpiritualCompass = ({ onPillarChange }: SpiritualCompassProps) => {
    const [activePillar, setActivePillar] = useState(PILLARS[0]);
    const [metrics, setMetrics] = useState<SpiritualMetrics | null>(null);
    const [trekProgress, setTrekProgress] = useState(0);

    useEffect(() => {
        const update = () => {
            setMetrics(getHeartbeatMetrics());
            setTrekProgress(getTrekProgress());
        };
        update();
        const interval = setInterval(update, 5000);
        return () => clearInterval(interval);
    }, []);

    const handlePillarClick = (pillar: (typeof PILLARS)[0]) => {
        setActivePillar(pillar);
        if (onPillarChange) onPillarChange(pillar.color);
    };

    return (
        <motion.div
            className="relative w-full max-w-[400px] aspect-square flex items-center justify-center p-8 active-pillar-container"
            animate={{ "--active-color": activePillar.color } as any}
        >
            {/* Dynamic Background Glow */}
            <motion.div
                animate={{ backgroundColor: activePillar.color }}
                className="absolute inset-0 opacity-[0.08] blur-[120px] rounded-full transition-colors duration-1000"
            />

            {/* Lens Flares / Light Points */}
            <div className="absolute inset-0 pointer-events-none">
                {[1, 2, 3].map((f) => (
                    <motion.div
                        key={`flare-${f}`}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                            opacity: [0, 0.4, 0],
                            scale: [0, 1.2, 0],
                            x: Math.sin((activePillar.angle * Math.PI / 180) + f) * 120,
                            y: Math.cos((activePillar.angle * Math.PI / 180) + f) * 120
                        }}
                        transition={{ duration: 4, repeat: Infinity, delay: f }}
                        className="absolute left-1/2 top-1/2 w-1 h-1 rounded-full bg-white blur-[1px]"
                    />
                ))}
            </div>

            {/* Compass Outer Ring & Metric Rings */}
            <div className="absolute inset-0 rounded-full border border-white/10 flex items-center justify-center">
                <div className="absolute inset-4 rounded-full border border-dashed border-white/5" />

                {/* Rotating Metric Rings */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-[15%] rounded-full border border-white/[0.03]"
                >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-[#09090B] border border-white/5 rounded-full text-[8px] font-black text-white/20 whitespace-nowrap">
                        GLOBAL AMENS: {metrics?.amens.toLocaleString()}
                    </div>
                </motion.div>

                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-[25%] rounded-full border border-white/[0.02]"
                >
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 px-3 py-1 bg-[#09090B] border border-white/5 rounded-full text-[8px] font-black text-white/20 whitespace-nowrap uppercase">
                        Active Prayers: {metrics?.prayers.toLocaleString()}
                    </div>
                </motion.div>
            </div>

            {/* Pillar Nodes */}
            {PILLARS.map((pillar) => {
                const isActive = activePillar.id === pillar.id;
                return (
                    <motion.div
                        key={pillar.id}
                        className="absolute cursor-pointer group"
                        animate={{
                            rotate: pillar.angle,
                            y: -140
                        }}
                        style={{ originY: "140px" }}
                        onClick={() => handlePillarClick(pillar)}
                    >
                        {/* Nested div to counter-rotate the contents so icons stay upright */}
                        <motion.div animate={{ rotate: -pillar.angle }}>
                            <motion.div
                                animate={{
                                    scale: isActive ? 1.2 : 1,
                                    backgroundColor: isActive ? pillar.color : "rgba(255,255,255,0.05)",
                                    borderColor: isActive ? pillar.color : "rgba(255,255,255,0.1)",
                                    color: isActive ? "#000" : "#fff"
                                }}
                                className="w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-500 shadow-lg"
                            >
                                <pillar.icon className="w-5 h-5" />
                            </motion.div>

                            <div className={`absolute top-16 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold uppercase tracking-widest transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`}>
                                {pillar.label}
                            </div>
                        </motion.div>
                    </motion.div>
                );
            })}

            {/* Compass Core */}
            <div className="relative z-10 w-40 h-40 rounded-full bg-[#060608]/90 backdrop-blur-3xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8),_inset_0_0_20px_rgba(255,255,255,0.02)] flex flex-col items-center justify-center text-center p-6 group">
                {/* Journey Progress Arc */}
                <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                    <motion.circle
                        cx="80" cy="80" r="76"
                        fill="none"
                        stroke="rgba(246,207,75, 0.05)"
                        strokeWidth="2"
                    />
                    <motion.circle
                        cx="80" cy="80" r="76"
                        fill="none"
                        stroke="#F6CF4B"
                        strokeWidth="2"
                        strokeDasharray="477"
                        initial={{ strokeDashoffset: 477 }}
                        animate={{ strokeDashoffset: 477 - (477 * trekProgress) }}
                        transition={{ duration: 2, ease: "easeOut" }}
                    />
                </svg>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activePillar.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex flex-col items-center"
                    >
                        <Compass className="w-8 h-8 text-[#F6CF4B] mb-3 animate-[spin_10s_linear_infinite]" />
                        <motion.h4
                            animate={{ color: activePillar.color }}
                            className="text-sm font-bold mb-1 font-[family-name:var(--font-playfair)]"
                        >
                            {activePillar.label.split(" ")[2]}
                        </motion.h4>
                        <p className="text-[10px] text-white/40 leading-tight mb-4">
                            {activePillar.desc}
                        </p>

                        {/* Scripture Anchors Reveal */}
                        <div className="flex flex-col gap-2 w-full">
                            {(PILLAR_ANCHORS as any)[activePillar.id].map((anchor: any, i: number) => (
                                <motion.div
                                    key={anchor.key}
                                    initial={{ opacity: 0, x: -5 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center justify-between text-[7px] font-bold uppercase tracking-widest px-2 py-1 bg-white/[0.03] border border-white/[0.05] rounded-md"
                                >
                                    <span className="text-white/30">{anchor.key}</span>
                                    <motion.span animate={{ color: activePillar.color }} className="pillar-value">{anchor.value}</motion.span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Decorative Needle */}
                <motion.div
                    animate={{ rotate: activePillar.angle }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    className="absolute inset-0 pointer-events-none"
                >
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-[#F6CF4B] rounded-full shadow-[0_0_10px_#F6CF4B]" />
                </motion.div>
            </div>
        </motion.div>
    );
};

export default SpiritualCompass;
