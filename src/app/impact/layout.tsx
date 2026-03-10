import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Global Impact | JesusEndlessGrace",
    description: "See how the Gospel is transforming lives across the globe. Explore our mission reports and impact stories.",
};

export default function ImpactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
