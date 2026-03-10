import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Holy Scripture | JesusEndlessGrace",
    description: "Dive deep into the Word of God with our cinematic Bible experience. Explore the Gospel of John, Psalms, and the Verse of the Day in your language.",
};

export default function BibleLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
