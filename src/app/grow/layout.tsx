import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Spiritual Growth",
    description: "Deepen your relationship with God through reading plans, devotionals, and resources for your daily walk of faith.",
};

export default function GrowLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
