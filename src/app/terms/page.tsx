"use client";

import { Navbar, Footer } from "@/components/layout";

export default function TermsPage() {
    return (
        <>
            <Navbar />
            <main className="pt-32 pb-24 bg-[var(--background)] min-h-screen">
                <div className="max-w-3xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#060608]/80 border border-white/10 mb-6 backdrop-blur-3xl shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                            <span className="text-[#F6CF4B] text-[10px] uppercase tracking-[0.3em] font-bold">Legal Agreement</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl text-white font-bold font-[family-name:var(--font-playfair)] tracking-tight">Terms of Service</h1>
                    </div>
                    <div className="bg-[#060608]/90 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 md:p-16 shadow-[0_40px_100px_rgba(0,0,0,0.8),_inset_0_0_40px_rgba(255,255,255,0.02)] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F6CF4B]/5 blur-[100px] pointer-events-none" />
                        <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-headings:font-[family-name:var(--font-playfair)] prose-p:text-white/70 prose-a:text-[#F6CF4B] font-[family-name:var(--font-inter)] relative z-10 leading-relaxed">
                            <p className="text-[#F6CF4B] font-bold uppercase tracking-widest text-sm mb-12">Last updated: {new Date().toLocaleDateString()}</p>

                        <h3>1. Agreement to Terms</h3>
                        <p>
                            These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Jesus Endless Grace ("we," "us" or "our"), concerning your access to and use of the jesusendlessgrace.com website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the "Site").
                        </p>

                        <h3>2. Intellectual Property Rights</h3>
                        <p>
                            Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
                        </p>

                        <h3>3. User Representations</h3>
                        <p>
                            By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary; (3) you have the legal capacity and you agree to comply with these Terms of Service.
                        </p>

                        <h3>4. Prohibited Activities</h3>
                        <p>
                            You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
                        </p>

                        <h3>5. Contact Us</h3>
                        <p>
                            In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at: <a href="mailto:hello@jesusendlessgrace.com">hello@jesusendlessgrace.com</a>.
                        </p>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}


