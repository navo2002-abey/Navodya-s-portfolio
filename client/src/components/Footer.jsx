import { motion } from 'framer-motion';
import { profile } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-gray-500 text-sm"
        >
          © {year} {profile.name}. Built with React & Tailwind CSS.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex items-center gap-6"
        >
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gold text-sm transition-colors">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gold text-sm transition-colors">
            GitHub
          </a>
          <a href={profile.cvUrl} download="Navodya_Abeywickrama_CV.pdf" className="text-gray-500 hover:text-gold text-sm transition-colors">
            Download CV
          </a>
          <a href={`mailto:${profile.email}`} className="text-gray-500 hover:text-gold text-sm transition-colors">
            Email
          </a>
          <a href="#home" className="text-gray-500 hover:text-gold text-sm transition-colors">
            Back to Top ↑
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
