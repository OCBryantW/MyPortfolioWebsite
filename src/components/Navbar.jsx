import React, { useState, useEffect, useRef } from 'react';
import { Link } from "react-scroll";
import { NavbarLink } from '../components/NavbarLink';
import { logoImg } from '../assets/index';
import { HiMenuAlt3 } from 'react-icons/hi';
import LiquidGlass from 'liquid-glass-react';
import { ArrowDownFromLine } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';

const mobileContainerVariants = {
    closed: {
        width: "4.75rem",
        height: "4.625rem",
        borderRadius: "2.375rem",
        transition: {
            duration: 0.36,
            ease: [0.4, 0, 0.2, 1],
            delay: 0.08,
        },
    },
    open: {
        width: "15rem",
        height: "19.5rem",
        borderRadius: "1.75rem",
        transition: {
            duration: 0.38,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const mobileMenuListVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.05,
        },
    },
    exit: {
        opacity: 0,
        transition: {
            duration: 0.12,
        },
    },
};

const mobileMenuItemVariants = {
    hidden: { opacity: 0, y: -8 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.28,
            ease: "easeOut",
        },
    },
    exit: {
        opacity: 0,
        y: -4,
        transition: {
            duration: 0.1,
        },
    },
};

const Navbar = () => {
    const [open, setOpen] = useState(false); // Default: navbar closed
    const [isExpanded, setIsExpanded] = useState(false); // True once mobile circle reaches full expand
    const [rotationSteps, setRotationSteps] = useState(0); // Even = 35deg, Odd = 215deg (always clockwise +180deg)
    const [isDarkSection, setIsDarkSection] = useState(false); // Track whether current active section is dark or light
    const [useLiquidGlass, setUseLiquidGlass] = useState(false);
    const [activeSectionId, setActiveSectionId] = useState('home');
    const navbarRef = useRef(null);
    const mobileMenuRef = useRef(null);

    const closeMobileMenu = () => {
        setOpen(false);
        setIsExpanded(false);
    };

    const toggleMobileMenu = () => {
        if (open) {
            closeMobileMenu();
        } else {
            setOpen(true);
        }
    };

    // Browser detection
    useEffect(() => {
        const ua = navigator.userAgent;
        const isFirefox = ua.indexOf("Firefox") > -1;
        const isSafari = ua.indexOf("Safari") > -1 && ua.indexOf("Chrome") === -1;
        setUseLiquidGlass(isFirefox || isSafari);
    }, []);

    // Close mobile navbar when screen size switches to desktop (2xl)
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1536) {
                closeMobileMenu();
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Detect active section under navbar dynamically without hardcoded scrollY
    useEffect(() => {
        const updateNavTheme = () => {
            const navRect = navbarRef.current?.getBoundingClientRect();
            // Determine vertical checkpoint based on navbar center position in viewport
            const navCheckY = navRect ? (navRect.top + navRect.height / 2) : 60;

            const sections = document.querySelectorAll('section');
            let activeTheme = 'light'; 
            let currentSectionId = '';

            // If at the very top of the page, default to 'home'
            if (window.scrollY < 80) {
                currentSectionId = 'home';
                const homeSec = document.getElementById('home');
                const homeTheme = homeSec?.getAttribute('data-nav-theme');
                activeTheme = homeTheme || 'light';
            } else {
                for (const section of sections) {
                    const rect = section.getBoundingClientRect();
                    // Check if this section spans across the navbar's vertical checkpoint
                    if (rect.top <= navCheckY && rect.bottom > navCheckY) {
                        currentSectionId = section.id;

                        const themeAttr = section.getAttribute('data-nav-theme');
                        if (themeAttr) {
                            activeTheme = themeAttr;
                        } else {
                            // Fallback mapping by section ID
                            const darkSections = ['certification', 'about', 'projects'];
                            activeTheme = darkSections.includes(section.id) ? 'dark' : 'light';
                        }
                        break;
                    }
                }

                // Check if user reached near the bottom of the document
                const isAtBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 60);
                if (isAtBottom && sections.length > 0) {
                    const lastSection = sections[sections.length - 1];
                    if (lastSection && lastSection.id) {
                        currentSectionId = lastSection.id;
                        const themeAttr = lastSection.getAttribute('data-nav-theme');
                        if (themeAttr) {
                            activeTheme = themeAttr;
                        }
                    }
                }
            }

            if (currentSectionId) {
                setActiveSectionId(currentSectionId);
            }

            setIsDarkSection(activeTheme === 'dark');
        };

        // Initial check and after DOM settles
        updateNavTheme();
        const timer = setTimeout(updateNavTheme, 150);

        window.addEventListener("scroll", updateNavTheme, { passive: true });
        window.addEventListener("resize", updateNavTheme);

        return () => {
            clearTimeout(timer);
            window.removeEventListener("scroll", updateNavTheme);
            window.removeEventListener("resize", updateNavTheme);
        };
    }, []);

    // Close mobile navbar when user clicks outside or scrolls
    useEffect(() => {
        if (!open) return;

        const handleClickOutside = (event) => {
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
                closeMobileMenu();
            }
        };

        const handleScroll = () => {
            closeMobileMenu();
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("touchstart", handleClickOutside);
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("touchstart", handleClickOutside);
            window.removeEventListener("scroll", handleScroll);
        };
    }, [open]);

    // Check if a link should be considered active based on section mapping
    const isLinkActive = (item) => {
        if (Array.isArray(item.section)) {
            return item.section.includes(activeSectionId);
        }
        return item.section === activeSectionId || item.url === activeSectionId;
    };

    const handleLinkClick = (item) => {
        const targetSection = Array.isArray(item.section) ? item.section[0] : (item.section || item.url);
        setActiveSectionId(targetSection);
        if (open) closeMobileMenu();
    };

    const navContent = (
        <div className={`flex place-content-between place-items-center transition-all duration-300 ${useLiquidGlass ? 'h-12 w-[37.72vw] px-6' : 'w-[100px]'}`}>
            <div className='flex items-center gap-x-5 -ml-2 md:-ml-10 top-0'>
                <img src={logoImg} alt="logo" className='h-15 w-15 rounded-full border-3 visible bg-white' />
                <h3 className={`bg-gradient-to-tr ${useLiquidGlass ? '-ml-3 md:-ml-10' : '-ml-29 md:ml-0'} text-shadow-md from-tert to-quart py-4 bg-clip-text text-center hidden md:block text-4xl font-normal tracking-tight text-transparent md:text-5xl`}>
                    OCBW
                    <span className={`text-3xl text-shadow-md transition-colors duration-300 ${isDarkSection ? 'text-quart' : 'text-prim'}`}>
                        .dev
                    </span>
                </h3>
            </div>
        </div>
    );
    

    const mobileMenuContent = (
        <Motion.ul
            key="mobile-menu-list"
            variants={mobileMenuListVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="text-[17px] flex flex-col items-start gap-4 px-7 pt-10 pb-6 w-full absolute"
        >
            {NavbarLink.map((item) => {
                const isActive = isLinkActive(item);
                return (
                    <Motion.li
                        key={item._id}
                        variants={mobileMenuItemVariants}
                        className="relative w-full text-shadow-lg cursor-pointer font-medium py-1.5"
                        onClick={() => handleLinkClick(item)}
                    >
                        <Link
                            to={item.url}
                            smooth={true}
                            offset={-10}
                            duration={500}
                            className={`relative inline-block cursor-pointer transition-colors duration-300 hover:text-tert ${
                                isActive
                                    ? 'active'
                                    : (isDarkSection ? 'text-quart' : 'text-prim')
                            }`}
                        >
                            {item.title}
                        </Link>
                    </Motion.li>
                );
            })}
        </Motion.ul>
    );

    const desktopMenuContent = (
        <>
            {/* Desktop Menu */}
            <ul className="text-[17px] flex lg:gap-15 collapse lg:visible">
                {
                    NavbarLink.map((item) => {
                        const isActive = isLinkActive(item);
                        return (
                            <li
                                className="relative collapse text-shadow-lg lg:visible transform duration-300 cursor-pointer font-medium"
                                key={item._id}
                                onClick={() => handleLinkClick(item)}
                            >
                                <Link
                                    to={item.url}
                                    smooth={true}
                                    offset={-10}
                                    duration={500}
                                    className={`relative inline-block cursor-pointer transition-colors duration-300 hover:text-tert ${
                                        isActive 
                                            ? 'active' 
                                            : (isDarkSection ? 'text-quart' : 'text-prim')
                                    }`}
                                >
                                    {item.title}
                                </Link>
                            </li>
                        );
                    })
                }
            </ul>
        </>
    );

    return (
        <div className='flex flex-row justify-between top-5 px-10 sticky z-100'>
            <nav
                ref={navbarRef}
                className={`flex place-content-between place-items-center transition-all duration-300 
                    ${useLiquidGlass
                        ? "w-[24.99%] h-24 translate-x-11/19 justify-center top-12"
                        : `w-[4.85rem] md:w-[19.5rem] h-19 translate-x-2/20 backdrop-blur-xl ${
                            isDarkSection 
                                ? 'bg-white/10 border border-white/10 shadow-2xl' 
                                : 'bg-white/40 border border-black/10 shadow-xl'
                        } rounded-full pl-4 pr-1 md:pl-14 md:pr-38 top-5`
                    }`}
            >
                {useLiquidGlass ? (
                    <div className='flex flex-row'>
                        <LiquidGlass
                            displacementScale={130}
                            blurAmount={1.5}
                            saturation={120}
                            aberrationIntensity={2}
                            elasticity={0.10}
                            cornerRadius={100}
                            mode='standard'
                            className='mt-10 justify-center object-center text content-center rounded-full'
                        >
                            {navContent}
                        </LiquidGlass>
                        <LiquidGlass
                            displacementScale={130}
                            blurAmount={1.5}
                            saturation={120}
                            aberrationIntensity={2}
                            elasticity={0.10}
                            cornerRadius={100}
                            mode='standard'
                            className='mt-10 justify-center object-center text content-center rounded-full'
                        >
                            {desktopMenuContent}
                        </LiquidGlass>
                    </div>

                ) : (
                    <>
                        {navContent}
                    </>
                )}
            </nav>

            {/* NAVBAR FOR DESKTOP */}
            <div className='hidden 2xl:block'> 
                <nav
                    className={` place-content-between place-items-center transition-all duration-300 flex
                        ${useLiquidGlass
                            ? "w-[24.99%] h-24 translate-x-11/19 justify-center top-12"
                            : `w-[11.5rem] md:w-[49.5rem] h-19 -translate-x-1/10 backdrop-blur-xl ${
                                isDarkSection 
                                    ? 'bg-white/10 border border-white/10 shadow-2xl' 
                                    : 'bg-white/40 border border-black/10 shadow-xl'
                            } rounded-full pl-14 pr-14 top-5`
                        }`}
                >
                    {useLiquidGlass ? (
                        <div className='flex flex-row'>
                            <LiquidGlass
                                displacementScale={130}
                                blurAmount={1.5}
                                saturation={120}
                                aberrationIntensity={2}
                                elasticity={0.10}
                                cornerRadius={100}
                                mode='standard'
                                className='mt-10 justify-center object-center text content-center rounded-full'
                            >
                                {desktopMenuContent}
                            </LiquidGlass>
                        </div>

                    ) : (
                        <>
                            {desktopMenuContent}
                        </>
                    )}
                </nav>
            </div>

            {/* NAVBAR FOR MOBILE */}
            <div
                ref={mobileMenuRef}
                className="relative w-[4.7rem] md:w-[4.8rem] h-18.5 -translate-x-1/10 block 2xl:hidden"
            >
                <Motion.div
                    variants={mobileContainerVariants}
                    initial={false}
                    animate={open ? "open" : "closed"}
                    onAnimationComplete={(definition) => {
                        if (definition === "open") {
                            setIsExpanded(true);
                            setRotationSteps((prev) => (prev % 2 === 0 ? prev + 1 : prev));
                        } else if (definition === "closed") {
                            setRotationSteps((prev) => (prev % 2 === 1 ? prev + 1 : prev));
                        }
                    }}
                    className={`absolute top-0 right-0 origin-top-right overflow-hidden flex flex-col backdrop-blur-xl transition-colors duration-300 ${
                        isDarkSection
                            ? open
                                ? 'bg-prim/70 border border-white/15 shadow-2xl'
                                : 'bg-white/10 border border-white/10 shadow-2xl'
                            : open
                                ? 'bg-white/75 border border-black/10 shadow-2xl'
                                : 'bg-white/40 border border-black/10 shadow-xl'
                    }`}
                >
                    <button
                        type="button"
                        onClick={toggleMobileMenu}
                        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={open}
                        className="w-[4.7rem] md:w-[4.8rem] h-18.5 ml-auto flex items-center justify-center cursor-pointer shrink-0 focus:outline-none"
                    >
                        <Motion.span
                            initial={{ rotate: 35 }}
                            animate={{ rotate: 35 + rotationSteps * 180 }}
                            transition={{
                                duration: 0.4,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`inline-flex items-center justify-center transition-colors duration-300 ${
                                isDarkSection ? 'text-quart' : 'text-prim'
                            }`}
                        >
                            <ArrowDownFromLine size={25} />
                        </Motion.span>
                    </button>

                    <AnimatePresence mode="wait">
                        {isExpanded && mobileMenuContent}
                    </AnimatePresence>
                </Motion.div>
            </div>
        </div>
    );
}

export default Navbar;
