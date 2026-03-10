export async function generateStaticParams() {
    return [
        { slug: "7-days-prayer" },
        { slug: "finding-peace" },
    ];
}

import PlansClientPage from "./PlansClientPage";
import { PLANS_DATA } from "@/lib/spiritualData";
import { notFound } from "next/navigation";

export default async function PlansDynamicPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const plan = PLANS_DATA[slug];

    if (!plan) return notFound();

    return <PlansClientPage plan={plan} />;
}
