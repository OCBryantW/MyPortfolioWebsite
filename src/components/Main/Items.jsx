import React from 'react'
import { FaInstagram, FaLinkedinIn, FaGithub, FaReact } from 'react-icons/fa';
import { SiTailwindcss, SiFigma, SiPython, SiHtml5, SiC, SiStreamlit } from 'react-icons/si';
import '../../App.css'
import { CardHoverEffectDemo } from './HoverEffect';

const Items = () => {
    return(
        <div className=' flex bottom-0 justify-center
            mt-0 flex-col gap-15
            sm:ml-0
            sm:justify-center md:flex-row sm:gap-18 md:gap-25 py-13 xl:py-18 
            xl:flex-row xl:gap-15'
        >
            <div className='flex flex-col justify-center items-center text-center sm:pl-8'>
                <h2 className='text-base uppercase mb-4 w-full text-center text-quart xl:text-prim'>
                    Find me in
                </h2>
                <div className='flex gap-4 text-quart xl:text-prim'>
                    <span className='bannerIcon'>
                        <a href="https://www.instagram.com/lhmbrynt/" target="_blank" rel="noopener noreferrer">
                            <FaInstagram/>
                        </a>
                    </span>
                    <span className='bannerIcon'>
                        <a href="https://www.linkedin.com/in/oei-bryant-90b764294/" target="_blank" rel="noopener noreferrer">
                            <FaLinkedinIn/>
                        </a>
                    </span>
                    <span className='bannerIcon'>
                        <a href="https://github.com/OCBryantW" target="_blank" rel="noopener noreferrer">
                            <FaGithub/>
                        </a>
                    </span>
                </div>
            </div>
            <CardHoverEffectDemo/>
        </div>
    )
}

export default Items