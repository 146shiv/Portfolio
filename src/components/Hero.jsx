import React from 'react';
import heroImage from '../assets/pic.jpg';
import { HERO_CONTENT } from '../constants';
import SectionHeading from './SectionHeading';

const Hero = () => {
    return (
        <section id="about" className="scroll-mt-8 pb-20">
            <SectionHeading index="01">About</SectionHeading>
            <div className="flex items-start gap-5">
                <img
                    src={heroImage}
                    alt="Shivendra Yadav"
                    className="h-16 w-16 shrink-0 rounded-full border border-line object-cover sm:h-20 sm:w-20"
                />
                <div>
                    <p className="text-base leading-relaxed text-muted">
                        <span className="font-bold text-ink">
                            {HERO_CONTENT.headlineStart} {HERO_CONTENT.headlineEnd}.
                        </span>{' '}
                        {HERO_CONTENT.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {HERO_CONTENT.techStack.map((tech) => (
                            <li
                                key={tech}
                                className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-bold text-accent"
                            >
                                {tech}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Hero;
