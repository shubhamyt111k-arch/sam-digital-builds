'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Work',     href: '#work'     },
  { label: 'Services', href: '#services' },
  { label: 'About',    href: '#about'    },
]

export function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      {/* ── Fixed bar ─────────────────────────────────────────────────────── */}
      <header
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-200',
          scrolled
            ? 'bg-void/80 backdrop-blur-md border-b border-stroke'
            : 'bg-transparent',
        ].join(' ')}
      >
        <nav className="max-w-[1200px] mx-auto px-5 lg:px-20 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="font-display font-bold text-text-primary text-[17px] tracking-tight shrink-0"
          >
            Sam Digital Builds
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150 tracking-[0.01em]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="bg-pulse hover:bg-pulse-dark text-void text-sm font-semibold px-5 py-2.5 rounded-default transition-colors duration-150"
            >
              Book a Call
            </a>

            {/* Hamburger — mobile only */}
            <button
              className="md:hidden p-2 flex flex-col justify-center gap-[5px]"
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              <span
                className={[
                  'block w-5 h-px bg-text-primary origin-center transition-transform duration-200',
                  menuOpen ? 'rotate-45 translate-y-[3px]' : '',
                ].join(' ')}
              />
              <span
                className={[
                  'block w-5 h-px bg-text-primary transition-opacity duration-200',
                  menuOpen ? 'opacity-0' : '',
                ].join(' ')}
              />
              <span
                className={[
                  'block w-5 h-px bg-text-primary origin-center transition-transform duration-200',
                  menuOpen ? '-rotate-45 -translate-y-[3px]' : '',
                ].join(' ')}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile full-screen overlay ─────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-void flex flex-col items-center justify-center md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <nav className="flex flex-col items-center gap-10">
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                >
                  <Link
                    href={href}
                    className="font-display font-bold text-4xl text-text-primary"
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              <motion.a
                href="#contact"
                className="mt-2 bg-pulse text-void font-semibold text-lg px-8 py-4 rounded-default"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24, duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                onClick={() => setMenuOpen(false)}
              >
                Book a Call
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
