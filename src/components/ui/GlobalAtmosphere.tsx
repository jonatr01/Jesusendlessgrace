"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export function GlobalAtmosphere() {
    const pathname = usePathname();
    const isHome = pathname === "/";

    return (
        <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
            {/* Cinematic Grain - always present but subtle */}
            <div className="absolute inset-0 opacity-[0.03] cinematic-grain" />

            {/* Global Atmospheric Glow - adapt to page */}
            <div
                className={`absolute inset-0 transition-opacity duration-1000 ${isHome
                    ? "bg-[radial-gradient(ellipse_at_50%_10%,_rgba(246,207,75,0.05)_0%,_transparent_70%)]"
                    : "bg-[radial-gradient(ellipse_at_50%_0%,_rgba(246,207,75,0.03)_0%,_transparent_60%)]"
                    }`}
            />

            {/* Floating Orbs - persistent across pages for cohesion */}
            <div className="absolute inset-0">
                {[
                    { x: "10%", y: "20%", s: 300, d: 15 },
                    { x: "85%", y: "15%", s: 400, d: 20 },
                    { x: "70%", y: "70%", s: 350, d: 25 },
                ].map((orb, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full bg-[radial-gradient(circle,_rgba(246,207,75,0.03)_0%,_transparent_70%)] blur-[40px] [left:var(--orb-x)] [top:var(--orb-y)] [width:var(--orb-size)] [height:var(--orb-size)]"
                        style={{
                            "--orb-x": orb.x,
                            "--orb-y": orb.y,
                            "--orb-size": `${orb.s}px`,
                        } as any}
                        animate={{
                            y: [0, -40, 0],
                            x: [0, 20, 0],
                            opacity: [0.3, 0.6, 0.3]
                        }}
                        transition={{
                            duration: orb.d,
                            delay: i * 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
