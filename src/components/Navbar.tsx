import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-primary/80 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-display font-bold text-lg tracking-tight text-text-primary">
          MP<span className="text-accent">.</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-body text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href="mailto:michael@vectorny.com"
            className="text-sm font-body font-medium px-5 py-2 rounded-md bg-accent text-white hover:bg-accent-hover transition-colors duration-200"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`w-5 h-[2px] bg-text-primary transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
          <span className={`w-5 h-[2px] bg-text-primary transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-[2px] bg-text-primary transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-bg-primary/95 backdrop-blur-xl border-b border-white/[0.06] px-6 py-4"
        >
          {NAV_ITEMS.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-base font-body text-text-secondary hover:text-text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="mailto:michael@vectorny.com"
            className="block mt-2 text-center py-3 rounded-md bg-accent text-white font-medium"
          >
            Let's Talk
          </a>
        </motion.div>
      )}
    </motion.nav>
  )
}
