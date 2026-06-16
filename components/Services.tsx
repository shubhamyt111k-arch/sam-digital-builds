'use client'

import { motion } from 'framer-motion'

const EASE = [0.25, 1, 0.5, 1] as const

const SERVICES = [
  {
    label: 'Custom Web Applications',
    heading: 'Software that fits your business exactly',
    body: 'Off-the-shelf software makes you adapt to it. We build the other way around — your intake forms, your booking flow, your client portal, built to match how your business actually works.',
    outcomes: [
      { title: 'Fewer missed bookings',    detail: 'More clients self-serve. Less chasing.' },
      { title: 'One place for everything', detail: 'Client records, payments, history — in one tool your staff can actually use.' },
      { title: 'Looks like your brand',    detail: 'Not a white-labelled product. Yours.' },
    ],
    cta: 'See how it works',
  },
  {
    label: 'AI Automation',
    heading: 'The work that happens at midnight — automated',
    body: "Appointment reminders. Lead follow-up. Client intake. These tasks don't need a person — they need a system. We build AI automations that run while your team sleeps.",
    outcomes: [
      { title: 'Automated follow-up',   detail: 'No lead falls through the gap after an enquiry.' },
      { title: 'Instant client intake', detail: 'New patients or members self-complete — no back-and-forth.' },
      { title: 'Smart reminders',       detail: 'Reduce no-shows without a staff member making calls.' },
    ],
    cta: 'See automation examples',
  },
] as const

export function Services() {
  return (
    <section id="services" className="bg-void py-32">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-20">

        {/* ── Section header ──────────────────────────────────────────────── */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span className="inline-block text-pulse text-[11px] font-semibold tracking-[0.1em] uppercase font-mono mb-4">
            Services
          </span>
          <h2 className="font-display font-bold text-text-primary text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-[-0.02em] max-w-lg">
            Two capabilities. One focused studio.
          </h2>
        </motion.div>

        {/* ── Cards ───────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.1 }}
              className="group flex flex-col bg-surface-1 border border-stroke hover:border-stroke-bright rounded-comfortable p-8 transition-all duration-200 hover:-translate-y-0.5"
            >
              {/* Micro-label */}
              <span className="inline-block text-pulse text-[11px] font-semibold tracking-[0.1em] uppercase font-mono mb-5">
                {service.label}
              </span>

              {/* Heading */}
              <h3 className="font-display font-bold text-text-primary text-xl leading-[1.2] tracking-[-0.02em] mb-4">
                {service.heading}
              </h3>

              {/* Body */}
              <p className="text-text-secondary text-sm leading-[1.65] mb-8">
                {service.body}
              </p>

              {/* Outcome rows */}
              <div className="flex flex-col gap-5 mb-10">
                {service.outcomes.map((o) => (
                  <div key={o.title} className="border-l-2 border-stroke pl-4">
                    <p className="text-sm font-semibold text-text-primary mb-0.5">{o.title}</p>
                    <p className="text-sm text-text-secondary leading-[1.6]">{o.detail}</p>
                  </div>
                ))}
              </div>

              {/* Ghost CTA – pinned to card bottom */}
              <a
                href="#contact"
                className="mt-auto inline-flex items-center gap-1.5 text-sm text-pulse font-medium transition-all duration-150 hover:gap-3"
              >
                {service.cta}
                <span aria-hidden="true">→</span>
              </a>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  )
}
