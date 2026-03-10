import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Eternal Memorial",
    description: "Honoring the pioneers of faith who cleared the path before us. A cinematic exploration of lives that became light.",
};

export default function MemorialLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
