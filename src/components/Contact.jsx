import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  RiMailLine, RiPhoneLine, RiMapPinLine, RiSendPlaneLine,
  RiGithubLine, RiLinkedinLine, RiArrowRightLine, RiCheckLine
} from 'react-icons/ri'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { fadeUp, fadeLeft, fadeRight } from '../animations/variants'

const contactInfo = [
  { icon: RiPhoneLine, label: 'Phone', value: '+998 (77) 090-22-26', href: 'tel:+998770902226', color: '#3b82f6' },
  { icon: RiMailLine, label: 'Email', value: 'xojimurodovsardor77@gmail.com', href: 'mailto:xojimurodovsardor77@gmail.com', color: '#8b5cf6' },
  { icon: RiMapPinLine, label: 'Location', value: 'Yunusobod, Tashkent, Uzbekistan', href: null, color: '#06b6d4' },
]

const socials = [
  { icon: RiGithubLine, label: 'GitHub', href: 'https://github.com', color: '#24292e' },
  { icon: RiLinkedinLine, label: 'LinkedIn', href: 'https://linkedin.com', color: '#0077b5' },
]

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    // Simulate sending
    await new Promise(r => setTimeout(r, 1500))
    setStatus('success')
    setTimeout(() => {
      setStatus('idle')
      setForm({ name: '', email: '', message: '' })
    }, 3000)
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-white dark:bg-dark-900" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      {/* Orbs */}
      <div className="absolute top-10 left-10 w-96 h-96 orb orb-blue opacity-15 dark:opacity-20" />
      <div className="absolute bottom-10 right-10 w-64 h-64 orb orb-purple opacity-10 dark:opacity-15" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="font-mono text-blue-500 text-sm tracking-widest uppercase font-medium">06. Contact</span>
          <h2 className="section-heading text-slate-900 dark:text-white mt-2">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-500 max-w-md mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left info */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact cards */}
            {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
              <motion.div
                key={label}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5 group cursor-pointer"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{ background: `${color}15` }}
                >
                  <Icon className="text-lg" style={{ color }} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 dark:text-slate-600 mb-0.5">{label}</div>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm font-medium text-slate-800 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors truncate block"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-300">{value}</span>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Socials */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5">
              <p className="text-xs font-mono text-blue-500 font-medium tracking-widest uppercase mb-4">Find me on</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-dark-700 hover:border-blue-500/40 transition-all duration-200"
                  >
                    <Icon className="text-lg text-slate-700 dark:text-slate-300" />
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <div>
                  <div className="font-semibold text-sm text-slate-900 dark:text-white">Open to opportunities</div>
                  <div className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">Freelance & full-time roles</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-blue-500/10 shadow-lg shadow-slate-100/50 dark:shadow-none"
            >
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-500 mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-500 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-500 mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project or just say hello..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-sm resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status !== 'idle'}
                whileHover={status === 'idle' ? { scale: 1.01, boxShadow: '0 0 30px rgba(59,130,246,0.4)' } : {}}
                whileTap={status === 'idle' ? { scale: 0.99 } : {}}
                className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-semibold text-white transition-all duration-300 ${
                  status === 'success'
                    ? 'bg-green-500'
                    : status === 'loading'
                    ? 'bg-blue-400 cursor-wait'
                    : 'bg-blue-500 hover:bg-blue-600'
                }`}
              >
                {status === 'loading' ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending...
                  </>
                ) : status === 'success' ? (
                  <>
                    <RiCheckLine className="text-xl" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <RiSendPlaneLine className="text-lg" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
