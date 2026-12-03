"use client";
import { TbArrowNarrowRight } from "react-icons/tb";
import { useState, useRef, useId, useEffect } from "react";
import { AnimatePresence, motion as Motion } from "motion/react";
import { ExpandableCardDemo } from "../ui/ExpandableCards";

export function CarouselDemo() {
  const slideData = [
    {
      title: "LookSky",
      category: "AI & Computer Vision",
      description: (
        <>
        This project is an implementation of an AI-based application.<br />
        The website provides clothing recommendations based on a sky image uploaded by the user. The AI model classifies the image into one of four weather conditions: Cloudy, Sunny, Rainy, or Foggy.<br />
        This project was developed using Python with the Streamlit framework.<br />
        <br />
        Please note that the web styling may not be fully responsive due to limitations in the current version of Streamlit.<br />
        To view the project in action, you can watch the demo video by clicking the "Explore" button below to download it.<br />
        </>
      ),
      button: "Explore Project",
      miniButton: "Explore",
      src: "/Look.png",
      link: "/Video Demo Website LookSky.mkv",
      status: "finish"
    },
    {
      title: "Pitchy Arduino & App",
      category: "IoT & Mobile Application",
      description: (
        <>
        This Arduino project is built using an ESP32 module, incorporating DHT11, soil moisture, and water level sensors.<br />
        The application is designed to provide real-time remote monitoring of your plants—anytime and anywhere.<br />
        <br />
        By leveraging Arduino technology and its sensor suite, along with Firebase for cloud data storage and Flutter for the mobile application interface, this project aims to offer users a convenient and accessible plant monitoring solution.<br />
        <br />
        Pitchy helps you track essential environmental factors such as ambient temperature, soil moisture, and water level to support better plant care.<br />
        <br />
        You can click the "Explore" button to visit the GitHub repository and learn more about the project.<br />
        </>
      ),
      button: "Explore Project",
      miniButton: "Explore",
      src: "/Circuit AOL ME Smt4.png",
      link: "https://github.com/OCBryantW/Pitchy-Arduino-Apps/",
      status: "finish"
    },
    {
      title: "Ooga Booga",
      category: "Unity 2D Game Development",
      description: (
        <>
          This game project was a collaborative effort developed together with my team. {" "}
          Here are the team members who contributed to the project: {" "}
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>
              <a href="https://github.com/Gleenryan" className="text-blue-500 underline" target="_blank" rel="noopener noreferrer">
                Gleen Ryan (Github)
              </a>
            </li>
            <li>
              <a href="https://github.com/mammami44" className="text-blue-500 underline" target="_blank" rel="noopener noreferrer">
                Mammami44 (GitHub)
              </a>
            </li>
            <li>
              <a href="https://github.com/korneliusztx" className="text-blue-500 underline" target="_blank" rel="noopener noreferrer">
                Kornelius Aldo (Github)
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/fredericasharon/" className="text-blue-500 underline" target="_blank" rel="noopener noreferrer">
                Frederica Sharon (IG)
              </a>
            </li>
            <li>
              <a href="https://github.com/OCBryantW" className="text-blue-500 underline" target="_blank" rel="noopener noreferrer">
                Oei Christopher Bryant Widyanata (GitHub)
              </a>
            </li>
          </ul>
          <br />
          The game was developed using Unity 2D as the main development platform.<br />
          For more information and to explore the source code, feel free to visit the GitHub repository by clicking the "Explore" button below.
        </>
      ),
      button: "Explore Project",
      miniButton: "Explore",
      src: "/OogaBooga.png",
      link: "https://github.com/OCBryantW/Ooga-Booga-Game-Projects",
      status: "finish"
    },
    {
      title: "Coming Soon",
      category: "Upcoming Innovation",
      description: "More exciting full-stack web and artificial intelligence projects currently under development. Stay tuned for new releases!",
      button: "Coming Soon",
      miniButton: "Soon",
      src: "/SampleImage.jpg",
      link: "https://example.com",
      status: "coming_soon"
    },
  ];

  const [activeCard, setActiveCard] = useState(null);

  return (
    <div className="relative w-full min-h-[70vmin] py-4">
      <Carousel slides={slideData} setActiveCard={setActiveCard} />
      <ExpandableCardDemo activeCard={activeCard} setActiveCard={setActiveCard} />
    </div>
  );
}

