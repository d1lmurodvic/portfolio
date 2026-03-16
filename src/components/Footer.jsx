import { motion } from 'framer-motion'
import { RiCodeSSlashLine, RiHeartFill, RiArrowUpLine, RiGithubLine, RiLinkedinLine, RiMailLine } from 'react-icons/ri'

const footerLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: RiGithubLine, href: 'https://github.com', label: 'GitHub' },
  { icon: RiLinkedinLine, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: RiMailLine, href: 'mailto:xojimurodovsardor77@gmail.com', label: 'Email' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const scrollTo = (href) => {
    const id = href.slice(1)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-slate-50 dark:bg-dark-800 border-t border-slate-200/80 dark:border-blue-500/10 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.4)]">
                <RiCodeSSlashLine className="text-white text-sm" />
              </div>
              <span className="font-display font-bold text-xl text-slate-900 dark:text-white">
                Sardor<span className="text-blue-500">.</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-500 leading-relaxed max-w-xs">
              MERN Stack Developer from Tashkent building modern web experiences with passion and precision.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  title={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 dark:text-slate-600 hover:text-blue-500 dark:hover:text-blue-400 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-blue-500/40 transition-all duration-200"
                >
                  <Icon className="text-sm" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-mono font-semibold text-blue-500 tracking-widest uppercase mb-4">Navigation</p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-slate-500 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-mono font-semibold text-blue-500 tracking-widest uppercase mb-4">Contact</p>
            <div className="space-y-2 text-sm text-slate-500 dark:text-slate-500">
              <p>+998 (77) 090-22-26</p>
              <p>xojimurodovsardor77@gmail.com</p>
              <p>Yunusobod, Tashkent, UZ</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-green-500/10 border border-green-500/20 text-xs text-green-600 dark:text-green-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Open to work
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-slate-200/60 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 dark:text-slate-600 flex items-center gap-1.5">
            Built with <RiHeartFill className="text-red-400 text-xs" /> by Xojimurodov Sardor &copy; {new Date().getFullYear()}
          </p>
          <p className="font-mono text-xs text-slate-400 dark:text-slate-600">MERN Stack Developer · Tashkent</p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-blue-500/40 hover:text-blue-500 text-slate-400 dark:text-slate-600 transition-all duration-200"
          >
            <RiArrowUpLine className="text-sm" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
