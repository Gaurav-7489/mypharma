import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'

/**
 * Refractive "liquid glass" surface.
 *
 * Rather than a blur-only CSS glass, this builds a physically-inspired
 * displacement map for a rounded rectangle (a convex "squircle" lens profile)
 * and feeds it to an SVG <feDisplacementMap> used as a `backdrop-filter`.
 * Each colour channel is displaced by a slightly different amount, which gives
 * the chromatic fringing you see on real glass edges.
 *
 * `backdrop-filter: url()` currently renders in Chromium browsers. Everywhere else
 * the surface falls back to a frosted blur with the same specular rim.
 */

let supportCache: boolean | null = null
function supportsSvgBackdrop() {
  if (supportCache !== null) return supportCache
  if (typeof window === 'undefined') return false
  const ua = navigator.userAgent
  const isChromium = /Chrome\/|Chromium\/|Edg\//.test(ua) && !/Firefox\//.test(ua)
  const isSafari = /Safari\//.test(ua) && !/Chrome\/|Chromium\//.test(ua)
  supportCache = isChromium && !isSafari
  return supportCache
}

/** Encodes a refraction vector field into R (x) and G (y) channels, 128 = no shift. */
function buildDisplacementMap(w: number, h: number, radius: number, bezel: number) {
  const scale = 0.5 // map is generated at half-res and stretched – it is smooth anyway
  const W = Math.max(2, Math.round(w * scale))
  const H = Math.max(2, Math.round(h * scale))
  const r = Math.min(radius, w / 2, h / 2) * scale
  const b = Math.max(1, bezel * scale)
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(W, H)
  const hw = W / 2
  const hh = H / 2
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      // signed distance to rounded rect (negative inside)
      const px = x + 0.5 - hw
      const py = y + 0.5 - hh
      const qx = Math.abs(px) - (hw - r)
      const qy = Math.abs(py) - (hh - r)
      const ox = Math.max(qx, 0)
      const oy = Math.max(qy, 0)
      const d = Math.min(Math.max(qx, qy), 0) + Math.hypot(ox, oy) - r
      let dx = 0
      let dy = 0
      if (d < 0 && -d < b) {
        // gradient of the SDF ≈ outward normal
        let nx: number, ny: number
        if (qx > 0 && qy > 0) {
          const l = Math.hypot(ox, oy) || 1
          nx = (ox / l) * Math.sign(px)
          ny = (oy / l) * Math.sign(py)
        } else if (qx > qy) {
          nx = Math.sign(px)
          ny = 0
        } else {
          nx = 0
          ny = Math.sign(py)
        }
        // convex squircle height profile → refraction strongest at the rim
        const t = 1 - -d / b // 1 at edge, 0 at end of bezel
        const strength = Math.pow(t, 2.2)
        dx = -nx * strength
        dy = -ny * strength
      }
      const i = (y * W + x) * 4
      img.data[i] = 128 + dx * 127
      img.data[i + 1] = 128 + dy * 127
      img.data[i + 2] = 128
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL()
}

type Props<T extends ElementType> = {
  as?: T
  children?: ReactNode
  className?: string
  style?: CSSProperties
  radius?: number
  /** refraction strength in px */
  strength?: number
  /** width of the curved rim in px */
  bezel?: number
  blur?: number
  tone?: 'light' | 'dark'
} & Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className' | 'style'>

export function LiquidGlass<T extends ElementType = 'div'>({
  as,
  children,
  className = '',
  style,
  radius = 999,
  strength = 38,
  bezel = 22,
  blur = 2,
  tone = 'light',
  ...rest
}: Props<T>) {
  const Tag = (as ?? 'div') as ElementType
  const ref = useRef<HTMLElement>(null)
  const rid = useId().replace(/:/g, '')
  const filterId = `lg-${rid}`
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)
  const [map, setMap] = useState<string | null>(null)
  const [svgOk, setSvgOk] = useState(false)

  useLayoutEffect(() => setSvgOk(supportsSvgBackdrop()), [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => {
      const w = Math.round(e.borderBoxSize?.[0]?.inlineSize ?? el.offsetWidth)
      const h = Math.round(e.borderBoxSize?.[0]?.blockSize ?? el.offsetHeight)
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!svgOk || !size || size.w < 4 || size.h < 4) return
    const id = requestAnimationFrame(() => setMap(buildDisplacementMap(size.w, size.h, radius, bezel)))
    return () => cancelAnimationFrame(id)
  }, [svgOk, size, radius, bezel])

  const active = svgOk && map && size
  const tint = tone === 'dark' ? 'rgb(43 27 32 / 0.28)' : 'rgb(255 255 255 / 0.10)'
  const backdrop = active
    ? `url(#${filterId}) blur(${blur}px) saturate(1.6) brightness(${tone === 'dark' ? 0.9 : 1.06})`
    : `blur(18px) saturate(1.6)`

  return (
    <Tag
      ref={ref}
      className={`lg-surface ${tone === 'dark' ? 'lg-dark' : ''} ${className}`}
      style={{
        borderRadius: radius,
        background: tint,
        backdropFilter: backdrop,
        WebkitBackdropFilter: active ? undefined : backdrop,
        ...style,
      }}
      {...rest}
    >
      {active && (
        <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
          <filter id={filterId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
            <feImage href={map!} x="0" y="0" width={size!.w} height={size!.h} preserveAspectRatio="none" result="map" />
            {/* three passes, one per channel, for chromatic aberration */}
            <feDisplacementMap in="SourceGraphic" in2="map" scale={strength * 1.1} xChannelSelector="R" yChannelSelector="G" result="dR" />
            <feColorMatrix in="dR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={strength} xChannelSelector="R" yChannelSelector="G" result="dG" />
            <feColorMatrix in="dG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={strength * 0.9} xChannelSelector="R" yChannelSelector="G" result="dB" />
            <feColorMatrix in="dB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" />
          </filter>
        </svg>
      )}
      {children}
    </Tag>
  )
}
