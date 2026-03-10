"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Music, CloudRain, Wind, Heart, Settings2 } from "lucide-react";

const SOUNDSCAPES = [
    { id: "sacred-silence", name: "Sacred Silence", icon: Heart, url: "https://assets.mixkit.co/music/preview/mixkit-ethereal-meditation-167.mp3" },
    { id: "desert-wind", name: "Desert Wind", icon: Wind, url: "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3" },
    { id: "healing-rain", name: "Healing Rain", icon: CloudRain, url: "https://assets.mixkit.co/active_storage/sfx/2405/2405-preview.mp3" },
    { id: "divine-light", name: "Divine Light", icon: Music, url: "https://assets.mixkit.co/music/preview/mixkit-hazy-spirit-147.mp3" }
];

export default function SanctuaryAudio() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTrack, setCurrentTrack] = useState(SOUNDSCAPES[0]);
    const [volume, setVolume] = useState(0.3);
    const [isOpen, setIsOpen] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(e => console.log("Audio play blocked", e));
            }
            setIsPlaying(!isPlaying);
        }
    };

    const selectTrack = (track: typeof SOUNDSCAPES[0]) => {
        setCurrentTrack(track);
        setIsPlaying(true);
        if (audioRef.current) {
            audioRef.current.src = track.url;
            audioRef.current.play();
        }
    };

    return (
        <div className="fixed bottom-28 left-8 z-[1500] flex items-end gap-4 pointer-events-auto">
            <audio
                ref={audioRef}
                src={currentTrack.url}
                loop
            />

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: -25, filter: "blur(10px)" }}
                        animate={{ opacity: 1, scale: 1, x: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.9, x: -25, filter: "blur(10px)" }}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        className="w-72 bg-[#060608]/80 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-6 shadow-[0_0_40px_rgba(0,0,0,0.6)] mb-3"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Sanctuary Audio</h3>
                            <button onClick={() => setIsOpen(false)} title="Close Menu">
                                <Settings2 className="w-4 h-4 text-white/20 hover:text-white transition-colors" />
                            </button>
                        </div>

                        {/* Track List */}
                        <div className="space-y-2 mb-8">
                            {SOUNDSCAPES.map(track => (
                                <button
                                    key={track.id}
                                    onClick={() => selectTrack(track)}
                                    className={`w-full flex items-center gap-4 p-3.5 rounded-2xl border transition-all duration-300 ${currentTrack.id === track.id
                                            ? "bg-[#F6CF4B]/10 border-[#F6CF4B]/20 text-[#F6CF4B] shadow-[inset_0_0_20px_rgba(246,207,75,0.05)]"
                                            : "bg-white/5 border-transparent text-white/40 hover:bg-white/10 hover:text-white"
                                        }`}
                                >
                                    <track.icon className="w-4 h-4" />
                                    <span className="text-[11px] font-bold uppercase tracking-widest">{track.name}</span>
                                    {currentTrack.id === track.id && isPlaying && (
                                        <div className="ml-auto flex gap-0.5 items-end h-3">
                                            {[1, 2, 3].map(i => (
                                                <motion.div
                                                    key={i}
                                                    animate={{ height: ["20%", "100%", "20%"] }}
                                                    transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
                                                    className="w-[2px] rounded-full bg-[#F6CF4B]"
                                                />
                                            ))}
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Volume Control */}
                        <div className="flex items-center gap-3">
                            <Volume2 className="w-4 h-4 text-white/20" />
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                value={volume}
                                onChange={(e) => setVolume(parseFloat(e.target.value))}
                                className="flex-1 h-1.5 bg-white/10 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-[#F6CF4B] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(246,207,75,0.5)] cursor-pointer"
                                title="Adjust Volume"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl ${isOpen ? "bg-white text-black scale-105" : "bg-white/5 backdrop-blur-xl border border-white/10 text-white/50 hover:border-[#F6CF4B]/40 hover:text-white hover:bg-white/10"
                    }`}
                title="Sanctuary Audio"
            >
                <Music className={`w-5 h-5 ${isPlaying ? "text-[#F6CF4B]" : ""}`} />
            </motion.button>

            {/* Main Play/Pause Button */}
            {!isOpen && (
                <motion.button
                    initial={{ opacity: 0, x: -15, scale: 0.8 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    onClick={togglePlay}
                    className="w-14 h-14 rounded-full bg-[#F6CF4B] flex items-center justify-center text-black shadow-lg hover:shadow-[0_0_40px_rgba(246,207,75,0.4)] transition-all duration-300"
                    title={isPlaying ? "Pause Atmosphere" : "Resume Atmosphere"}
                >
                    {isPlaying ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
                </motion.button>
            )}
        </div>
    );
}
