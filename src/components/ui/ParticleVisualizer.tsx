"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    alpha: number;
}

interface ParticleVisualizerProps {
    color: string;
    intensity: number;
    isActive: boolean;
}

export default function ParticleVisualizer({ color, intensity, isActive }: ParticleVisualizerProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<Particle[]>([]);
    const animationFrameId = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            init();
        };

        const init = () => {
            const count = 300;
            particles.current = Array.from({ length: count }).map(() => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                alpha: Math.random() * 0.5 + 0.1,
            }));
        };

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = color;

            particles.current.forEach((p) => {
                // Update physics
                if (isActive) {
                    const dx = canvas.width / 2 - p.x;
                    const dy = canvas.height / 2 - p.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const force = 0.05 * intensity;

                    p.vx += (dx / dist) * force;
                    p.vy += (dy / dist) * force;
                    p.vx *= 0.95; // Friction
                    p.vy *= 0.95;
                } else {
                    p.vx += (Math.random() - 0.5) * 0.02;
                    p.vy += (Math.random() - 0.5) * 0.02;
                    p.vx *= 0.99;
                    p.vy *= 0.99;
                }

                p.x += p.vx;
                p.y += p.vy;

                // Boundary check
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                // Render
                ctx.globalAlpha = isActive ? p.alpha * 1.5 : p.alpha;
                ctx.beginPath();
                ctx.arc(p.x, p.y, isActive ? p.size * 2 : p.size, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId.current = requestAnimationFrame(draw);
        };

        window.addEventListener("resize", resize);
        resize();
        draw();

        return () => {
            window.removeEventListener("resize", resize);
            if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        };
    }, [color, intensity, isActive]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-1000 opacity-60"
        />
    );
}
