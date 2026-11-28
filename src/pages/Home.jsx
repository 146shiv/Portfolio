import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Expertise from '../components/Expertise';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import { HERO_CONTENT, NAV_LINKS, SOCIAL_LINKS } from '../constants';

const SIDE_SOCIALS = SOCIAL_LINKS.filter((social) => social.url && social.url !== '#');

const SocialIcon = ({ name }) => {
    if (name === 'LinkedIn') {
        return (
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
        );
    }
    if (name === 'GitHub') {
        return (
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
        );
    }
    return (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    );
};

const Home = () => {
    const location = useLocation();
    const [activeId, setActiveId] = useState('about');

    useEffect(() => {
        if (!location.hash) return;
        const id = location.hash.substring(1);
        const element = document.getElementById(id);
        if (!element) return;
        const timer = setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveId(id);
        }, 100);
        return () => clearTimeout(timer);
    }, [location]);

    useEffect(() => {
        const updateActive = () => {
            const marker = window.innerHeight * 0.3;
            let current = NAV_LINKS[0].id;
            for (const link of NAV_LINKS) {
                const element = document.getElementById(link.id);
                if (element && element.getBoundingClientRect().top <= marker) {
                    current = link.id;
                }
            }
            setActiveId(current);
        };

        updateActive();
        window.addEventListener('scroll', updateActive, { passive: true });
        return () => window.removeEventListener('scroll', updateActive);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
        setActiveId(id);
    };

    return (
        <div className="mx-auto w-full max-w-6xl bg-paper px-6 sm:px-8 lg:px-12">
            <div className="lg:flex lg:justify-between lg:gap-16">
                <header className="pt-12 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:shrink-0 lg:flex-col lg:justify-between lg:py-24">
                    <div>
                        <p className="text-sm font-bold text-accent">{HERO_CONTENT.greeting}</p>
                        <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                            Shivendra Yadav
                        </h1>
                        <p className="mt-3 text-lg text-ink sm:text-xl">Full Stack Developer</p>
                        <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
                            MERN stack specialist, Java DSA, and backend enthusiast. I build scalable, user-centric, and high-performance applications.
                        </p>

                        <nav className="mt-8 lg:mt-12" aria-label="Sections">
                            <ul className="flex gap-5 overflow-x-auto pb-1 lg:flex-col lg:gap-4 lg:overflow-visible">
                                {NAV_LINKS.map((link) => {
                                    const isActive = activeId === link.id;
                                    return (
                                        <li key={link.id}>
                                            <button
                                                type="button"
                                                onClick={() => scrollToSection(link.id)}
                                                aria-current={isActive ? 'true' : undefined}
                                                className={`group flex items-center gap-3 text-xs font-semibold uppercase tracking-widest transition-colors ${
                                                    isActive ? 'text-accent' : 'text-muted hover:text-ink'
                                                }`}
                                            >
                                                <span
                                                    className={`hidden h-px transition-all lg:block ${
                                                        isActive ? 'w-16 bg-accent' : 'w-8 bg-line group-hover:w-16 group-hover:bg-accent'
                                                    }`}
                                                />
                                                {link.label}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-5 lg:mt-0">
                        <ul className="flex items-center gap-4">
                            {SIDE_SOCIALS.map((social) => (
                                <li key={social.name}>
                                    <a
                                        href={social.url}
                                        target={social.external ? '_blank' : undefined}
                                        rel={social.external ? 'noopener noreferrer' : undefined}
                                        aria-label={social.name}
                                        className="text-accent transition-colors hover:text-ink"
                                    >
                                        <SocialIcon name={social.name} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <a
                            href={HERO_CONTENT.resumePdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-accent underline decoration-accent underline-offset-4 transition-colors hover:text-ink"
                        >
                            Resume
                        </a>
                        <a
                            href={HERO_CONTENT.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-accent underline decoration-accent underline-offset-4 transition-colors hover:text-ink"
                        >
                            GitHub
                        </a>
                    </div>
                </header>

                <main className="pb-16 pt-8 lg:w-[52%] lg:py-24">
                    <Hero />
                    <Expertise />
                    <Projects />
                    <Contact />
                </main>
            </div>
        </div>
    );
};

export default Home;
