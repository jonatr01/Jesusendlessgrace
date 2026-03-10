"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils"; // Assuming you have utility classes, otherwise I'll use standard className prop

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

export default function Section({ children, className = "", delay = 0 }: SectionProps) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }} // smooth easeOutExpo-ish
            className={className}
        >
            {children}
        </motion.section>
    );
}
