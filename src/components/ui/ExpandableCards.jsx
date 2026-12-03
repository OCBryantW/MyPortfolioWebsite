"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as Motion } from "motion/react";

export function ExpandableCardDemo({ activeCard, setActiveCard }) {
  const ref = useRef(null);
  const scrollRef = useRef(null);
  const isOpen = Boolean(activeCard && typeof activeCard === "object");

  const handleClose = useCallback(() => {
    setActiveCard(null);
  }, [setActiveCard]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    const body = document.body;
    const scrollY = window.scrollY || window.pageYOffset;
    const prevStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      overflow: body.style.overflow,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.overflow = "hidden";

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      body.style.position = prevStyles.position;
      body.style.top = prevStyles.top;
      body.style.left = prevStyles.left;
      body.style.right = prevStyles.right;
      body.style.overflow = prevStyles.overflow;
      window.scrollTo(0, scrollY);
    };
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (!isOpen) return;
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const handleWheel = (event) => {
      const isScrollable =
        scrollContainer.scrollHeight > scrollContainer.clientHeight;
      if (isScrollable) {
        event.preventDefault();
        event.stopPropagation();
        scrollContainer.scrollTop += event.deltaY;
      }
    };

    scrollContainer.addEventListener("wheel", handleWheel, { passive: false });
    return () => scrollContainer.removeEventListener("wheel", handleWheel);
  }, [isOpen, activeCard]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <Motion.div
          key="expandable-card-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={handleClose}
          className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          {/* EXPANDABLE CARD */}
          <Motion.div
            key={`expandable-card-${activeCard.title}`}
            ref={ref}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{
              duration: 0.25,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-[92vw] max-w-[420px] sm:max-w-[500px] md:max-w-[600px] max-h-[85dvh] md:max-h-[90dvh] flex flex-col bg-gradient-to-br from-prim via-[#2a323d] to-sec rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.65)] border border-quart/15"
          >
            {/* Subtle ambient accent glow */}
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-tert/15 blur-3xl" />

            {/* Close Button */}
            <Motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              aria-label="Close card"
              className="absolute top-3 right-3 z-20 flex items-center justify-center bg-prim/80 hover:bg-tert text-quart border border-quart/20 rounded-full h-8 w-8 shadow-md backdrop-blur-sm cursor-pointer transition-all hover:scale-105"
              onClick={handleClose}
            >
              <CloseIcon />
            </Motion.button>

            {/* Image Section */}
            <div className="relative shrink-0">
              <img
                width={600}
                height={320}
                src={activeCard.src}
                alt={activeCard.title}
                className="w-full h-44 sm:h-60 md:h-72 lg:h-80 object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-prim via-prim/40 to-transparent" />
            </div>

            {/* Content Section - Scrollable */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              className="relative z-10 flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y scrollbar-thin no-scrollbar scrollbar-track-transparent"
            >
              <div className="p-5 sm:p-6">
                <div className="w-full">
                  {activeCard.category && (
                    <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-tert/15 text-tert border border-tert/30">
                      {activeCard.category}
                    </span>
                  )}
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-quart leading-snug">
                    {activeCard.title}
                  </h3>
                  <div className="text-sm sm:text-[15px] md:text-base text-quart/85 mt-3 leading-relaxed break-words [&_a]:text-tert [&_a]:hover:text-quart [&_a]:transition-colors">
                    {activeCard.description}
                  </div>
                </div>

                {activeCard.content && (
                  <div className="mt-4 pt-4 border-t border-quart/15 text-sm sm:text-[15px] md:text-base text-quart/85 leading-relaxed">
                    {typeof activeCard.content === "function"
                      ? activeCard.content()
                      : activeCard.content}
                  </div>
                )}
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export const CloseIcon = () => {
  return (
    <Motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.05 } }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-current"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </Motion.svg>
  );
};