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
    cta: 'Discuss your build',
  },
  {
    label: 'AI Automation',
    heading: 'The work that happens at midnight — automated',
    body: "Appointment reminders. Lead follow-up. Client intake. These tasks don't need a person — they need a system. We build automations that run while your team sleeps.",
    outcomes: [
      { title: 'Automated follow-up',   detail: 'No lead falls through the gap after an enquiry.' },
      { title: 'Instant client intake', detail: 'New patients or members self-complete — no back-and-forth.' },
      { title: 'Smart reminders',       detail: 'Reduce no-shows without a staff member making calls.' },
    ],
    cta: 'Explore automation',
  },
  {
    label: 'Workflow Automation',
    heading: 'Connect your tools. Eliminate the gaps between them.',
    body: "Most businesses run on several tools that don't talk to each other. Someone manually copies data between them. We automate those connections — so leads, payments, and client records flow without anyone touching them.",
    outcomes: [
      { title: 'Lead to appointment in one motion', detail: 'No manual handoffs. No lost enquiries.' },
      { title: 'Payments trigger the next step',    detail: 'Confirmation, onboarding, reminders — automatic.' },
      { title: 'Your tools, better connected',      detail: 'We work with what you have. No forced migrations.' },
    ],
    cta: 'Map your workflow',
  },
  {
    label: 'Process Optimisation',
    heading: 'Fix what\'s slow before you build anything.',
    body: "Before writing a line of code, we map how your business actually operates. That alone often reveals where time and revenue are leaking. We document, streamline, and then automate what remains.",
    outcomes: [
      { title: 'Clear picture of where time goes', detail: "Most problems aren't technical. They're process." },
      { title: 'Documented workflows for your team', detail: 'Onboard new staff in days, not weeks.' },
      { title: 'Systems that scale with you',       detail: "Built for where you're going, not just where you are." },
    ],
    cta: 'Start with a review',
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
            Four services. One focused team.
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
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.08 }}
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
