import React from 'react'
import { LampDemo } from './Lamp'
import { CarouselDemo } from './Carousel'

const Projects = () => {
    return (
        <section
            id='projects'
            data-nav-theme="dark"
            className="w-full pt-10 pb-28 flex flex-col items-center bg-linear-90 from-tert to-prim relative overflow-hidden"
        >
            {/* Symmetrically Centered Lamp Spotlight & Header */}
            <LampDemo />

            {/* Carousel Showcase */}
            <div className="w-full max-w-7xl px-4 sm:px-6 relative z-30 -mt-2">
                <CarouselDemo />
            </div>
        </section>
    );
};

export default Projects;
