import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaLinkedinIn, FaWhatsapp, FaGithub } from 'react-icons/fa';
import { profile } from '../data/portfolioData';
import { submitContactForm, isWeb3FormsConfigured } from '../utils/submitContact';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const formReady = isWeb3FormsConfigured();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const result = await submitContactForm(form);
      setStatus({ type: 'success', message: result.message });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || `Could not send. Please email ${profile.email} directly.`,
      });
    } finally {
      setLoading(false);
    }
  };

  const contactItems = [
    { icon: HiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    {
      icon: FaWhatsapp,
      label: 'WhatsApp',
      value: profile.phoneWhatsApp,
      href: 'https://wa.me/94764449102',
    },
    {
      icon: HiPhone,
      label: 'Call',
      value: profile.phoneCall,
      href: 'tel:+94705044426',
    },
    { icon: HiLocationMarker, label: 'Location', value: profile.location },
    { icon: FaLinkedinIn, label: 'LinkedIn', value: 'View Profile', href: profile.linkedin },
    { icon: FaGithub, label: 'GitHub', value: 'navo2002-abey', href: profile.github },
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-t from-gold/[0.03] to-transparent" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-10"
        >
          <p className="text-gold text-sm font-semibold uppercase tracking-wide mb-2">Get In Touch</p>
          <h2 className="section-title">
            Contact <span className="gold-gradient-text">Me</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Have a question or opportunity? Send a message or reach me directly below
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4"
          >
            {contactItems.map(({ icon: Icon, label, value, href }, i) => (
              <motion.div
                key={`${label}-${value}`}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.25 + i * 0.05 }}
                className="glass-card p-4 flex items-center gap-3.5 hover:border-gold/30 transition-colors group"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold/20 transition-colors">
                  <Icon className="text-lg" />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-white hover:text-gold transition-colors text-base font-semibold leading-snug break-words block"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-white text-base font-semibold leading-snug break-words">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="glass-card p-5 sm:p-6 h-fit max-w-xl lg:max-w-none lg:ml-auto w-full"
          >
            <p className="text-sm text-gray-400 mb-4">Fill in the form — I'll reply as soon as I can.</p>

            {!formReady && (
              <div className="mb-4 p-3 rounded-lg bg-gold/10 border border-gold/30 text-gold text-xs leading-relaxed">
                Web3Forms key required: Dashboard → <strong>My First Form</strong> →{' '}
                <strong>Form Setup</strong> → copy Access Key → add to Vercel as{' '}
                <code className="text-gold-light">VITE_WEB3FORMS_ACCESS_KEY</code> → Redeploy
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs text-gray-400 mb-1.5">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-3 py-2.5 text-sm bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs text-gray-400 mb-1.5">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-3 py-2.5 text-sm bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors"
                />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="contact-message" className="block text-xs text-gray-400 mb-1.5">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={3}
                placeholder="Hi Navodya, I'd like to discuss..."
                className="w-full px-3 py-2.5 text-sm bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors resize-none min-h-[80px] max-h-[120px]"
              />
            </div>

            {status.message && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-3 text-xs ${
                  status.type === 'success'
                    ? 'text-emerald-400'
                    : status.type === 'info'
                      ? 'text-gold'
                      : 'text-red-400'
                }`}
              >
                {status.message}
              </motion.p>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="btn-primary w-full justify-center text-sm !py-2.5 !min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
