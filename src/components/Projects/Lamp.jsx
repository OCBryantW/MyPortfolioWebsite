"use client";
import React, { useState, useEffect } from "react";
import { motion as Motion } from "motion/react";
import { cn } from "@/lib/utils";

const AnimatedLine = ({ isTabletOrLarger }) => {
    const [lineWidth, setLineWidth] = useState("18rem");

    useEffect(() => {
        const updateWidth = () => {
            if (window.innerWidth >= 1024) {
                setLineWidth("32rem");
            } else if (window.innerWidth >= 640) {
                setLineWidth("26rem");
            } else {
                setLineWidth("18rem");
            }
        };

        updateWidth();
        window.addEventListener("resize", updateWidth);
        return () => window.removeEventListener("resize", updateWidth);
    }, []);

    return (
        <Motion.div
            initial={isTabletOrLarger ? { width: "12rem" } : false}
            whileInView={{ width: lineWidth }}
            transition={
                isTabletOrLarger
                    ? {
                        delay: 0.2,
                        duration: 0.8,
                        ease: "easeInOut",
                    }
                    : { duration: 0 }
            }
            className="absolute inset-auto z-50 h-[3px] -translate-y-[7.2rem] sm:-translate-y-[6.8rem] md:-translate-y-[8.2rem] bg-white shadow-[0_0_20px_#ffffff,0_0_35px_#00adb5]"
        />
    );
};

export function LampDemo() {
    const [isTabletOrLarger, setIsTabletOrLarger] = useState(false);

    useEffect(() => {
        const checkWidth = () => {
            setIsTabletOrLarger(window.innerWidth >= 640);
        };

        checkWidth();
        window.addEventListener("resize", checkWidth);
        return () => window.removeEventListener("resize", checkWidth);
    }, []);

    return (
        <LampContainer isTabletOrLarger={isTabletOrLarger}>
            <Motion.div
                initial={isTabletOrLarger ? { opacity: 0.5, y: 30 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                transition={
                    isTabletOrLarger
                        ? {
                            delay: 0.2,
                            duration: 0.8,
                            ease: "easeInOut",
                        }
                        : { duration: 0 }
                }
                className="flex flex-col items-center text-center"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold uppercase tracking-widest mb-3 backdrop-blur-md shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    Featured Portfolio Works
                </div>
                <h2 className="bg-gradient-to-br from-white via-quart to-tert py-2 bg-clip-text text-center text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-transparent drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
                    My Projects
                </h2>
                <p className="mt-2 text-sm sm:text-base text-neutral-300 max-w-xl text-center leading-relaxed px-4">
                    Explore my featured web applications, IoT solutions, and interactive software projects.
                </p>
            </Motion.div>
        </LampContainer>
    );
}

export const LampContainer = ({
    children,
    className,
    isTabletOrLarger
}) => {
    const baseTransition = isTabletOrLarger
        ? {
            delay: 0.2,
            duration: 0.8,
            ease: "easeInOut",
        }
        : { duration: 0 };

    const baseInitial = isTabletOrLarger ? { opacity: 0.5, width: "15rem" } : false;

    return (
        <div
            className={cn(
                "relative flex min-h-[380px] md:min-h-[440px] flex-col items-center justify-center w-full z-0 overflow-hidden",
                className
            )}
        >
            <div className="relative flex w-full flex-1 items-center justify-center isolate z-0">
                {/* Right Light Beam (Anchored to exact center 50%) */}
                <Motion.div
                    initial={baseInitial}
                    whileInView={{ opacity: 1, width: "30rem" }}
                    transition={baseTransition}
                    style={{
                        backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
                    }}
                    className="absolute inset-auto right-1/2 h-56 overflow-visible w-[22rem] sm:w-[30rem] bg-gradient-conic from-white/90 via-tert/40 to-transparent text-white [--conic-position:from_70deg_at_center_top]"
                >
                    <div className="absolute w-[100%] left-0 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
                    <div className="absolute w-40 h-[100%] left-0 bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
                </Motion.div>

                {/* Left Light Beam (Anchored to exact center 50%) */}
                <Motion.div
                    initial={baseInitial}
                    whileInView={{ opacity: 1, width: "30rem" }}
                    transition={baseTransition}
                    style={{
                        backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
                    }}
                    className="absolute inset-auto left-1/2 h-56 overflow-visible w-[22rem] sm:w-[30rem] bg-gradient-conic from-transparent via-tert/40 to-white/90 text-white [--conic-position:from_290deg_at_center_top]"
                >
                    <div className="absolute w-40 h-[100%] right-0 bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
                    <div className="absolute w-[100%] right-0 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
                </Motion.div>

                {/* Backdrop Blur & Ambient Halo */}
                <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md" />
                <div className="absolute inset-auto z-40 h-36 w-[28rem] -translate-y-16 rounded-full bg-tert/25 opacity-60 blur-3xl" />
                
                {/* Luminous WHITE Spotlight Bulb Core */}
                <Motion.div
                    initial={isTabletOrLarger ? { width: "8rem" } : false}
                    whileInView={{ width: "18rem" }}
                    transition={baseTransition}
                    className="absolute inset-auto z-40 h-32 w-64 -translate-y-[7rem] rounded-full bg-white opacity-85 blur-2xl"
                />
                <div className="absolute inset-auto z-50 h-14 w-40 -translate-y-[6.8rem] rounded-full bg-white blur-lg" />

                {/* Animated Horizontal White Lamp Line */}
                <AnimatedLine isTabletOrLarger={isTabletOrLarger} />

                {/* Top Cone Mask (Bottom meets the lamp line with 0px gap) */}
                <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[17rem] bg-linear-90 from-tert to-prim pointer-events-none" />
            </div>

            {/* Content Area Naturally Centered Under White Spotlight */}
            <div className="relative z-50 flex flex-col items-center px-4 -translate-y-12 sm:-translate-y-16">
                {children}
            </div>
        </div>
    );
};
