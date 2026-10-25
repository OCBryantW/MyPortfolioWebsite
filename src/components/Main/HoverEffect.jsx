import React, { useState, useEffect } from "react";
import { AnimatePresence, motion as Motion } from "motion/react";
import { cn } from "../ui/utils";
import { FaInstagram, FaLinkedinIn, FaGithub, FaReact, FaCss3, FaUnity } from 'react-icons/fa';
import { SiTailwindcss, SiFigma, SiPython, SiHtml5, SiC, SiStreamlit, SiArduino } from 'react-icons/si';

export const projects = [
    { title: <SiHtml5/>},
    { title: <FaCss3/>},
    { title: <SiTailwindcss/>},
    { title: <SiPython/>},
    { title: <SiStreamlit/>},
    { title: <FaReact/>},
    { title: <SiFigma/>},
    { title: <FaUnity/>},
    { title: <SiArduino/>},
    { title: <SiC/>},
];

export function CardHoverEffectDemo() {
    return (
        <div className="max-w-5xl px-8">
            <h1 className="text-[16px] md:text-[15px] text-center mb-5 text-quart xl:text-black">WORKING KNOWLEDGE</h1>
            <HoverEffect items={projects} />
        </div>
    );
}

export const Card = ({ className, children }) => {
    return (
        <div
            className={`rounded-md h-14 w-14 sm:w-16 sm:h-16 overflow-hidden bg-[#00adb540] border-transparent dark:border-white/[0.2] group-hover:border-sec relative z-50 ${className}`}
        >
            <div className="z-50">
            <div className="p-4">{children}</div>
            </div>
        </div>
    );
};
export const CardTitle = ({ className, children, isActive }) => {
    return (
        <h4 className={cn(
            "flex -mt-0.5 sm:mt-0.5 items-center justify-center text-quart xl:text-prim font-bold group-hover:text-quart delay-150 duration-200", 
            isActive && "text-tert", // ✅ Change color on selection
            className
        )}>
            {children && React.cloneElement(children, { size: 30 })} {/* ✅ Adjust icon size */}
        </h4>
    );
};

export const HoverEffect = ({ items, className }) => {
    const [currentSkill, setCurrentSkill] = useState(items[0]);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [shouldAnimate, setShouldAnimate] = useState(true);

    useEffect(() => {
        const handleResize = () => {
            setShouldAnimate(window.innerWidth > 768); // Adjust the threshold as needed
        };

        handleResize(); // Check on initial load
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        if(!shouldAnimate) {
            return;
        }

        let start = null;
        const duration = 700;

        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [currentSkill, shouldAnimate]);

    let targetRows = 2;
    if (projects.length >= 8 ) {
        targetRows = Math.floor(projects.length / 8) + 1;
    }

    const cols = Math.ceil(projects.length / targetRows) || 1;

    return (
        <>
            <div className={`grid gap-4 ${className}`} style={{gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`}}>
                {items.map((item, idx) => (
                    <a
                        key={idx}
                        onClick={() => {
                            setCurrentSkill(item);
                        }}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className={cn(
                            "relative group block h-full w-full", 
                            currentSkill.title === item.title && "font-bold"
                        )}
                    >
                        <AnimatePresence>
                            {hoveredIndex === idx && shouldAnimate && (
                                <Motion.span
                                    className="absolute inset-0 h-full w-[18%] sm:w-full bg-transparent outline-4 outline-prim/80 outline-offset-2 dark:bg-tert/[0.8] block rounded-md -z-50"
                                    layoutId="hoverBackground"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1, transition: { duration: 0.15 } }}
                                    exit={{ opacity: 0, transition: { duration: 0.15, delay: 0.2 } }}
                                />
                            )}
                        </AnimatePresence>
                        <Card>
                            <CardTitle isActive={currentSkill.title === item.title}>
                                {item.title}
                            </CardTitle>
                        </Card>
                    </a>
                ))}
            </div>
        </>
    );
};
