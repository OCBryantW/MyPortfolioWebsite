"use client";
import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as Motion } from "motion/react";
import { SparklesPreview } from "./Sparkles";
import { certifWalubi, certifEPICVision, certifTECHNO2024 } from "../../assets/index";
import { 
    Award, 
    Maximize2, 
    X, 
    ChevronLeft, 
    ChevronRight, 
    CheckCircle2, 
    Building2,
    Calendar
} from "lucide-react";

const certificatesData = [
    {
        id: 1,
        title: "Committee in HIMTI@Semarang Epic Vision Webinar",
        role: "Event Committee",
        organization: "HIMTI BINUS University",
        year: "2024",
        image: {
            src: certifEPICVision,
            alt: "Certificate Committee HIMTI Epic Vision",
        },
        description: "Served as an active committee member in HIMTI Epic Vision, a large-scale event organized by the Information Technology student association at BINUS University. Played an integral role in planning and executing event operations, showcasing leadership, collaboration, and effective communication within a dynamic team environment.",
        tags: ["Event Management", "Team Collaboration", "HIMTI BINUS"],
    },
    {
        id: 2,
        title: "Volunteer in WALUBI Social Initiatives",
        role: "Community Volunteer",
        organization: "WALUBI Indonesia",
        year: "2024",
        image: {
            src: certifWalubi,
            alt: "Certificate Volunteer in WALUBI",
        },
        description: "Actively contributed as a volunteer under WALUBI, supporting community service and organizational initiatives that promote compassion, unity, and cultural awareness. Demonstrated teamwork, adaptability, and a strong sense of social responsibility in diverse community settings.",
        tags: ["Community Service", "Social Impact", "Volunteer"],
    },
    {
        id: 3,
        title: 'HIMTI KIT Committee in TECHNO 2024 "Transcend"',
        role: "KIT Division Committee",
        organization: "HIMTI BINUS University",
        year: "2024",
        image: {
            src: certifTECHNO2024,
            alt: "Certificate HIMTI KIT committee in TECHNO 2024",
        },
        description: "Actively served as a committee member in the HIMTI KIT Division during TECHNO 2024 “Transcend,” the official welcoming event for incoming Computer Science students from all BINUS University regions.",
        tags: ["Technical Operations", "Student Welcoming", "HIMTI BINUS"],
    },
];

