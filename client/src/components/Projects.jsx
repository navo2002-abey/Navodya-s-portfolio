import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiChevronRight } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

const categories = ['All', 'Full-Stack', 'Enterprise', 'Mobile', 'UI/UX', 'Web', 'Backend', 'UI Design'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const filtered =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-12"
        >
          <p className="text-gold text-sm font-semibold uppercase tracking-wide mb-2">My Work</p>
          <h2 className="section-title">
            Featured <span className="gold-gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Tap any project to read more — filter by type to find what you need
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <p className="text-sm text-gray-400 mb-3">
            Filter by category — showing <span className="text-gold font-semibold">{filtered.length}</span> of {projects.length} projects
          </p>
          <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium transition-colors ${
                filter === cat
                  ? 'bg-gold text-navy shadow-lg shadow-gold/20'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelected(project)}
                className="glass-card overflow-hidden cursor-pointer group hover:border-gold/30 transition-colors"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelected(project)}
                aria-label={`View details for ${project.name}`}
              >
                <div className={`h-2 bg-gradient-to-r ${project.color}`} />
                {project.image && (
                  <div className="relative h-44 overflow-hidden border-b border-white/5">
                    <img
                      src={project.image}
                      alt={`${project.name} preview`}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-card/90 via-transparent to-transparent" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl">{project.icon}</span>
                    <span className="text-xs font-mono text-gray-500 bg-white/5 px-2 py-1 rounded">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold mb-1 group-hover:text-gold transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3">{project.subtitle}</p>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className="text-xs px-2 py-0.5 bg-white/5 rounded text-gray-400">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-xs px-2 py-0.5 text-gold">+{project.tech.length - 4}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      View Details <HiChevronRight />
                    </span>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-gold transition-colors z-10"
                      >
                        <FaGithub /> View on GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              {selected.image && (
                <div className="rounded-xl overflow-hidden mb-6 border border-white/10">
                  <img
                    src={selected.image}
                    alt={`${selected.name} preview`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              <div className="flex items-start gap-4 mb-6">
                <span className="text-5xl">{selected.icon}</span>
                <div>
                  <h3 className="font-display text-2xl font-bold">{selected.name}</h3>
                  <p className="text-gold">{selected.subtitle}</p>
                  <p className="text-gray-500 text-sm mt-1">{selected.year}</p>
                </div>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">{selected.description}</p>

              <h4 className="font-semibold text-gold mb-3">Key Highlights</h4>
              <ul className="space-y-2 mb-6">
                {selected.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-gray-400 text-sm">
                    <span className="text-gold mt-0.5">▸</span> {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-6">
                {selected.tech.map((t) => (
                  <span key={t} className="px-3 py-1 text-xs bg-gold/10 border border-gold/20 rounded-full text-gold">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {selected.github && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 justify-center"
                  >
                    <FaGithub /> View on GitHub
                  </a>
                )}
                <button
                  onClick={() => setSelected(null)}
                  className="btn-outline flex-1 justify-center"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
