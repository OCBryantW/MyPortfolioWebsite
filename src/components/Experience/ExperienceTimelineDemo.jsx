import React from "react";
import { Timeline } from "../common/Timeline";
import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from "../ui/accordion";
import { MapPin, Briefcase, FolderGit2, CheckCircle2 } from "lucide-react";

export function ExperienceTimelineDemo() {
    const data = [
        {
            title: "December 2025 - Present",
            content: (
                <div className="w-full">
                    {/* Same card style as Education Experience, without image */}
                    <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_35px_rgba(0,173,181,0.12)] transition-all duration-300 p-6 sm:p-7 flex flex-col gap-4 items-start w-full">
                        {/* Badges Row */}
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                Internship • Active
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200">
                                <MapPin size={12} className="text-tert" />
                                Semarang, Indonesia
                            </span>
                        </div>

                        {/* Title & Role */}
                        <div>
                            <h4 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                                Internship at PT Mitra Kasih Perkasa
                            </h4>
                            <p className="text-sm font-semibold text-tert mt-1 flex items-center gap-1.5">
                                <Briefcase size={15} /> Front End Developer
                            </p>
                        </div>

                        {/* Description */}
                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                            Interned as a Front End Developer at PT Mitra Kasih Perkasa, Semarang, Indonesia. I contributed to various projects, as detailed in this dropdown list.
                        </p>

                        {/* Accordion Dropdown (Default closed) */}
                        <div className="w-full mt-2 pt-2 border-t border-slate-200/80">
                            <Accordion type="single" collapsible className="w-full">
                                <AccordionItem
                                    value="projects-list"
                                    className="border border-slate-200/80 rounded-xl px-4 bg-slate-50/70"
                                >
                                    <AccordionTrigger className="text-sm font-semibold text-slate-800 hover:text-tert hover:no-underline py-3">
                                        <span className="flex items-center gap-2">
                                            <FolderGit2 size={16} className="text-tert" />
                                            Contributed Projects (Click to view)
                                        </span>
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-2 pb-4 text-slate-600">
                                        <ul className="space-y-3">
                                            <li className="p-3.5 rounded-lg bg-white border border-slate-200/80 shadow-sm flex flex-col gap-1">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-semibold text-slate-900 text-sm flex items-center gap-2">
                                                        <span className="w-2 h-2 rounded-full bg-tert" />
                                                        Project 1
                                                    </span>
                                                    <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-tert/10 text-tert border border-tert/20">
                                                        In Progress
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-500 mt-0.5">
                                                    Front End interface development, responsive layout design, and component integration.
                                                </p>
                                            </li>
                                            <li className="p-3.5 rounded-lg bg-white border border-slate-200/80 shadow-sm flex flex-col gap-1">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-semibold text-slate-900 text-sm flex items-center gap-2">
                                                        <span className="w-2 h-2 rounded-full bg-tert" />
                                                        Project 2
                                                    </span>
                                                    <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                                                        Contributed
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-500 mt-0.5">
                                                    Interactive dashboard development, API communication, and state management.
                                                </p>
                                            </li>
                                            <li className="p-3.5 rounded-lg bg-white border border-slate-200/80 shadow-sm flex flex-col gap-1">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-semibold text-slate-900 text-sm flex items-center gap-2">
                                                        <span className="w-2 h-2 rounded-full bg-tert" />
                                                        Project 3
                                                    </span>
                                                    <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                                                        Contributed
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-500 mt-0.5">
                                                    Cross-device optimization, bug fixing, and UI/UX consistency enhancements.
                                                </p>
                                            </li>
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className="relative w-full">
            <Timeline data={data} />
        </div>
    );
}
