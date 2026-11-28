import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const ReviewBo = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="relative z-10 pt-24 pb-20">
            <section className="px-4 sm:px-6 lg:px-8 mb-16">
                <div className="max-w-6xl mx-auto">
                    <div className="relative rounded-3xl overflow-hidden aspect-video md:aspect-[21/9] bg-gradient-to-br from-emerald-900 to-slate-900 border border-slate-800 shadow-2xl animate-fade-in-up">
                        <div className="absolute inset-0 flex items-center justify-center flex-col p-6 text-center">
                            <h1 className="relative z-10 text-4xl md:text-6xl font-extrabold text-white mb-4">
                                ReviewBro.ai
                            </h1>
                            <p className="relative z-10 text-emerald-200 text-lg md:text-xl max-w-2xl bg-slate-900/50 backdrop-blur-sm p-4 rounded-xl border border-emerald-500/30">
                                Get More Google Reviews with AI QR Funnels
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 md:flex md:justify-between md:items-start gap-8 animate-fade-in-up">
                        <div className="md:w-2/3">
                            <h2 className="mb-4 border-b border-accent pb-1 text-3xl font-bold text-ink">Project Overview</h2>
                            <p className="text-lg leading-relaxed text-muted">
                                ReviewBo is a SaaS product built for Indian local businesses to turn happy customers into 5-star Google reviews. Businesses place a branded QR code at their counter — customers scan, rate, and leave a real review in under 30 seconds. Bad ratings stay private in an inbox; good ones redirect straight to Google, Zomato, or Trustpilot. AI-powered review suggestions, multilingual support, WhatsApp follow-ups, and a live analytics dashboard round out the platform.
                            </p>
                            <div className="mt-8 flex gap-4">
                                <a href="https://reviewbro.ai" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-bold text-white transition-all hover:bg-ink">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                                    Live Demo
                                </a>
                            </div>
                        </div>

                        <div className="mt-8 rounded-2xl border border-line bg-paper p-6 md:mt-0 md:w-1/3">
                            <h3 className="mb-4 text-lg font-bold text-ink">Tech Stack</h3>
                            <div className="flex flex-wrap gap-2">
                                {['React', 'Node.js', 'Groq AI', 'QR Funnels', 'Analytics', 'WhatsApp API'].map(tech => (
                                    <span key={tech} className="rounded-full border border-line px-3 py-1 text-sm font-bold text-accent">{tech}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 animate-fade-in-up">
                <h2 className="mb-8 border-b border-accent pb-1 text-2xl font-bold text-ink">Key Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="rounded-xl border border-line bg-paper p-6 transition-colors hover:bg-accent/5">
                        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                        </div>
                        <h3 className="mb-2 font-bold text-ink">Smart QR Review Funnel</h3>
                        <p className="text-sm text-muted">One QR code collects ratings, shows AI-suggested review text, and redirects happy customers to Google in one tap.</p>
                    </div>
                    <div className="rounded-xl border border-line bg-paper p-6 transition-colors hover:bg-accent/5">
                        <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-400 mb-4">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
                        </div>
                        <h3 className="mb-2 font-bold text-ink">AI Review Suggestions</h3>
                        <p className="text-sm text-muted">Groq-powered review drafts tailored to business type, keywords, and tone — in Hindi, English, and regional languages.</p>
                    </div>
                    <div className="rounded-xl border border-line bg-paper p-6 transition-colors hover:bg-accent/5">
                        <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                        </div>
                        <h3 className="mb-2 font-bold text-ink">Negative Review Filter</h3>
                        <p className="text-sm text-muted">Ratings below your threshold never reach Google — they land in a private inbox so you can fix issues before they go public.</p>
                    </div>
                </div>
            </section>

            <div className="max-w-4xl mx-auto mt-20 px-4 text-center">
                <Link to="/#projects" className="inline-flex items-center font-bold text-accent underline decoration-accent underline-offset-4 transition-colors hover:text-ink">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Featured Projects
                </Link>
            </div>
        </main>
    );
};

export default ReviewBo;
