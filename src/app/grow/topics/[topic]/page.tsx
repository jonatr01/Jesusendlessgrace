import Link from "next/link";
import { ArrowLeft, Compass, Play, BookOpen, Clock } from "lucide-react";
import { Navbar, Footer } from "@/components/layout";
import { PLANS_DATA } from "@/lib/spiritualData";
import { notFound } from "next/navigation";

// Generate static routes for the predefined topics to ensure fast build
export async function generateStaticParams() {
    return [
        { topic: "first-steps" },
        { topic: "prayer" },
        { topic: "scripture" },
        { topic: "identity" },
        { topic: "purpose" },
        { topic: "culture" },
        { topic: "family" },
        { topic: "safety" },
    ];
}

const TOPIC_META: Record<string, { title: string, desc: string, color: string }> = {
    "first-steps": { title: "First Steps", desc: "Foundational teachings for new believers.", color: "#F6CF4B" },
    "prayer": { title: "Prayer", desc: "Learn to communicate with the Creator.", color: "#FB7185" },
    "scripture": { title: "Scripture", desc: "Dive deep into the living Word of God.", color: "#60A5FA" },
    "identity": { title: "Identity", desc: "Discover who you are in Christ.", color: "#C084FC" },
    "purpose": { title: "Purpose", desc: "Find your calling and live it out.", color: "#34D399" },
    "culture": { title: "Culture", desc: "Navigate the modern world with ancient faith.", color: "#FB923C" },
    "family": { title: "Family", desc: "God's design for relationships and home.", color: "#F472B6" },
    "safety": { title: "Safety", desc: "Finding refuge in the storms of life.", color: "#2DD4BF" },
};

export default function TopicPage({ params }: { params: { topic: string } }) {
    // Reconstruct topic format from URL slug (e.g. "first-steps" -> "first-steps" inside the Record)
    // The link from grow/page.tsx creates lowercased URLs which might have spaces converted to %20 or hyphens.
    // Assuming 'first steps' became 'first%20steps' or 'first-steps'. We normalize it.
    const normalizedParam = decodeURIComponent(params.topic).replace(/\s+/g, '-').toLowerCase();

    let topicData = TOPIC_META[normalizedParam];

    // Fallback if not strictly matching one of the top 8 (e.g. user manually types `/topics/grace`)
    if (!topicData) {
        topicData = {
            title: decodeURIComponent(params.topic).split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
            desc: "Curated resources for your spiritual journey.",
            color: "#FFFFFF"
        };
    }

    // Filter plans that relate loosely to the topic
    const relatedPlans = Object.values(PLANS_DATA).filter(plan =>
        plan.category === normalizedParam ||
        (normalizedParam === 'first-steps' && plan.category === 'foundations') ||
        (normalizedParam === 'scripture' && plan.slug.includes('john')) ||
        (normalizedParam === 'prayer' && plan.slug.includes('prayer')) ||
        (normalizedParam === 'safety' && plan.category === 'peace')
    );

    // If no exact match, just show all plans to fill the page with content
    const displayPlans = relatedPlans.length > 0 ? relatedPlans : Object.values(PLANS_DATA);

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-32 pb-32 bg-[#09090B] cinematic-grain relative overflow-hidden">
                {/* Cinematic Background Atmosphere */}
                <div className="absolute inset-0 pointer-events-none">
                    <div
                        className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3 opacity-20"
                        style={{ backgroundColor: topicData.color }}
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.03)_0%,transparent_50%)]" />
                </div>

                <div className="max-w-6xl mx-auto px-6 relative z-10">
                    {/* Header */}
                    <div className="mb-24 text-center">
                        <Link href="/grow" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 text-xs font-bold uppercase tracking-[0.2em] px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                            <ArrowLeft className="w-4 h-4" /> Back to Topics
                        </Link>

                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-8 border backdrop-blur-xl shadow-2xl"
                            style={{ backgroundColor: topicData.color + "15", borderColor: topicData.color + "40" }}>
                            <Compass className="w-10 h-10" style={{ color: topicData.color }} />
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter font-[family-name:var(--font-playfair)] mb-8 italic">
                            {topicData.title}
                        </h1>
                        <p className="text-white/40 text-2xl md:text-3xl max-w-3xl mx-auto font-[family-name:var(--font-playfair)] italic">
                            {topicData.desc}
                        </p>
                    </div>

                    {/* Related Plans Section */}
                    <div className="mb-32">
                        <div className="flex items-center justify-between mb-12">
                            <h2 className="text-3xl font-bold text-white tracking-tight">Reading Plans</h2>
                            <div className="h-px flex-1 mx-8 bg-gradient-to-r from-white/10 to-transparent" />
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {displayPlans.map((plan) => (
                                <Link
                                    key={plan.slug}
                                    href={`/grow/plans/${plan.slug}`}
                                    className="group relative bg-[#09090B] border border-white/5 rounded-[2.5rem] p-8 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 overflow-hidden flex flex-col h-full shadow-2xl"
                                >
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-gradient-to-br"
                                        style={{ backgroundImage: `linear-gradient(to bottom right, ${plan.colorHex}, transparent)` }} />

                                    <div className="flex items-start justify-between mb-8 relative z-10">
                                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center border"
                                            style={{ backgroundColor: plan.colorHex + "15", borderColor: plan.colorHex + "30", color: plan.colorHex }}>
                                            <BookOpen className="w-5 h-5" />
                                        </div>
                                        <div className="px-4 py-2 rounded-full bg-white/5 border border-white/5 flex items-center gap-2">
                                            <Clock className="w-3.5 h-3.5 text-white/40" />
                                            <span className="text-xs font-bold text-white tracking-widest uppercase">{plan.durationDays}D</span>
                                        </div>
                                    </div>

                                    <div className="relative z-10 flex-1 flex flex-col">
                                        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text transition-colors duration-300"
                                            style={{ backgroundImage: `linear-gradient(to right, #ffffff, ${plan.colorHex})` }}>
                                            {plan.title}
                                        </h3>
                                        <p className="text-white/40 text-sm leading-relaxed flex-1">
                                            {plan.shortDesc}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Curated Media/Teachings Section (Mocked for robust appearance) */}
                    <div>
                        <div className="flex items-center justify-between mb-12">
                            <h2 className="text-3xl font-bold text-white tracking-tight">Curated Teachings</h2>
                            <div className="h-px flex-1 mx-8 bg-gradient-to-r from-white/10 to-transparent" />
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {[1, 2].map((i) => (
                                <div key={i} className="group cursor-pointer rounded-[3rem] overflow-hidden relative aspect-video border border-white/10 shadow-2xl">
                                    <div className="absolute inset-0 bg-neutral-900" />
                                    {/* Abstract placeholder image generator using gradients to look world-class */}
                                    <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-700 bg-[radial-gradient(circle_at_center,var(--glowColor),transparent_100%)]"
                                        style={{ "--glowColor": topicData.color + "80" } as any} />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />

                                    <div className="absolute inset-0 flex flex-col justify-end p-10 z-10">
                                        <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-all group-hover:scale-110">
                                            <Play className="w-6 h-6 ml-1 fill-current" />
                                        </div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2" style={{ color: topicData.color }}>Teaching Session</p>
                                        <h3 className="text-3xl font-bold text-white font-[family-name:var(--font-playfair)] italic">
                                            The Heart of {topicData.title}
                                        </h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
