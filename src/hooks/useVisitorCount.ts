"use client";

import { useState, useEffect } from "react";

export function useVisitorCount() {
    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        // 1. Get today's base count (seeded by date so it's consistent for everyone on the same day)
        const now = new Date();
        const dateKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

        // Simple hash function to generate a stable random number for the day
        let hash = 0;
        for (let i = 0; i < dateKey.length; i++) {
            hash = ((hash << 5) - hash) + dateKey.charCodeAt(i);
            hash |= 0;
        }

        // Base traffic: ~1200 visitors/day baseline + variation
        const baseCount = 1200 + (Math.abs(hash) % 500);

        // Ramp up based on time of day (more traffic during day)
        const hour = now.getHours();
        const progress = Math.min(1, (hour + 1) / 24); // simplistic linear curve
        const currentEstimate = Math.floor(baseCount * progress);

        // Defer state update to next tick to avoid cascading render warning in strict mode
        setTimeout(() => setCount(currentEstimate), 0);

        // 2. Simulate live increments (randomly every 5-15 seconds)
        const interval = setInterval(() => {
            if (Math.random() > 0.7) {
                setCount(prev => prev + 1);
            }
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return count;
}
