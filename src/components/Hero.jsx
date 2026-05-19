import { ArrowDown, Download, Mail, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { profileImage } from '../generated/profileImage';
import { subtitles } from '../data/portfolio';
import Typewriter from './Typewriter';

const stats = [
  ['AI/ML', 'Focus Area'],
  ['3+', 'Featured Projects'],
  ['Hackathon', 'Builder Mindset'],
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.06fr_.94fr]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            <Sparkles size={16} />
            AI Engineer + Full Stack Developer + Hackathon Builder
          </div>

          <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
            Shruti Mahesh{' '}
            <span className="gradient-text block">Kondabathula</span>
          </h1>

          <div className="mt-6 min-h-[3.5rem] text-xl font-semibold text-white/90 sm:text-3xl">
            <span className="text-cyan-200">I build as a </span>
            <Typewriter words={subtitles} />
          </div>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
            Student developer exploring generative AI, chatbot systems, full stack products, and
            practical technology for smart cities, safety, and social impact.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="primary-button">
              View Projects
              <ArrowDown size={18} />
            </a>
            <a href="/Shruti-Mahesh-Kondabathula-Resume.pdf" download className="secondary-button">
              Download Resume
              <Download size={18} />
            </a>
            <a href="#contact" className="secondary-button">
              Contact Me
              <Mail size={18} />
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map(([value, label]) => (
              <div key={label} className="glass-panel rounded-2xl p-4">
                <p className="gradient-text text-2xl font-black">{value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[31rem]"
        >
          <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-cyan-400/20 via-violet-500/25 to-transparent blur-3xl" />
          <div className="profile-frame group relative overflow-hidden rounded-[2rem]">
            <div className="absolute inset-x-0 top-0 z-10 h-1/2 bg-gradient-to-b from-cyan-300/15 to-transparent" />
            {profileImage ? (
              <img
                src={profileImage}
                alt="Shruti Mahesh Kondabathula"
                className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                loading="eager"
              />
            ) : (
              <div className="grid h-full min-h-[34rem] place-items-center bg-gradient-to-br from-cyan-400/20 to-violet-500/30">
                <span className="gradient-text text-7xl font-black">SMK</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,.12)_42%,transparent_62%)] opacity-0 transition duration-500 group-hover:opacity-100" />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-black/50 p-4 backdrop-blur-xl">
              <p className="text-sm font-semibold text-white">Building human-centered AI products</p>
              <p className="mt-1 text-xs text-white/60">React, AI tools, Firebase, and rapid prototypes</p>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="floating-chip left-0 top-8"
          >
            GenAI
          </motion.div>
          <motion.div
            animate={{ y: [0, 16, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="floating-chip bottom-20 right-0"
          >
            React
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
