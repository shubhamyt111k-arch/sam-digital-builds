'use client'

import { motion } from 'framer-motion'

const EASE = [0.25, 1, 0.5, 1] as const

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/919997187970"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: EASE, delay: 1.2 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3"
    >
      {/* Tooltip */}
      <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 bg-surface-1 border border-stroke text-text-primary text-xs font-medium px-3 py-1.5 rounded-tight whitespace-nowrap">
        Chat on WhatsApp
      </span>

      {/* Button */}
      <span className="relative flex items-center justify-center w-13 h-13 rounded-full bg-pulse hover:bg-pulse-dark shadow-lg transition-colors duration-150">
        {/* Pulse glow */}
        <span className="absolute inset-0 rounded-full bg-pulse opacity-30 blur-md" />
        {/* Icon */}
        <svg className="relative w-6 h-6 text-void" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.944 9.944 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm4.4 14.1c-.24.63-1.35 1.18-1.86 1.22-.48.04-.93.21-3.14-.66-2.66-1.06-4.36-3.76-4.49-3.93-.13-.17-1.07-1.42-1.07-2.71 0-1.29.68-1.93.92-2.19.23-.26.5-.33.67-.33l.48.01c.15 0 .36-.06.56.43.21.5.72 1.75.78 1.88.06.13.1.28.02.45-.08.17-.12.28-.24.43l-.36.42c-.12.12-.24.25-.1.49.14.24.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.41.67 1.65.79.24.12.4.18.46.28.06.1.06.56-.17 1.1z" />
        </svg>
      </span>
    </motion.a>
  )
}
