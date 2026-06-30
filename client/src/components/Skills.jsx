import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills, techStack } from '../data/portfolioData';

function SkillCard({ skill, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08 }}
      className="glass-card p-6 hover:border-gold/30 transition-colors"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl" aria-hidden="true">{skill.icon}</span>
        <h3 className="font-display font-bold text-lg text-white">{skill.category}</h3>
      </div>

      <ul className="flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <li key={item}>
            <span className="inline-block px-3 py-1.5 text-sm bg-white/5 border border-white/10 rounded-lg text-gray-200">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function TechStackGrid({ inView }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {techStack.map((stack, index) => (
        <motion.div
          key={stack.group}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 + index * 0.06 }}
          className="glass-card p-5 hover:border-gold/25 transition-colors"
        >
          <h4 className="font-display font-bold text-gold text-lg mb-1">{stack.group}</h4>
          <p className="text-gray-400 text-sm mb-4 leading-relaxed">{stack.description}</p>
          <div className="flex flex-wrap gap-2">
            {stack.items.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 text-sm font-medium bg-gold/10 text-gold-light border border-gold/20 rounded-full"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section id="skills" className="section-padding relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <p className="text-gold text-sm font-semibold uppercase tracking-wide mb-2">What I Know</p>
          <h2 className="section-title">
            Skills & <span className="gold-gradient-text">Tech Stack</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Technologies and tools I use in my projects — easy to browse, no scrolling needed
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {skills.map((skill, i) => (
            <SkillCard key={skill.category} skill={skill} index={i} inView={inView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl font-bold mb-2">Technologies I Work With</h3>
            <p className="text-gray-400 text-base max-w-xl mx-auto">
              Grouped by area so you can quickly see what fits your project
            </p>
          </div>
          <TechStackGrid inView={inView} />
        </motion.div>
      </div>
    </section>
  );
}
