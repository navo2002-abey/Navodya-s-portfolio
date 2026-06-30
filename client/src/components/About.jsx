import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { objective, profile, competencies, areasOfInterest } from '../data/portfolioData';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-16"
        >
          <p className="text-gold text-sm font-semibold uppercase tracking-wide mb-2">About Me</p>
          <h2 className="section-title">
            Who <span className="gold-gradient-text">I Am</span>
          </h2>
          <p className="section-subtitle leading-relaxed">{objective}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/images/profile-graduation.png"
                alt={`${profile.name} at ESOFT graduation`}
                className="w-full h-auto rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-gold font-semibold">ESOFT Metro Campus, Matara</p>
                <p className="text-gray-300 text-sm">Annual Awarding Ceremony — 2023</p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="glass-card p-6"
            >
              <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                <span>💡</span> Core Competencies
              </h3>
              {Object.entries(competencies).map(([key, items]) => (
                <div key={key} className="mb-4 last:mb-0">
                  <p className="text-gold text-sm font-semibold capitalize mb-2">{key}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="glass-card p-6"
            >
              <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                <span>🎯</span> Areas of Interest
              </h3>
              <div className="flex flex-wrap gap-2">
                {areasOfInterest.map((area, i) => (
                  <motion.span
                    key={area}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="px-3 py-1.5 text-sm bg-gold/10 border border-gold/20 rounded-full text-gold-light hover:bg-gold/20 transition-colors cursor-default"
                  >
                    {area}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: 'Nationality', value: profile.nationality },
                { label: 'Languages', value: profile.languages.join(' | ') },
                { label: 'Location', value: profile.location },
                { label: 'Interests', value: profile.interests.join(' | ') },
              ].map(({ label, value }) => (
                <div key={label} className="glass-card p-4">
                  <p className="text-gold text-xs font-mono uppercase mb-1">{label}</p>
                  <p className="text-sm text-gray-300">{value}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
