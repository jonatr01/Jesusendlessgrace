"use client";

import LessonEngine, { Problem } from "@/components/learn/LessonEngine";
import { useAuth } from "@/context/AuthContext";
import { useParams, redirect } from "next/navigation";
import { useEffect, useMemo } from "react";

// Mock Data Source for Lessons
const LESSON_DATA: Record<string, { title: string; problems: Problem[]; xp: number }> = {
    "1-1": {
        title: "In the Beginning",
        xp: 20,
        problems: [
            {
                id: "p1",
                type: "assemble",
                prompt: "Translate this sentence",
                correctAnswer: "In the beginning God created the heavens and the earth",
                options: ["In", "the", "beginning", "God", "created", "the", "heavens", "and", "the", "earth", "darkness", "light"],
            },
            {
                id: "p2",
                type: "fill-blank",
                prompt: "Complete the verse: Genesis 1:1",
                correctAnswer: "In the beginning",
                options: ["In the end", "In the beginning", "After a while"],
            },
            {
                id: "p3",
                type: "assemble",
                prompt: "Order the words correctly",
                correctAnswer: "And God said Let there be light",
                options: ["And", "God", "said", "Let", "there", "be", "light", "darkness", "was"],
            },
        ],
    },
    "1-2": {
        title: "Light & Dark",
        xp: 20,
        problems: [
            {
                id: "p1",
                type: "assemble",
                prompt: "Translate this sentence",
                correctAnswer: "God called the light Day",
                options: ["God", "called", "the", "light", "Day", "Night", "Darkness"],
            },
        ]
    }
};

export default function LessonPage() {
    const { id } = useParams();
    const lessonId = (Array.isArray(id) ? id[0] : id) || "1-1";
    const { user, isLoading } = useAuth();

    // Get data or default to 1-1 if not found for demo
    const lesson = LESSON_DATA[lessonId] || LESSON_DATA["1-1"];

    useEffect(() => {
        if (!isLoading && !user) {
            redirect("/login");
        }
    }, [user, isLoading]);

    if (isLoading || !user) return null;

    return (
        <LessonEngine
            lessonId={lessonId}
            title={lesson.title}
            problems={lesson.problems}
            xpReward={lesson.xp}
        />
    );
}
