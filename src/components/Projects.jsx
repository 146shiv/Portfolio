import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import SectionHeading from './SectionHeading';

const Projects = () => {
    return (
        <section id="projects" className="scroll-mt-8 pb-20">
            <SectionHeading index="03">Projects</SectionHeading>
            <ul className="space-y-2">
                {PROJECTS.map((project) => (
                    <li
                        key={project.id}
                        className="group rounded-xl p-4 transition duration-300 hover:-translate-y-1 hover:bg-accent/5"
                    >
                        <h3 className="text-base font-bold text-ink transition-colors group-hover:text-accent">
                            {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {(project.tags || []).map((tag) => (
                                <li
                                    key={tag.name}
                                    className="rounded-full border border-line px-2 py-1 text-xs font-bold text-accent"
                                >
                                    {tag.name}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold">
                            {project.caseStudyLink && (
                                <Link
                                    to={project.caseStudyLink}
                                    className="text-accent underline decoration-accent underline-offset-4 transition-colors hover:text-ink"
                                >
                                    Case study
                                </Link>
                            )}
                            {project.liveDemoUrl && (
                                <a
                                    href={project.liveDemoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-accent underline decoration-accent underline-offset-4 transition-colors hover:text-ink"
                                >
                                    Live
                                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </a>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Projects;
