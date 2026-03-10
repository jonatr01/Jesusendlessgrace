import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Prayer Wall",
    description: "You are not alone. Share your prayer requests and lift up others in our global community of faith.",
};

export default function PrayLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
