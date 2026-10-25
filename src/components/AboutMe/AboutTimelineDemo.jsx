import React from "react";
import { Timeline } from "../common/Timeline";
import { collegeImg, schoolImg } from "../../assets/index";
import { GraduationCap, MapPin, Award, School, CheckCircle2 } from "lucide-react";

const CollegePeriod = () => {
    const today = new Date();
    const mid2027 = new Date('2027-07-01');
    return today >= mid2027 ? 'Mid 2023 - Mid 2027' : 'Mid 2023 - Present';
};

export function AboutTimelineDemo() {
    const data = [
        {
            title: "2020 - 2022",
            content: (
                <div className="w-full">
                    <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_35px_rgba(0,173,181,0.12)] transition-all duration-300 p-6 sm:p-7 flex flex-col lg:flex-row gap-6 items-start">
                        {/* Left Details */}
                        <div className="flex-1 min-w-0">
                            {/* Badges */}
                            <div className="flex items-center gap-2 flex-wrap mb-3">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    <CheckCircle2 size={13} /> Graduated
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200">
                                    <MapPin size={12} className="text-tert" /> Semarang, Indonesia
                                </span>
                            </div>

                            {/* Institution Name */}
                            <h4 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                                Terang Bangsa Christian Senior High School
                            </h4>
                            <p className="text-sm font-medium text-tert mt-1 flex items-center gap-1.5">
                                <School size={14} /> Senior High School Education (SMA)
                            </p>

                            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3.5">
                                Completed high school education with strong emphasis on sciences, discipline, and analytical problem-solving foundation.
                            </p>

                            {/* Score Highlight Box */}
                            <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3 flex-wrap">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-lg bg-tert/10 border border-tert/30 flex items-center justify-center text-tert">
                                        <Award size={16} />
                                    </div>
                                    <span className="text-xs sm:text-sm font-medium text-slate-700">
                                        Overall Average Academic Score
                                    </span>
                                </div>
                                <span className="px-3 py-1 rounded-lg bg-tert/15 text-tert font-bold text-sm border border-tert/30 font-mono">
                                    89.2 / 100
                                </span>
                            </div>
                        </div>

                        {/* Right Photo */}
                        <div className="w-full lg:w-72 shrink-0 rounded-xl overflow-hidden border border-slate-200 shadow-md group">
                            <img
                                src={schoolImg}
                                alt="Terang Bangsa Christian Senior High School"
                                className="w-full h-48 lg:h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: CollegePeriod(),
            content: (
                <div className="w-full">
                    <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_35px_rgba(0,173,181,0.12)] transition-all duration-300 p-6 sm:p-7 flex flex-col lg:flex-row gap-6 items-start">
                        {/* Left Details */}
                        <div className="flex-1 min-w-0">
                            {/* Badges */}
                            <div className="flex items-center gap-2 flex-wrap mb-3">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" /> Undergraduate • Active
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200">
                                    <MapPin size={12} className="text-tert" /> Semarang Campus
                                </span>
                            </div>

                            {/* Institution Name */}
                            <h4 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                                BINUS University @ Semarang
                            </h4>
                            <p className="text-sm font-semibold text-tert mt-1 flex items-center gap-1.5">
                                <GraduationCap size={16} /> Bachelor of Computer Science (B.Comp.Sc / S.Kom)
                            </p>

                            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3.5">
                                Commenced undergraduate studies in Computer Science in September 2023. Actively mastering software engineering, modern web technologies, algorithm design, and collaborative tech leadership.
                            </p>

                            {/* GPA Highlight Box */}
                            <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3 flex-wrap">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-lg bg-tert/10 border border-tert/30 flex items-center justify-center text-tert">
                                        <Award size={16} />
                                    </div>
                                    <span className="text-xs sm:text-sm font-medium text-slate-700">
                                        Cumulative Grade Point Average
                                    </span>
                                </div>
                                <span className="px-3.5 py-1 rounded-lg bg-tert/15 text-tert font-bold text-sm border border-tert/30 font-mono">
                                    GPA 3.69 / 4.00
                                </span>
                            </div>
                        </div>

                        {/* Right Photo */}
                        <div className="w-full lg:w-72 shrink-0 rounded-xl overflow-hidden border border-slate-200 shadow-md group">
                            <img
                                src={collegeImg}
                                alt="BINUS University Semarang Campus"
                                className="w-full h-48 lg:h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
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
