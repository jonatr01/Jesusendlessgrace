import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Global Community | JesusEndlessGrace",
    description: "Connect with believers worldwide. Join circles of mentorship, theology, and support in a safe and empowering environment.",
};

export default function CommunityLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
