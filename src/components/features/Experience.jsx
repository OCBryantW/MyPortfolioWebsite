import React from 'react';
import { ExperienceTimelineDemo } from '../Experience/ExperienceTimelineDemo';
import { Briefcase } from 'lucide-react';

const Experience = () => {
    return (
        <section
            id='experience'
            data-nav-theme="light"
            className="w-full min-h-screen flex flex-col items-center pt-24 pb-20 relative bg-gradient-to-b from-white via-slate-50 to-white"
        >
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-tert/10 border border-tert/30 text-tert text-xs font-semibold uppercase tracking-widest mb-3 backdrop-blur-md shadow-sm">
                <Briefcase size={14} className="text-tert" />
                Career Journey
            </div>

            {/* Title & Subtitle (Clean light theme, no green background) */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 text-center">
                Work Experience
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl text-center leading-relaxed px-4">
                Professional internships, engineering roles, and practical software development contributions.
            </p>

            {/* Decorative Divider Gradients */}
            <div className="w-[40rem] max-w-full h-12 relative px-4 mt-3 mb-6">
                <div className="absolute inset-x-2/5 sm:inset-x-60 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-1/4 sm:w-1/4 blur-sm" />
                <div className="absolute inset-x-1 sm:inset-x-1 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-4/4 sm:w-4/4" />
                <div className="absolute inset-x-2/5 sm:inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 sm:w-1/4 blur-sm" />
                <div className="absolute inset-x-1 sm:inset-x-1 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-4/4 sm:w-4/4" />
            </div>

            {/* Experience Timeline */}
            <ExperienceTimelineDemo />
        </section>
    );
};

export default Experience;
