import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiArrowDown, HiMail, HiDownload } from 'react-icons/hi';
import { profile } from '../data/portfolioData';
import { SocialLinks } from './QuickActions';

function TypeWriter({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setText(current.slice(0, text.length + 1));
          if (text === current) setTimeout(() => setDeleting(true), 2500);
        } else {
          setText(current.slice(0, text.length - 1));
          if (text === '') {
            setDeleting(false);
            setIndex((i) => (i + 1) % words.length);
          }
        }
      },
      deleting ? 35 : 70
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words]);

  return (
    <span className="gold-gradient-text font-display font-bold">
      {text}
      <span className="inline-block w-[2px] h-[0.9em] bg-gold ml-1 align-middle animate-pulse" />
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center section-padding pt-28 pb-24 md:pb-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold text-sm font-medium mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open for IT Internship
          </p>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-3">
            Hi, I'm{' '}
            <span className="gold-gradient-text block sm:inline mt-1 sm:mt-0">
              {profile.name}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-1">{profile.title}</p>

          <p className="text-base md:text-lg text-gray-300 mb-6">
            Aspiring <TypeWriter words={profile.roles} />
          </p>

          <p className="text-gray-400 text-base md:text-lg max-w-xl mb-8 leading-relaxed">
            {profile.tagline}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-6">
            <a href="#projects" className="btn-primary justify-center">
              View My Projects
            </a>
            <a href="#contact" className="btn-outline justify-center">
              <HiMail /> Contact Me
            </a>
            <a
              href={profile.cvUrl}
              download="Navodya_Abeywickrama_CV.pdf"
              className="btn-outline justify-center"
            >
              <HiDownload /> Download CV
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">Connect:</span>
            <SocialLinks />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-72 sm:w-80">
            <div className="relative rounded-3xl overflow-hidden border-2 border-gold/25 shadow-2xl shadow-black/30">
              <img
                src="/images/profile-professional.png"
                alt={`Portrait of ${profile.name}`}
                className="w-full aspect-[4/5] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-3 -left-3 glass-card px-4 py-3 flex items-center gap-3 max-w-[200px]">
              <span className="text-2xl" aria-hidden="true">🎓</span>
              <div>
                <p className="text-xs text-gray-400">Studying at</p>
                <p className="text-sm font-semibold text-white">SLIIT — 3rd Year</p>
              </div>
            </div>

            <div className="absolute -top-3 -right-3 glass-card px-4 py-2.5">
              <p className="text-xs text-gray-400">Based in</p>
              <p className="text-sm font-semibold text-gold">Malabe, Colombo</p>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 hover:text-gold transition-colors hidden md:block animate-bounce"
      >
        <HiArrowDown className="text-2xl" />
      </a>
    </section>
  );
}
