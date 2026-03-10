import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Atmospheric Tabernacle",
    description: "Immerse yourself in a sacred atmosphere of audio and light. A space for deep prayer and divine encounter.",
};

export default function TabernacleLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
