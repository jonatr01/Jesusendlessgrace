"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import {
    Flame,
    Star,
    Heart,
    Shield,
    Sparkles,
    Search,
    Info,
    ArrowRight
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// --- Types ---
interface MemorialLight {
    id: number;
    name: string;
    description: string;
    x: number;
    y: number;
    size: number;
    delay: number;
    color: string;
    role: string;
}

const MemorialPage = () => {
    const { t, language } = useLanguage();
    const dir = ['ar', 'fa', 'ur'].includes(language) ? 'rtl' : 'ltr';
    const [selectedLight, setSelectedLight] = useState<MemorialLight | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

    // --- Mock Memorial Data ---
    const HERO_LIGHTS = useMemo(() => [
        { id: 1, name: "St. Polycarp", description: "Faithful martyr and disciple of John.", role: "Pioneer", x: 25, y: 30, size: 8, delay: 0.5, color: "#F6CF4B" },
        { id: 2, name: "Amy Carmichael", description: "Dedicated missionary to India for over 50 years.", role: "Intercessor", x: 65, y: 25, size: 10, delay: 1.2, color: "#60A5FA" },
        { id: 3, name: "Brother Andrew", description: "God's Smuggler—bringing the Word to forbidden places.", role: "Courier", x: 45, y: 60, size: 12, delay: 0.8, color: "#F87171" },
        { id: 4, name: "Grandmother Sarah", description: "The silent prayers of a generation made manifest.", role: "Legacy", x: 75, y: 55, size: 6, delay: 2.1, color: "#34D399" },
        { id: 5, name: "Jim Elliot", description: "He is no fool who gives what he cannot keep to gain what he cannot lose.", role: "Sacrifice", x: 20, y: 70, size: 9, delay: 1.5, color: "#FB923C" },
    ], []);

    const [randomLights, setRandomLights] = useState<MemorialLight[]>([]);

    useEffect(() => {
        // Generate random small lights for background
        const lights: MemorialLight[] = Array.from({ length: 40 }).map((_, i) => ({
            id: i + 100,
            name: "Faithful Believer",
            description: "A soul that walked in grace.",
            role: "Believer",
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 1,
            delay: Math.random() * 5,
            color: "#FFFFFF"
        }));
        setRandomLights(lights);
    }, []);

    const allLights = [...HERO_LIGHTS, ...randomLights];
    const filteredLights = allLights.filter(l =>
        l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.role.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-black text-white selection:bg-[var(--gold-text)] selection:text-black overflow-hidden" dir={dir}>
            {/* Cinematic background */}
            <div className="fixed inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1436891620584-47fd0e565afb?auto=format&fit=crop&q=80&w=2400" // Epic nebula / stars
                    alt="Celestial Field"
                    fill
                    className="object-cover opacity-20 brightness-[0.15]"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(15,15,20,0.8)_0%,_rgba(0,0,0,1)_100%)]" />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
            </div>

            {/* Field of Lights */}
            <div className="fixed inset-0 z-10 pointer-events-none">
                {randomLights.map((light) => (
                    <motion.div
                        key={light.id}
                        initial={{
                            opacity: 0,
                            left: `${light.x}%`,
                            top: `${light.y}%`,
                            width: light.size,
                            height: light.size
                        }}
                        animate={{
                            opacity: [0.1, 0.4, 0.1],
                            scale: [1, 1.2, 1]
                        }}
                    />
                ))}
            </div>

            {/* Interactive Hero Lights */}
            <div className="relative z-20 min-h-screen">
                {HERO_LIGHTS.map((light) => (
                    <motion.div
                        key={light.id}
                        className="absolute cursor-pointer pointer-events-auto group"
                        initial={{ left: `${light.x}%`, top: `${light.y}%` }}
                        onClick={() => setSelectedLight(light)}
                        whileHover={{ scale: 1.2 }}
                    >
                        {/* Glow Effect */}
                        <motion.div
                            animate={{
                                opacity: [0.3, 0.6, 0.3],
                                scale: [0.8, 1.2, 0.8],
                                backgroundColor: light.color
                            }}
                            transition={{ duration: 3, repeat: Infinity, delay: light.delay }}
                            className="absolute -inset-8 blur-2xl rounded-full"
                        />
                        {/* Core Light */}
                        <motion.div
                            className="relative w-4 h-4 rounded-full shadow-[0_0_20px_2px_rgba(255,255,255,0.5)] border border-white/40"
                            animate={{ backgroundColor: light.color }}
                        />
                        {/* Label */}
                        <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
                            <span className="text-[10px] uppercase tracking-widest font-bold">{light.name}</span>
                        </div>
                    </motion.div>
                ))}

                {/* Header Information */}
                <div className="absolute top-12 left-12 max-w-md pointer-events-auto">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 className="text-4xl font-bold font-[family-name:var(--font-playfair)] mb-4">Eternal <span className="text-[var(--gold-text)]">Memorial</span></h1>
                        <p className="text-white/40 text-sm leading-relaxed mb-8">
                            A cinematic exploration of the lives that became light. Honor the pioneers of faith who cleared the path before us.
                        </p>

                        {/* Search Focus */}
                        <div className="relative mb-8 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-hover:text-[var(--gold-text)] transition-colors" />
                            <input
                                type="text"
                                aria-label="Search for a name"
                                placeholder="Search for a name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-[var(--gold-text)]/30 transition-all font-light"
                            />
                        </div>

                        <Link href="/legacy" className="flex items-center gap-2 text-[var(--gold-text)] text-[10px] font-bold uppercase tracking-widest hover:translate-x-1 transition-transform">
                            Your Legacy Journey <ArrowRight className="w-3 h-3" />
                        </Link>
                    </motion.div>
                </div>

                {/* Modals / Detail View */}
                <AnimatePresence>
                    {selectedLight && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="fixed inset-x-6 bottom-12 z-50 flex justify-center pointer-events-none"
                        >
                            <div className="w-full max-w-xl bg-[#060608]/80 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 flex flex-col md:flex-row gap-8 items-start relative pointer-events-auto shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)]">
                                <button
                                    onClick={() => setSelectedLight(null)}
                                    className="absolute top-8 right-8 text-white/30 hover:text-white transition-colors"
                                >
                                    Close
                                </button>

                                <div className="w-20 h-20 rounded-3xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                                    <motion.div className="absolute inset-0 opacity-20" animate={{ backgroundColor: selectedLight.color }} />
                                    <motion.div className="relative z-10 w-4 h-4 rounded-full shadow-[0_0_20px_white]" animate={{ backgroundColor: selectedLight.color }} />
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-4">
                                        <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)]">{selectedLight.name}</h2>
                                        <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[9px] uppercase tracking-widest text-[var(--gold-text)] font-bold">
                                            {selectedLight.role}
                                        </span>
                                    </div>
                                    <p className="text-white/60 leading-relaxed mb-8 italic">
                                        &ldquo;{selectedLight.description}&rdquo;
                                    </p>
                                    <div className="flex items-center gap-6 pt-6 border-t border-white/5">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] uppercase tracking-widest text-white/20 font-bold mb-1">Impact</span>
                                            <span className="text-white font-medium text-xs">Global Legacy</span>
                                        </div>
                                        <button className="flex items-center gap-2 text-[var(--gold-text)] text-[10px] font-bold uppercase tracking-[0.2em] ml-auto">
                                            Read More History
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom Accent */}
            <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-30" />
        </div>
    );
};

export default MemorialPage;
