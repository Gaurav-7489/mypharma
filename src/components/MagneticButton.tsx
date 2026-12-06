import { useRef, type ElementType, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react'

type Variant = 'light' | 'dark' | 'ghost' | 'ghost-dark' | 'accent'

const styles: Record<Variant, string> = {
  light: 'bg-bone text-ink',
  dark: 'bg-ink text-bone',
  accent: 'bg-accent text-ink',
  ghost: 'text-bone ring-1 ring-inset ring-bone/30 hover:ring-bone/60',
  'ghost-dark': 'text-ink ring-1 ring-inset ring-ink/25 hover:ring-ink/60',
}

type Props = {
  as?: ElementType
  children: ReactNode
  variant?: Variant
  className?: string
  [key: string]: unknown
}

/** Pill button that leans toward the cursor and reveals a liquid fill on hover. */
export function MagneticButton({ as: Tag = 'button', children, variant = 'dark', className = '', ...rest }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 })

  const move = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = ref.current!.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }
  const fill = variant === 'light' || variant === 'accent' ? 'bg-ink' : variant === 'dark' ? 'bg-accent' : variant === 'ghost' ? 'bg-bone' : 'bg-ink'
  const hoverText = variant === 'light' || variant === 'accent' ? 'group-hover:text-bone' : variant === 'dark' ? 'group-hover:text-ink' : variant === 'ghost' ? 'group-hover:text-ink' : 'group-hover:text-bone'

  return (
    <motion.span ref={ref} style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={leave} className="inline-block">
      <Tag
        className={`group relative inline-flex items-center gap-3 overflow-hidden whitespace-nowrap rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-[box-shadow] ${styles[variant]} ${className}`}
        {...rest}
      >
        <span
          aria-hidden
          className={`absolute inset-0 translate-y-[105%] rounded-[50%_50%_0_0/40%_40%_0_0] transition-[transform,border-radius] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0 group-hover:rounded-none ${fill}`}
        />
        <span className={`relative transition-colors duration-300 ${hoverText}`}>{children}</span>
        <span aria-hidden className={`relative grid h-5 w-5 place-items-center overflow-hidden transition-colors duration-300 ${hoverText}`}>
          <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-[150%]">→</span>
          <span className="absolute -translate-x-[150%] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0">→</span>
        </span>
      </Tag>
    </motion.span>
  )
}
