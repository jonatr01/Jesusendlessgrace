import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Media Library | JesusEndlessGrace",
    description: "Explore our archive of cinematic worship videos, teachings, and stories of faith.",
};

export default function MediaLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