// Interactive Zoom / Detail Modal with Smooth Open/Close Animation & Fixed Height (No Scrollbars)
function CertificateModal({ certificates, currentIndex, onClose, onSelectIndex }) {
    const total = certificates.length;
    const currentCert = certificates[currentIndex];

    const handlePrev = useCallback(() => {
        onSelectIndex((currentIndex - 1 + total) % total);
    }, [currentIndex, total, onSelectIndex]);

    const handleNext = useCallback(() => {
        onSelectIndex((currentIndex + 1) % total);
    }, [currentIndex, total, onSelectIndex]);

    useEffect(() => {
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") handlePrev();
            if (e.key === "ArrowRight") handleNext();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = originalOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose, handlePrev, handleNext]);

    return createPortal(
        <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-[99999] bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
            onClick={onClose}
        >
            <Motion.div
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-[95vw] max-w-4xl h-[88vh] max-h-[820px] bg-slate-900/95 border border-white/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal Header (Fixed height, shrink-0) */}
                <div className="h-16 shrink-0 px-5 sm:px-6 border-b border-white/10 bg-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0 pr-3">
                        <div className="w-8 h-8 rounded-lg bg-tert/20 border border-tert/40 flex items-center justify-center text-tert shrink-0">
                            <Award size={18} />
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-sm sm:text-base font-semibold text-quart truncate">
                                {currentCert.title}
                            </h3>
                            <p className="text-xs text-neutral-400 truncate">
                                {currentCert.organization} • {currentCert.year}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/10 text-neutral-300">
                            {currentIndex + 1} / {total}
                        </span>
                        <button
                            onClick={onClose}
                            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors"
                            aria-label="Close modal"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Modal Body / Image Viewer (Fits completely inside container, NO SCROLLBAR) */}
                <div className="flex-1 min-h-0 w-full relative flex items-center justify-center p-3 sm:p-5 bg-black/60 overflow-hidden">
                    <img
                        key={currentCert.id}
                        src={currentCert.image.src}
                        alt={currentCert.image.alt}
                        className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-2xl border border-white/10 select-none transition-all duration-300"
                    />

                    {/* Navigation Arrows */}
                    {total > 1 && (
                        <>
                            <button
                                onClick={handlePrev}
                                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-tert/90 text-white backdrop-blur-md border border-white/20 transition-all hover:scale-110 shadow-lg"
                                aria-label="Previous certificate"
                            >
                                <ChevronLeft size={22} />
                            </button>
                            <button
                                onClick={handleNext}
                                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-tert/90 text-white backdrop-blur-md border border-white/20 transition-all hover:scale-110 shadow-lg"
                                aria-label="Next certificate"
                            >
                                <ChevronRight size={22} />
                            </button>
                        </>
                    )}
                </div>

                {/* Modal Footer Description (Fixed height, shrink-0) */}
                <div className="shrink-0 px-5 py-3 sm:py-3.5 border-t border-white/10 bg-slate-900/95 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs sm:text-sm">
                    <p className="text-neutral-300 leading-relaxed max-w-2xl">
                        {currentCert.description}
                    </p>
                    <div className="flex gap-1.5 flex-wrap shrink-0">
                        {currentCert.tags.map((tag, idx) => (
                            <span
                                key={idx}
                                className="px-2 py-0.5 rounded bg-tert/10 border border-tert/20 text-tert text-[11px]"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            </Motion.div>
        </Motion.div>,
        document.body
    );
}

export default function Certification() {
    const [selectedModalIndex, setSelectedModalIndex] = useState(null);

    return (
        <section
            id="certification"
            data-nav-theme="dark"
            className="w-full min-h-screen flex flex-col items-center justify-center pb-24 relative overflow-hidden bg-gradient-to-b from-[#181d24] via-[#14181f] to-[#181d24]"
        >
            {/* Backward-compatible anchor for #about */}
            <span id="about" className="absolute -top-24 pointer-events-none" />

            {/* Subtle Ambient Teal Glow - Reduced brightness to keep high contrast for titles */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-tert/10 blur-[140px] rounded-full pointer-events-none -z-10" />

            {/* Sparkles Header / About Me Brand */}
            <SparklesPreview />

            {/* Decorative Divider Gradients */}
            <div className="w-[40rem] max-w-full h-12 relative px-4 mt-2">
                <div className="absolute inset-x-7/16 sm:inset-x-60 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-1/6 sm:w-1/4 blur-sm" />
                <div className="absolute inset-x-5/12 sm:inset-x-1/3 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-1/5 sm:w-1/3" />
                <div className="absolute inset-x-7/16 sm:inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[2px] w-1/6 sm:w-1/4 blur-sm" />
                <div className="absolute inset-x-5/12 sm:inset-x-1/3 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/5 sm:w-1/3" />
            </div>

            {/* Section Heading & Subtitle with high-contrast text and dark background */}
            <div className="flex flex-col items-center text-center mt-6 mb-12 px-4 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-tert/15 border border-tert/40 text-tert text-xs font-semibold uppercase tracking-widest mb-3 backdrop-blur-md shadow-[0_0_15px_rgba(0,173,181,0.2)]">
                    <span className="w-2 h-2 rounded-full bg-tert animate-pulse" />
                    Verified Credentials & Badges
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                    Certifications & Achievements
                </h2>
                <p className="mt-3 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    Official recognitions, leadership roles, and volunteer contributions showcasing continuous personal development and dedication.
                </p>
            </div>

            {/* Modern Card Showcase Grid */}
            <div className="w-full max-w-7xl px-4 sm:px-8 xl:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 z-10">
                {certificatesData.map((cert, index) => (
                    <div
                        key={cert.id}
                        className="group relative rounded-2xl bg-slate-900/60 hover:bg-slate-900/90 border border-white/10 hover:border-tert/60 backdrop-blur-xl p-5 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_-12px_rgba(0,173,181,0.35)]"
                    >
                        {/* Hover Gradient Corner Accent */}
                        <div className="absolute -top-12 -right-12 w-28 h-28 bg-tert/15 rounded-full blur-2xl group-hover:bg-tert/30 transition-all duration-500 pointer-events-none" />

                        <div>
                            {/* Certificate Image Preview Frame */}
                            <div
                                onClick={() => setSelectedModalIndex(index)}
                                className="relative rounded-xl overflow-hidden bg-black/50 border border-white/10 aspect-[16/10] flex items-center justify-center cursor-pointer group/thumb"
                            >
                                <img
                                    src={cert.image.src}
                                    alt={cert.image.alt}
                                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/thumb:scale-105"
                                />

                                {/* Glassmorphism Hover Overlay */}
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 backdrop-blur-[2px]">
                                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 hover:bg-tert text-white text-xs font-medium backdrop-blur-md border border-white/30 shadow-lg transform translate-y-2 group-hover/thumb:translate-y-0 transition-all duration-300">
                                        <Maximize2 size={13} /> View Full
                                    </span>
                                </div>

                                {/* Floating Role Badge */}
                                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-medium text-tert tracking-wider uppercase">
                                    {cert.role}
                                </div>
                            </div>

                            {/* Meta Info */}
                            <div className="flex items-center justify-between text-xs text-neutral-400 mt-4 mb-2">
                                <span className="flex items-center gap-1.5 text-tert font-medium">
                                    <Building2 size={13} />
                                    {cert.organization}
                                </span>
                                <span className="flex items-center gap-1 text-neutral-400">
                                    <Calendar size={13} />
                                    {cert.year}
                                </span>
                            </div>

                            {/* Title */}
                            <h3
                                onClick={() => setSelectedModalIndex(index)}
                                className="text-base sm:text-lg font-semibold text-quart leading-snug group-hover:text-tert transition-colors duration-300 cursor-pointer"
                            >
                                {cert.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-2.5 text-xs sm:text-sm text-neutral-300 leading-relaxed line-clamp-3">
                                {cert.description}
                            </p>
                        </div>

                        {/* Card Bottom / Action */}
                        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                            <div className="flex gap-1.5 flex-wrap">
                                {cert.tags.slice(0, 2).map((tag, idx) => (
                                    <span
                                        key={idx}
                                        className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-neutral-300 border border-white/10"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <button
                                onClick={() => setSelectedModalIndex(index)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-tert/10 hover:bg-tert text-tert hover:text-prim font-semibold text-xs border border-tert/30 transition-all duration-300 shrink-0"
                            >
                                <Maximize2 size={12} /> Inspect
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Certificate Modal with smooth opening/closing animations */}
            <AnimatePresence>
                {selectedModalIndex !== null && (
                    <CertificateModal
                        certificates={certificatesData}
                        currentIndex={selectedModalIndex}
                        onSelectIndex={setSelectedModalIndex}
                        onClose={() => setSelectedModalIndex(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}
