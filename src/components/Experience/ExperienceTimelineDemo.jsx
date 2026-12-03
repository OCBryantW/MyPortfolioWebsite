import React from "react";
import { Timeline } from "../common/Timeline";
import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from "../ui/accordion";
import { MapPin, Briefcase, FolderGit2, CheckCircle2 } from "lucide-react";
import { experienceData } from "./experienceData";

function ExperienceCard({ experience }) {
    const {
        id,
        type,
        status,
        isActive,
        location,
        title,
        role,
        description,
        projectsTitle = "Contributed Projects (Click to view)",
        projects = [],
    } = experience;

    const statusLabel = [type, status].filter(Boolean).join(" • ");

    return (
        <div className="w-full">
            <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_35px_rgba(0,173,181,0.12)] transition-all duration-300 p-6 sm:p-7 flex flex-col gap-4 items-start w-full">
                {/* Badges Row */}
                <div className="flex items-center gap-2 flex-wrap">
                    {statusLabel && (
                        <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                                isActive
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                    : "bg-slate-100 text-slate-700 border-slate-200"
                            }`}
                        >
                            {isActive ? (
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            ) : (
                                <CheckCircle2 size={13} className="text-emerald-600" />
                            )}
                            {statusLabel}
                        </span>
                    )}

                    {location && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200">
                            <MapPin size={12} className="text-tert" />
                            {location}
                        </span>
                    )}
                </div>

                {/* Title & Role */}
                <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                        {title}
                    </h4>
                    {role && (
                        <p className="text-sm font-semibold text-tert mt-1 flex items-center gap-1.5">
                            <Briefcase size={15} /> {role}
                        </p>
                    )}
                </div>

                {/* Description */}
                {description && (
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {description}
                    </p>
                )}

                {/* Accordion Dropdown (Default closed) */}
                {projects.length > 0 && (
                    <div className="w-full mt-2 pt-2 border-t border-slate-200/80">
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem
                                value={`${id}-projects`}
                                className="border border-slate-200/80 rounded-xl px-4 bg-slate-50/70"
                            >
                                <AccordionTrigger className="text-sm font-semibold text-slate-800 hover:text-tert hover:no-underline py-3">
                                    <span className="flex items-center gap-2">
                                        <FolderGit2 size={16} className="text-tert" />
                                        {projectsTitle}
                                    </span>
                                </AccordionTrigger>
                                <AccordionContent className="pt-2 pb-4 text-slate-600">
                                    <ul className="space-y-3">
                                        {projects.map((project, index) => {
                                            const isHighlighted =
                                                project.isHighlight ??
                                                project.status?.toLowerCase() === "in progress";

                                            return (
                                                <li
                                                    key={`${id}-project-${project.name}-${index}`}
                                                    className="p-3.5 rounded-lg bg-white border border-slate-200/80 shadow-sm flex flex-col gap-1"
                                                >
                                                    <div className="flex items-center justify-between gap-2">
                                                        <span className="font-semibold text-slate-900 text-sm flex items-center gap-2">
                                                            <span className="w-2 h-2 rounded-full bg-tert shrink-0" />
                                                            {project.name}
                                                        </span>
                                                        {project.status && (
                                                            <span
                                                                className={`text-[11px] font-medium px-2 py-0.5 rounded border shrink-0 ${
                                                                    isHighlighted
                                                                        ? "bg-tert/10 text-tert border-tert/20"
                                                                        : "bg-slate-100 text-slate-600 border-slate-200"
                                                                }`}
                                                            >
                                                                {project.status}
                                                            </span>
                                                        )}
                                                    </div>
                                                    {project.description && (
                                                        <p className="text-xs text-slate-500 mt-0.5">
                                                            {project.description}
                                                        </p>
                                                    )}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>
                )}
            </div>
        </div>
    );
}

export function ExperienceTimelineDemo() {
    const timelineData = experienceData.map((experience) => ({
        title: experience.period,
        content: <ExperienceCard experience={experience} />,
    }));

    return (
        <div className="relative w-full">
            <Timeline data={timelineData} />
        </div>
    );
}
