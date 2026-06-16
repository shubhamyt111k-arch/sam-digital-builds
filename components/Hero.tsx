'use client'

import { motion } from 'framer-motion'

/* ── Animation config ─────────────────────────────────────────────────────── */
const EASE = [0.25, 1, 0.5, 1] as const

const textContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
}

const textItem = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

const mockupVariant = {
  hidden: { opacity: 0, x: 36, scale: 0.97 },
  show:   { opacity: 1, x: 0,  scale: 1,
    transition: { duration: 0.75, ease: EASE, delay: 0.35 },
  },
}

/* ── Appointment row ──────────────────────────────────────────────────────── */
function AppointmentRow({
  time,
  name,
  type,
  status,
}: {
  time: string
  name: string
  type: string
  status: 'confirmed' | 'pending'
}) {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5 bg-surface-2 rounded-default">
      <span className="text-xs text-text-tertiary font-mono w-10 shrink-0 tabular-nums">
        {time}
      </span>
      <div className="flex-1 min-w-0 flex items-baseline gap-2">
        <span className="text-sm font-medium text-text-primary truncate">{name}</span>
        <span className="text-xs text-text-secondary truncate hidden sm:block">
          · {type}
        </span>
      </div>
      <div
        className={[
          'w-2 h-2 rounded-full shrink-0',
          status === 'confirmed' ? 'bg-success' : 'bg-warning',
        ].join(' ')}
      />
    </div>
  )
}

/* ── Product mockup card ──────────────────────────────────────────────────── */
function MockupCard() {
  return (
    <div className="relative select-none">
      {/* Diffuse glow sitting behind the card */}
      <div
        className="absolute -inset-6 rounded-loose opacity-30 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, hsl(210 100% 60%) 0%, transparent 70%)' }}
      />

      {/* Floating card */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative bg-surface-1 border border-stroke rounded-comfortable overflow-hidden shadow-2xl"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-1.5 px-4 py-3 bg-surface-2 border-b border-stroke">
          <div className="w-3 h-3 rounded-full bg-stroke-bright" />
          <div className="w-3 h-3 rounded-full bg-stroke-bright" />
          <div className="w-3 h-3 rounded-full bg-stroke-bright" />
          <span className="ml-3 text-[11px] text-text-tertiary font-mono tracking-wide">
            client-portal.app
          </span>
        </div>

        {/* Dashboard content */}
        <div className="p-5 space-y-4">
          {/* Panel header */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-text-primary font-display">
              Today's Schedule
            </span>
            <span className="text-xs text-text-tertiary tabular-nums">Mon 16 Jun</span>
          </div>

          {/* Appointments */}
          <div className="space-y-2">
            <AppointmentRow time="09:00" name="Sarah M."  type="Initial Consultation" status="confirmed" />
            <AppointmentRow time="10:30" name="Mark D."   type="Follow-up"            status="confirmed" />
            <AppointmentRow time="11:00" name="Emma T."   type="New Patient"          status="pending"   />
          </div>

          {/* Divider */}
          <div className="border-t border-stroke" />

          {/* AI status strip */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pulse opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pulse" />
              </span>
              <span className="text-xs text-pulse font-mono tracking-wide">
                AI · 3 reminders sent today
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-stroke-bright shrink-0" />
              <span className="text-xs text-text-secondary">
                2 new intake forms submitted
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-void min-h-screen flex items-center">

      {/* ── Ambient background blobs ─────────────────────────────────────── */}
      <div
        className="absolute -top-52 -right-24 w-[640px] h-[640px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(210 100% 60% / 0.13) 0%, transparent 68%)',
          animation: 'ambient-drift 12s ease-in-out infinite',
        }}
      />
      <div
        className="absolute -bottom-32 -left-32 w-[440px] h-[440px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(210 100% 60% / 0.07) 0%, transparent 68%)',
          animation: 'ambient-drift-alt 16s ease-in-out infinite',
        }}
      />

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 lg:px-20 pt-32 pb-24 lg:pb-32 grid grid-cols-12 gap-6 items-center">

        {/* Left – text block (7 cols on lg) */}
        <motion.div
          className="col-span-12 lg:col-span-7"
          variants={textContainer}
          initial="hidden"
          animate="show"
        >
          {/* Micro-label */}
          <motion.span
            variants={textItem}
            className="inline-block text-pulse text-[11px] font-semibold tracking-[0.1em] uppercase font-mono mb-6"
          >
            Gyms · Clinics · Dentists · Local Businesses
          </motion.span>

          {/* Display headline */}
          <motion.h1
            variants={textItem}
            className="font-display font-bold text-text-primary leading-[1.05] tracking-[-0.03em] text-[clamp(2.4rem,5.5vw,4.5rem)] mb-6"
          >
            We build the software<br className="hidden sm:block" />
            <span className="text-text-secondary">
              your business actually needs.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={textItem}
            className="text-text-secondary text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.65] max-w-[560px] mb-10"
          >
            Custom web applications and smart automation for gyms, clinics,
            dentists, and local service businesses — designed around how you
            work, not a vendor&rsquo;s template.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={textItem}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <a
              href="#contact"
              className="bg-pulse hover:bg-pulse-dark text-void text-sm font-semibold px-6 py-3.5 rounded-default transition-colors duration-150 whitespace-nowrap"
            >
              Book a Free Discovery Call
            </a>
            <a
              href="#process"
              className="border border-stroke hover:border-stroke-bright hover:bg-surface-2 text-text-primary text-sm font-medium px-6 py-3.5 rounded-default transition-all duration-150 whitespace-nowrap"
            >
              See How We Work
            </a>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={textItem}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6"
          >
            {['Free 45-min call', 'No pitch deck', 'Live in 4 weeks'].map((item) => (
              <span key={item} className="flex items-center gap-1.5 text-xs text-text-tertiary">
                <span className="w-1 h-1 rounded-full bg-pulse/60 shrink-0" />
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right – product mockup (5 cols on lg) */}
        <motion.div
          className="col-span-12 lg:col-span-5 mt-16 lg:mt-0"
          variants={mockupVariant}
          initial="hidden"
          animate="show"
        >
          <MockupCard />
        </motion.div>

      </div>
    </section>
  )
}
