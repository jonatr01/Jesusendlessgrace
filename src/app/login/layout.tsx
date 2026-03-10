import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign In | JesusEndlessGrace",
    description: "Access your dashboard, tracks your progress, and engage with your community circles.",
};

export default function LoginLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
