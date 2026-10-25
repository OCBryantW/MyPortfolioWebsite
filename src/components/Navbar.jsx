import React, { useState, useEffect, useRef } from 'react';
import { Link } from "react-scroll";
import { NavbarLink } from '../components/NavbarLink';
import { logoImg } from '../assets/index';
import { HiMenuAlt3 } from 'react-icons/hi';
import LiquidGlass from 'liquid-glass-react';

const Navbar = () => {
    const [open, setOpen] = useState(false); // Default: navbar closed
    const [isDarkSection, setIsDarkSection] = useState(false); // Track whether current active section is dark or light
    const [useLiquidGlass, setUseLiquidGlass] = useState(false);
    const [activeSectionId, setActiveSectionId] = useState('home');
    const navbarRef = useRef(null);

    // Browser detection
    useEffect(() => {
        const ua = navigator.userAgent;
        const isFirefox = ua.indexOf("Firefox") > -1;
        const isSafari = ua.indexOf("Safari") > -1 && ua.indexOf("Chrome") === -1;
        setUseLiquidGlass(isFirefox || isSafari);
    }, []);

    // Close navbar when screen size changes
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) { // sm screen
                setOpen(false);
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

    // Close navbar when user clicks outside or scrolls
    useEffect(() => {
        const handleInteraction = (event) => {
            if (window.innerWidth < 768 && open) { // Only in sm screen
                if (navbarRef.current && !navbarRef.current.contains(event.target)) {
                    setOpen(false);
                }
            }
        };

        document.addEventListener("click", handleInteraction);
        document.addEventListener("scroll", handleInteraction);
        document.addEventListener("touchstart", handleInteraction);

        return () => {
            document.removeEventListener("click", handleInteraction);
            document.removeEventListener("scroll", handleInteraction);
            document.removeEventListener("touchstart", handleInteraction);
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
        if (open) setOpen(false);
    };

    const navContent = (
        <div className={`flex place-content-between place-items-center transition-all duration-300 ${useLiquidGlass ? 'h-12 w-[77.72vw] px-6' : 'w-full'}`}>
            <div className='flex items-center gap-x-3 -ml-5 md:-ml-0 top-0'>
                <img src={logoImg} alt="logo" className='h-17 w-17 rounded-full border-3 collapse md:visible' />
                <h3 className={`bg-gradient-to-tr ${useLiquidGlass ? '-ml-3 md:-ml-0' : '-ml-20 md:-ml-0'} text-shadow-md from-tert to-quart py-4 bg-clip-text text-center text-4xl font-normal tracking-tight text-transparent md:text-5xl`}>
                    OCBW
                    <span className={`text-3xl text-shadow-md transition-colors duration-300 ${isDarkSection ? 'text-quart' : 'text-prim'}`}>
                        .dev
                    </span>
                </h3>
            </div>

            {/* Mobile / Tablet Menu Container */}
            <div
                className={`fixed z-50 top-4.5 right-3 rounded-xl transition-all duration-300 text-quart p-2 visible lg:collapse ${open ? 'h-70 sm:h-73 w-45 md:h-77 shadow-2xl bg-black/60 backdrop-blur-md border border-white/10' : 'h-15'}`}
            >
                {/* Menu Button */}
                <div className={`p-2 flex justify-end sticky transition-colors duration-300 ${isDarkSection ? 'text-quart' : 'text-prim'}`}>
                    <HiMenuAlt3
                        size={29}
                        className='cursor-pointer top-0'
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                    />
                </div>

                {/* Mobile Menu Items */}
                <ul className={`text-[17px] flex flex-col ml-5 gap-8 sm:gap-4 items-start transition-all duration-300 ${open ? "opacity-100" : "opacity-0 hidden"} xl:flex xl:opacity-100 lg:collapse md:flex-col md:gap-5`}>
                    {
                        NavbarLink.map((item) => {
                            const isActive = isLinkActive(item);
                            return (
                                <li
                                    key={item._id}
                                    className="cursor-pointer sm:visible sm:mt-4 sm:flex sm:flex-col sm:relative lg:collapse transform duration-300"
                                    onClick={() => handleLinkClick(item)}
                                >
                                    <Link
                                        to={item.url}
                                        smooth={true}
                                        offset={-10}
                                        duration={500}
                                        className={`relative inline-block cursor-pointer transition-colors duration-300 font-medium ${
                                            isActive ? 'active' : 'text-quart hover:text-tert'
                                        }`}
                                    >
                                        {item.title}
                                    </Link>
                                </li>
                            );
                        })
                    }
                </ul>
            </div>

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
        </div>
    );

    return (
        <nav
            ref={navbarRef}
            className={`sticky z-50 flex place-content-between place-items-center transition-all duration-300 
                ${useLiquidGlass
                    ? "w-[84.99%] h-24 translate-x-11/19 justify-center top-12"
                    : `w-[84.99%] h-24 translate-x-2/20 backdrop-blur-xl ${
                        isDarkSection 
                            ? 'bg-white/10 border border-white/10 shadow-2xl' 
                            : 'bg-white/40 border border-black/10 shadow-xl'
                    } rounded-full pl-14 pr-10 top-5`
                }`}
        >
            {useLiquidGlass ? (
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
            ) : (
                <>
                    {navContent}
                </>
            )}
        </nav>
    );
}

export default Navbar;
