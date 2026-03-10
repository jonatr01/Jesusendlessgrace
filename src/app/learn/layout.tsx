import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Learn & Grow | JesusEndlessGrace",
    description: "Deepen your understanding of faith. Explore our curriculum of theological insights, discipleship, and spiritual maturity.",
};

export default function LearnLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