const Slide = ({
  slide,
  index,
  current,
  handleSlideClick,
  setActiveCard 
}) => {
  const { src, title, button, category } = slide;
  const slideRef = useRef(null);

  const xRef = useRef(0);
  const yRef = useRef(0);
  const frameRef = useRef();

  useEffect(() => {
    const animate = () => {
      if (!slideRef.current) return;

      const x = xRef.current;
      const y = yRef.current;

      slideRef.current.style.setProperty("--x", `${x}px`);
      slideRef.current.style.setProperty("--y", `${y}px`);

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const handleMouseMove = (event) => {
    const el = slideRef.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    xRef.current = event.clientX - (r.left + Math.floor(r.width / 2));
    yRef.current = event.clientY - (r.top + Math.floor(r.height / 2));
  };

  const handleMouseLeave = () => {
    xRef.current = 0;
    yRef.current = 0;
  };

  const imageLoaded = (event) => {
    event.currentTarget.style.opacity = "1";
  };

  return (
    <div className="[perspective:1200px] [transform-style:preserve-3d]">
      <li
        ref={slideRef}
        className="flex flex-1 flex-col items-center justify-end relative text-center text-white opacity-100 transition-all duration-300 ease-in-out w-[70vmin] h-[70vmin] mx-[4vmin] z-10 cursor-pointer select-none"
        onClick={() => handleSlideClick(index)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform:
            current !== index
              ? "scale(0.96) rotateX(10deg)"
              : "scale(1) rotateX(0deg)",
          transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          transformOrigin: "bottom",
        }}
      >
        {/* Outer 3D Card Container responding smoothly to mouse movement */}
        <div
          className="absolute top-0 left-0 w-full h-full bg-[#181b26] rounded-3xl overflow-hidden border border-white/20 shadow-[0_25px_50px_rgba(0,0,0,0.75)] transition-all duration-150 ease-out group"
          style={{
            transform:
              current === index
                ? "translate3d(calc(var(--x) / 25), calc(var(--y) / 25), 0) rotateX(calc(var(--y) / -30 * 1deg)) rotateY(calc(var(--x) / 30 * 1deg))"
                : "none",
          }}
        >
          {/* Parallax Image */}
          <img
            className="absolute inset-0 w-[120%] h-[120%] object-cover transition-all duration-700 ease-in-out group-hover:scale-105"
            style={{
              opacity: current === index ? 1 : 0.45,
              transform: current === index ? "translate3d(calc(var(--x) / -35), calc(var(--y) / -35), 0)" : "none",
            }}
            alt={title}
            src={src}
            onLoad={imageLoaded}
            loading="eager"
            decoding="sync"
          />

          {/* Deep Dark Vignette Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20" />

          {/* Mouse Light Flare Reflection */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `radial-gradient(500px circle at calc(50% + var(--x)) calc(50% + var(--y)), rgba(255,255,255,0.14), transparent 45%)`,
            }}
          />

          {/* Category Tag */}
          <div className="absolute top-4 left-4 z-20">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-black/60 backdrop-blur-md border border-white/20 text-tert uppercase tracking-wider shadow-sm">
              {category || "Featured Project"}
            </span>
          </div>
        </div>

        {/* Card Overlay Content & Action Button */}
        <article
          className={`relative z-20 p-6 sm:p-8 flex flex-col items-center gap-3.5 transition-all duration-700 ease-in-out ${
            current === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            {title}
          </h2>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveCard(slide);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-tert hover:bg-white text-prim font-bold rounded-xl shadow-[0_0_20px_rgba(0,173,181,0.5)] hover:shadow-[0_0_25px_rgba(255,255,255,0.7)] transition-all duration-300 text-xs sm:text-sm cursor-pointer hover:scale-105 active:scale-95"
          >
            <span>{button}</span>
            <TbArrowNarrowRight size={17} />
          </button>
        </article>
      </li>
    </div>
  );
};

const CarouselControl = ({
  type,
  title,
  handleClick
}) => {
  return (
    <button
      className={`w-14 h-12 flex items-center mx-2.5 justify-center bg-white/10 hover:bg-tert/20 border border-white/20 hover:border-tert rounded-full focus:outline-none hover:-translate-y-0.5 active:translate-y-0.5 transition-all duration-200 backdrop-blur-md shadow-lg ${
        type === "previous" ? "rotate-180" : ""
      }`}
      title={title}
      onClick={handleClick}
    >
      <TbArrowNarrowRight className="text-white hover:text-tert size-6 transition-colors" />
    </button>
  );
};

export function Carousel({
  slides,
  setActiveCard
}) {
  const [current, setCurrent] = useState(0);

  const handlePreviousClick = () => {
    const previous = current - 1;
    setCurrent(previous < 0 ? slides.length - 1 : previous);
  };

  const handleNextClick = () => {
    const next = current + 1;
    setCurrent(next === slides.length ? 0 : next);
  };

  const handleSlideClick = (index) => {
    if (current !== index) {
      setCurrent(index);
    }
  };

  const id = useId();

  return (
    <div
      className="relative w-[70vmin] h-[70vmin] mx-auto mb-20"
      aria-labelledby={`carousel-heading-${id}`}
    >
      <ul
        className="absolute flex mx-[-4vmin] transition-transform duration-1000 ease-in-out"
        style={{
          transform: `translateX(-${current * (100 / slides.length)}%)`,
        }}
      >
        {slides.map((slide, index) => (
          <Slide
            key={index}
            slide={slide}
            index={index}
            current={current}
            handleSlideClick={handleSlideClick} 
            setActiveCard={setActiveCard}
          />
        ))}
      </ul>
      <div className="absolute flex justify-center w-full top-[calc(100%+1.5rem)] z-20">
        <CarouselControl
          type="previous"
          title="Go to previous slide"
          handleClick={handlePreviousClick}
        />
        <CarouselControl
          type="next"
          title="Go to next slide"
          handleClick={handleNextClick}
        />
      </div>
    </div>
  );
}
