import type { ReactNode } from 'react'
import { motion } from 'motion/react'

/** Light page header with a split-line reveal. */
export function PageHeader({ eyebrow, title, children, aside }: { eyebrow: string; title: ReactNode[]; children?: ReactNode; aside?: ReactNode }) {
  return (
    <header className="relative overflow-hidden bg-bone pb-14 pt-36 md:pb-20 md:pt-48">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-accent/20 blur-[120px]" />
      <div className="container-x relative">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="eyebrow mb-6 text-accent-ink">
          {eyebrow}
        </motion.p>
        <h1 className="display text-[clamp(3.4rem,9vw,9rem)]">
          {title.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.05 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        {(children || aside) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-xl text-lg text-ink/65">{children}</div>
            {aside}
          </motion.div>
        )}
      </div>
    </header>
  )
}
