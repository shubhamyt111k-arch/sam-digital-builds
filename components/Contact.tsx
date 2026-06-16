'use client'

import { motion } from 'framer-motion'

const EASE = [0.25, 1, 0.5, 1] as const

/* ── Platform icons ───────────────────────────────────────────────────────── */
function IconWhatsApp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.944 9.944 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm4.4 14.1c-.24.63-1.35 1.18-1.86 1.22-.48.04-.93.21-3.14-.66-2.66-1.06-4.36-3.76-4.49-3.93-.13-.17-1.07-1.42-1.07-2.71 0-1.29.68-1.93.92-2.19.23-.26.5-.33.67-.33l.48.01c.15 0 .36-.06.56.43.21.5.72 1.75.78 1.88.06.13.1.28.02.45-.08.17-.12.28-.24.43l-.36.42c-.12.12-.24.25-.1.49.14.24.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.41.67 1.65.79.24.12.4.18.46.28.06.1.06.56-.17 1.1z" />
    </svg>
  )
}

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 011.25 1.25A1.25 1.25 0 0117.25 8 1.25 1.25 0 0116 6.75a1.25 1.25 0 011.25-1.25M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5m0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z" />
    </svg>
  )
}

function IconEmail({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  )
}

/* ── Contact data ─────────────────────────────────────────────────────────── */
const CONTACTS = [
  {
    platform: 'WhatsApp',
    detail:   '+91 99971 87970',
    href:     'https://wa.me/919997187970',
    Icon:     IconWhatsApp,
    primary:  true,
  },
  {
    platform: 'Instagram',
    detail:   '@sam.digital.builds',
    href:     'https://www.instagram.com/sam.digital.builds/',
    Icon:     IconInstagram,
    primary:  false,
  },
  {
    platform: 'Email',
    detail:   'shubhamyt111k@gmail.com',
    href:     'mailto:shubhamyt111k@gmail.com',
    Icon:     IconEmail,
    primary:  false,
  },
] as const

/* ── Contact ──────────────────────────────────────────────────────────────── */
export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-void py-32">

      {/* ── Ambient gradient — amplified bookend to the hero ─────────────── */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(210 100% 60% / 0.15) 0%, transparent 65%)',
          animation: 'ambient-drift 14s ease-in-out infinite',
        }}
      />
      <div
        className="absolute -bottom-48 -right-24 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(210 100% 60% / 0.08) 0%, transparent 68%)',
          animation: 'ambient-drift-alt 18s ease-in-out infinite',
        }}
      />

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 lg:px-20">

        {/* Section header — centered */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span className="inline-block text-pulse text-[11px] font-semibold tracking-[0.1em] uppercase font-mono mb-4">
            Get In Touch
          </span>
          <h2 className="font-display font-bold text-text-primary text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-[-0.02em] mb-5">
            Let&rsquo;s find out if<br className="hidden sm:block" /> we&rsquo;re the right fit.
          </h2>
          <p className="text-text-secondary text-sm leading-[1.65] max-w-md mx-auto">
            Free 45-minute discovery call. No pitch deck. No proposal until we
            understand your business. If we&rsquo;re not the right fit, we&rsquo;ll tell you
            on the call.
          </p>
        </motion.div>

        {/* ── Contact cards ────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {CONTACTS.map(({ platform, detail, href, Icon, primary }, i) => (
            <motion.a
              key={platform}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
              className={[
                'group flex flex-col items-center gap-3 px-6 py-7 rounded-comfortable border transition-all duration-200 hover:-translate-y-0.5',
                primary
                  ? 'bg-pulse border-transparent hover:bg-pulse-dark text-void'
                  : 'bg-surface-1 border-stroke hover:border-stroke-bright text-text-primary',
              ].join(' ')}
            >
              <Icon className={['w-5 h-5 shrink-0', primary ? 'text-void' : 'text-pulse'].join(' ')} />
              <div className="text-center">
                <p className={[
                  'text-[11px] font-semibold tracking-[0.1em] uppercase font-mono mb-1',
                  primary ? 'text-void/70' : 'text-text-tertiary',
                ].join(' ')}>
                  {platform}
                </p>
                <p className={[
                  'text-sm font-medium break-all',
                  primary ? 'text-void' : 'text-text-primary',
                ].join(' ')}>
                  {detail}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footnote */}
        <motion.p
          className="text-center text-xs text-text-tertiary mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.3 }}
        >
          We take on 2–3 new projects per month. If we&rsquo;re at capacity, we&rsquo;ll let you know on the first call.
        </motion.p>

      </div>
    </section>
  )
}
