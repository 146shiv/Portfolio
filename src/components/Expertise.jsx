import React from 'react';
import { EXPERTISE_CONTENT } from '../constants';
import SectionHeading from './SectionHeading';

const rows = [
    {
        title: EXPERTISE_CONTENT.fullStack.title,
        description: EXPERTISE_CONTENT.fullStack.description,
        tags: EXPERTISE_CONTENT.fullStack.skills,
    },
    {
        title: EXPERTISE_CONTENT.dsa.title,
        description: EXPERTISE_CONTENT.dsa.description,
        tags: EXPERTISE_CONTENT.dsa.stats.map((stat) => `${stat.value} ${stat.label}`),
    },
    {
        title: EXPERTISE_CONTENT.tools.title,
        description: EXPERTISE_CONTENT.tools.description,
        tags: EXPERTISE_CONTENT.tools.skills,
    },
];

const Expertise = () => {
    return (
        <section id="experience" className="scroll-mt-8 pb-20">
            <SectionHeading index="02">Experience</SectionHeading>
            <ol className="space-y-2">
                {rows.map((row) => (
                    <li
                        key={row.title}
                        className="rounded-xl p-4 transition duration-300 hover:-translate-y-1 hover:bg-accent/5"
                    >
                        <h3 className="text-base font-bold text-ink">{row.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{row.description}</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {row.tags.map((tag) => (
                                <li
                                    key={tag}
                                    className="rounded-full border border-line px-3 py-1 text-xs font-bold text-accent"
                                >
                                    {tag}
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ol>
        </section>
    );
};

export default Expertise;
