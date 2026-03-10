import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Your Dashboard",
    description: "Track your spiritual journey, manage your prayer wall activity, and see the impact of your faith across the globe.",
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
