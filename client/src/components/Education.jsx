import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { education, certifications } from '../data/portfolioData';

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="section-padding relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16"
        >
          <p className="text-gold text-sm font-semibold uppercase tracking-wide mb-2">Background</p>
          <h2 className="section-title">
            Education & <span className="gold-gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle">My academic journey and professional courses completed</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h3 className="font-display text-2xl font-bold mb-8 flex items-center gap-2">
              <span>🎓</span> Education
            </h3>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-gold/30 to-transparent" />

              {education.map((edu, i) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.15 }}
                  className="relative pl-16 pb-10 last:pb-0"
                >
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="absolute left-3 top-1 w-6 h-6 rounded-full bg-gold flex items-center justify-center text-sm shadow-lg shadow-gold/30"
                  >
                    {edu.icon}
                  </motion.div>

                  <div className="glass-card p-5 hover:border-gold/30 transition-colors">
                    <p className="text-gold font-mono text-xs mb-1">{edu.period}</p>
                    <h4 className="font-display font-bold text-lg mb-1">{edu.degree}</h4>
                    <p className="text-gray-400 text-sm mb-2">{edu.institution}</p>
                    <span className="inline-block px-3 py-1 text-xs bg-gold/10 text-gold rounded-full border border-gold/20">
                      {edu.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold mb-8 flex items-center gap-2">
              <span>🏆</span> Certifications
            </h3>
            <div className="grid gap-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ x: 8 }}
                  className="glass-card p-5 group hover:border-gold/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-semibold group-hover:text-gold transition-colors">{cert.title}</h4>
                      <p className="text-gray-400 text-sm">{cert.issuer}</p>
                      {cert.certId && (
                        <p className="text-gray-600 text-xs font-mono mt-1">ID: {cert.certId}</p>
                      )}
                    </div>
                    <span className="text-gold font-mono text-sm whitespace-nowrap">{cert.year}</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-2">{cert.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
