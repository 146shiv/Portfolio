import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const ProfileX = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="relative z-10 pt-24 pb-20">
            {/* Hero / Header */}
            <section className="px-4 sm:px-6 lg:px-8 mb-16">
                <div className="max-w-6xl mx-auto">
                    <div className="relative overflow-hidden rounded-3xl border border-line bg-ink aspect-video md:aspect-[21/9]">
                        <div className="absolute inset-0 flex items-center justify-center flex-col p-6 text-center">
                            <h1 className="relative z-10 mb-4 text-4xl font-bold text-white md:text-6xl">
                                ProfileX
                            </h1>
                            <p className="relative z-10 max-w-2xl rounded-xl border border-white/20 bg-white/10 p-4 text-lg text-white md:text-xl">
                                Smart Business Card Management with QR Integration
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 md:flex md:justify-between md:items-start gap-8 animate-fade-in-up">
                        <div className="md:w-2/3">
                            <h2 className="mb-4 border-b border-accent pb-1 text-3xl font-bold text-ink">Project Overview</h2>
                            <p className="text-lg leading-relaxed text-muted">
                                ProfileX is a dynamic platform designed for professionals and businesses to create multiple digital business cards tailored to different audiences. A core feature is the automated QR code generation, allowing instant sharing of contact details and tech stacks with a simple scan.
                            </p>
                            <div className="mt-8 flex gap-4">
                                <a href="https://profile-x-frontend.vercel.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-bold text-white transition-all hover:bg-ink">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                                    Live Demo
                                </a>
                            </div>
                        </div>

                        {/* Tech Stack Sidebar */}
                        <div className="mt-8 rounded-2xl border border-line bg-paper p-6 md:mt-0 md:w-1/3">
                            <h3 className="mb-4 text-lg font-bold text-ink">Tech Stack</h3>
                            <div className="flex flex-wrap gap-2">
                                {['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'JWT', 'MongoDB'].map(tech => (
                                    <span key={tech} className="rounded-full border border-line px-3 py-1 text-sm font-bold text-accent">{tech}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 animate-fade-in-up">
                <h2 className="mb-8 border-b border-accent pb-1 text-2xl font-bold text-ink">Key Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="rounded-xl border border-line bg-paper p-6 transition-colors hover:bg-accent/5">
                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                        </div>
                        <h3 className="mb-2 font-bold text-ink">Multi-Card System</h3>
                        <p className="text-sm text-muted">Create and manage different cards relationships for various business verticals.</p>
                    </div>
                    <div className="rounded-xl border border-line bg-paper p-6 transition-colors hover:bg-accent/5">
                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                        </div>
                        <h3 className="mb-2 font-bold text-ink">QR Code Integration</h3>
                        <p className="text-sm text-muted">Instant QR generation for each card to share details seamlessly.</p>
                    </div>
                    <div className="rounded-xl border border-line bg-paper p-6 transition-colors hover:bg-accent/5">
                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                        </div>
                        <h3 className="mb-2 font-bold text-ink">Secure Auth</h3>
                        <p className="text-sm text-muted">Robust authentication using JWT to protect user data and card information.</p>
                    </div>
                </div>
            </section>

            {/* Navigation */}
            <div className="max-w-4xl mx-auto mt-20 px-4 text-center">
                <Link to="/#projects" className="inline-flex items-center font-bold text-accent underline decoration-accent underline-offset-4 transition-colors hover:text-ink">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Featured Projects
                </Link>
            </div>
        </main>
    );
};

export default ProfileX;
