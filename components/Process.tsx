'use client'

import { motion } from 'framer-motion'

const EASE = [0.25, 1, 0.5, 1] as const

const STEPS = [
  {
    number: '01',
    title: 'Discovery',
    body: 'One focused call. We learn your workflow, your team, and where current tools fall short. No assumptions. No pitching solutions before we understand the problem.',
  },
  {
    number: '02',
    title: 'Build',
    body: 'A custom solution takes shape in focused sprints. You review progress weekly. Nothing ships without your sign-off — no disappearing for months and returning with a surprise.',
  },
  {
    number: '03',
    title: 'Launch & Automate',
    body: 'We go live, then layer in your automations. Your team gets trained on what was built. We monitor the first few weeks. Then you have a system that runs.',
  },
] as const

export function Process() {
  return (
    <section id="process" className="bg-surface-1 py-28 border-y border-stroke">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-20">

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span className="inline-block text-pulse text-[11px] font-semibold tracking-[0.1em] uppercase font-mono mb-4">
            How It Works
          </span>
          <h2 className="font-display font-bold text-text-primary text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-[-0.02em] max-w-lg">
            Simple process. No surprises.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.1 }}
            >
              <span className="font-mono text-[3.5rem] font-bold text-stroke-bright leading-none select-none mb-6 block">
                {step.number}
              </span>
              <h3 className="font-display font-bold text-text-primary text-lg leading-snug tracking-[-0.01em] mb-3">
                {step.title}
              </h3>
              <p className="text-text-secondary text-sm leading-[1.7]">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
