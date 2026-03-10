import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Spiritual Growth Academy",
    description: "Master the sacred rhythms of faith through our cinematic learning experience. Track your spiritual journey and grow in the grace of Jesus.",
};

export default function AcademyLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
