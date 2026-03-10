import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Prophetic Stream",
    description: "Join the live stream of prayer, insights, and global faith activity. Experience the pulse of God's work across the world.",
};

export default function StreamLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
