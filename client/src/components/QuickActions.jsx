import { motion } from 'framer-motion';
import { FaWhatsapp, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { HiPhone, HiMail, HiDownload } from 'react-icons/hi';
import { profile } from '../data/portfolioData';

const actions = [
  {
    label: 'WhatsApp',
    shortLabel: 'Chat',
    href: 'https://wa.me/94764449102',
    icon: FaWhatsapp,
    color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  },
  {
    label: 'Call',
    shortLabel: 'Call',
    href: 'tel:+94705044426',
    icon: HiPhone,
    color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  },
  {
    label: 'Email',
    shortLabel: 'Email',
    href: `mailto:${profile.email}`,
    icon: HiMail,
    color: 'bg-gold/20 text-gold border-gold/30',
  },
  {
    label: 'CV',
    shortLabel: 'CV',
    href: profile.cvUrl,
    download: true,
    icon: HiDownload,
    color: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  },
];

export default function QuickActions() {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
    >
      <div className="mx-3 mb-3 glass-card border border-white/10 rounded-2xl shadow-2xl shadow-black/40 px-2 py-2">
        <div className="grid grid-cols-4 gap-1">
          {actions.map(({ label, shortLabel, href, icon: Icon, color, download }) => (
            <a
              key={label}
              href={href}
              download={download ? 'Navodya_Abeywickrama_CV.pdf' : undefined}
              aria-label={label}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl border transition-transform active:scale-95 ${color}`}
            >
              <Icon className="text-xl" />
              <span className="text-[11px] font-semibold">{shortLabel}</span>
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-gold hover:border-gold/40 transition-colors"
      >
        <FaLinkedinIn />
      </a>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-gold hover:border-gold/40 transition-colors"
      >
        <FaGithub />
      </a>
      <a
        href="https://wa.me/94764449102"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
