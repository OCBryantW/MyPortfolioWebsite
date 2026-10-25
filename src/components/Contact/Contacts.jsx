import React from 'react';
import { FaInstagram, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { Mail, ArrowUpRight } from 'lucide-react';

const Contacts = () => {
  const contactLinks = [
    {
      name: "LinkedIn",
      username: "Oei Bryant",
      icon: <FaLinkedinIn size={22} />,
      url: "https://www.linkedin.com/in/oei-bryant-90b764294/",
    },
    {
      name: "GitHub",
      username: "OCBryantW",
      icon: <FaGithub size={22} />,
      url: "https://github.com/OCBryantW",
    },
    {
      name: "Instagram",
      username: "@lhmbrynt",
      icon: <FaInstagram size={22} />,
      url: "https://www.instagram.com/lhmbrynt/",
    },
  ];

  return (
    <section
      id="get_in_touch"
      data-nav-theme="light"
      className="w-full py-16 px-4 flex flex-col items-center justify-center bg-gradient-to-b from-[#181d24] via-[#12161c] to-[#0d1015] text-white relative overflow-hidden"
    >
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[200px] bg-tert/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex flex-col items-center text-center max-w-xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-tert/15 text-tert border border-tert/30 uppercase tracking-widest mb-3 backdrop-blur-md shadow-sm">
          <Mail size={13} />
          Get In Touch
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          Let&apos;s Connect & Collaborate
        </h2>
        <p className="text-neutral-400 text-sm mt-2.5 leading-relaxed px-4">
          Feel free to reach out for project opportunities, internships, or just to say hello!
        </p>

        {/* Decorative Divider Line */}
        <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-tert to-transparent mt-4" />
      </div>

      {/* Social Connection Cards (Clean & Compact) */}
      <div className="flex flex-wrap items-center justify-center gap-4 max-w-4xl w-full z-10">
        {contactLinks.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-6 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-tert/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_-5px_rgba(0,173,181,0.3)] flex items-center justify-between gap-6 min-w-[240px]"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-tert/15 border border-tert/30 flex items-center justify-center text-tert group-hover:scale-110 group-hover:bg-tert group-hover:text-prim transition-all duration-300">
                {item.icon}
              </div>
              <div className="text-left">
                <h4 className="text-sm font-semibold text-white group-hover:text-tert transition-colors">
                  {item.name}
                </h4>
                <p className="text-xs text-neutral-400">
                  {item.username}
                </p>
              </div>
            </div>
            <ArrowUpRight size={16} className="text-neutral-400 group-hover:text-tert group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
        ))}
      </div>

      {/* Footer Quote & Signature */}
      <div className="mt-12 flex flex-col items-center text-center">
        <div className='flex flex-col gap-2'>
          <p className="text-xs sm:text-[15px] italic text-neutral-300 drop-shadow-sm">
            “Every pixel tells a story.”
          </p>
          <p className="text-xs sm:text-[13px] text-neutral-300 drop-shadow-sm">
            Thank you for visiting!
          </p>
        </div>
        <div className="text-[11px] text-neutral-500 mt-2 font-mono">
          &copy; 2025 OCBW.dev • Designed & Built by Oei Christopher Bryant W.
        </div>
      </div>
    </section>
  );
};

export default Contacts;
