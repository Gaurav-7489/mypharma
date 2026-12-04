import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { MagneticButton } from './MagneticButton'

/**
 * Full-bleed WebGL hero. The headline is laid out by the DOM (so it stays
 * selectable, responsive and accessible), then each word is re-drawn into
 * a texture. A fragment shader renders a flowing serum-like backdrop and a
 * morphing liquid-glass lens (three metaballs) that refracts the headline with
 * chromatic dispersion, Fresnel rim light and a specular highlight.
 */

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uReveal;
uniform float uDpr;
uniform vec2 uB0; uniform vec2 uB1; uniform vec2 uB2;
uniform float uR;
uniform sampler2D uTex;

float smin(float a, float b, float k){ float h = clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }

float sdf(vec2 p){
  float d0 = length(p-uB0) - uR;
  float d1 = length(p-uB1) - uR*.62;
  float d2 = length(p-uB2) - uR*.45;
  float k = uR*.55;
  return smin(smin(d0,d1,k), d2, k);
}

vec3 backdrop(vec2 uv, vec2 px){
  float t = uTime*.06;
  vec3 ink = vec3(.016,.086,.114);
  vec3 col = ink;
  // slow serum blobs
  vec2 a = vec2(.78+.08*sin(t*3.1), .30+.10*cos(t*2.3));
  vec2 b = vec2(.18+.10*cos(t*2.7), .82+.06*sin(t*3.7));
  vec2 c = vec2(.55+.18*sin(t*1.9), .62+.12*cos(t*2.9));
  float asp = uRes.x/uRes.y;
  vec2 q = vec2(uv.x*asp, uv.y);
  col += vec3(.03,.34,.45) * exp(-pow(length(q-vec2(a.x*asp,a.y))*1.7,2.));
  col += vec3(.02,.28,.40) * exp(-pow(length(q-vec2(b.x*asp,b.y))*1.9,2.));
  col += vec3(.05,.45,.58) * .45 * exp(-pow(length(q-vec2(c.x*asp,c.y))*2.6,2.));
  // caustic shimmer
  float ca = sin(q.x*9.+t*7.+sin(q.y*7.-t*5.))*sin(q.y*8.-t*6.+sin(q.x*6.+t*4.));
  col += vec3(.05,.22,.28)*smoothstep(.55,1.,ca)*.35;
  // vignette
  col *= mix(.55, 1., smoothstep(1.25,.25,length(uv-.5)*1.4));
  return col;
}

vec3 scene(vec2 px){
  vec2 uv = px/uRes;
  vec3 col = backdrop(uv, px);
  vec2 tuv = vec2(uv.x, 1.-uv.y);
  vec4 tx = texture2D(uTex, tuv);
  // liquid reveal wipe from left
  float edge = uReveal*1.3 - .15 + .04*sin(uv.y*18.+uTime*2.);
  float rev = smoothstep(edge+.06, edge-.06, uv.x - (1.-uv.y)*.15);
  vec3 txt = mix(vec3(.957,.949,.925), vec3(.45,.86,.96), tx.b); // italic words are tinted via blue channel
  col = mix(col, txt, tx.a*rev);
  return col;
}

void main(){
  vec2 px = gl_FragCoord.xy;
  float d = sdf(px);
  vec3 col;
  if(d < 0.){
    // numeric normal of the metaball field
    vec2 e = vec2(1.5,0.);
    vec2 n = normalize(vec2(sdf(px+e.xy)-sdf(px-e.xy), sdf(px+e.yx)-sdf(px-e.yx)));
    float depth = clamp(-d/(uR*.9), 0., 1.);
    float h = sqrt(1.-pow(1.-depth,2.));          // dome height profile
    float bend = (1.-h);
    vec2 center = (uB0*1.0+uB1*.62+uB2*.45)/2.07;
    vec2 mag = center + (px-center)*.82;           // slight magnification
    vec2 off = -n * bend * uR * .55;
    vec3 r = scene(mag + off*1.08);
    vec3 g = scene(mag + off);
    vec3 b = scene(mag + off*.92);
    col = vec3(r.r, g.g, b.b);
    col = mix(col, vec3(.85,.97,1.), .05);         // glass tint
    // fresnel rim + specular
    float rim = pow(bend, 3.);
    vec2 L = normalize(vec2(-.6,.8));
    float spec = pow(max(dot(n, L),0.), 6.) * rim;
    float spec2 = pow(max(dot(n, -L),0.), 10.) * rim * .5;
    col += vec3(1.)*spec*.85 + vec3(.6,.9,1.)*spec2*.6 + vec3(.5,.85,1.)*rim*.12;
    // edge anti-alias
    col = mix(col, scene(px), smoothstep(-1.5*uDpr, 0., d));
  } else {
    col = scene(px);
    // soft caustic shadow / glow around the lens
    col *= 1. - .25*exp(-d/(18.*uDpr));
    col += vec3(.1,.5,.65)*.10*exp(-d/(40.*uDpr));
  }
  // film grain
  float gr = fract(sin(dot(px+uTime, vec2(12.9898,78.233)))*43758.5453);
  col += (gr-.5)*.025;
  gl_FragColor = vec4(col,1.);
}
`

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader')
  return s
}

const words: { t: string; em?: boolean; br?: boolean }[] = [
  { t: 'Skin' },
  { t: '&' },
  { t: 'hair' },
  { t: 'science,', br: true },
  { t: 'made', em: true },
  { t: 'in', em: true },
  { t: 'Kerala.', em: true },
]

export function GlassHero() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const [glOk, setGlOk] = useState(true)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current!
    const host = wrap.current!
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false })
    if (!gl) {
      setGlOk(false)
      return
    }
    let prog: WebGLProgram
    try {
      prog = gl.createProgram()!
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT))
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG))
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link')
    } catch (e) {
      console.warn('[GlassHero] falling back:', e)
      setGlOk(false)
      return
    }
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const U = (n: string) => gl.getUniformLocation(prog, n)
    const u = { res: U('uRes'), time: U('uTime'), rev: U('uReveal'), dpr: U('uDpr'), b0: U('uB0'), b1: U('uB1'), b2: U('uB2'), r: U('uR'), tex: U('uTex') }

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    const textCanvas = document.createElement('canvas')

    let W = 0, H = 0, dpr = 1
    const paintText = () => {
      const r = host.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = Math.round(r.width * dpr)
      H = Math.round(r.height * dpr)
      canvas.width = W
      canvas.height = H
      textCanvas.width = W
      textCanvas.height = H
      const ctx = textCanvas.getContext('2d')!
      ctx.clearRect(0, 0, W, H)
      const h1 = h1Ref.current!
      const cs = getComputedStyle(h1)
      const size = parseFloat(cs.fontSize) * dpr
      ctx.textBaseline = 'alphabetic'
      h1.querySelectorAll<HTMLSpanElement>('[data-w]').forEach((s) => {
        const b = s.getBoundingClientRect()
        const em = s.dataset.em === '1'
        ctx.font = `${em ? 'italic ' : ''}400 ${size}px "Instrument Serif"`
        // italic words are flagged through the blue channel so the shader can tint them
        ctx.fillStyle = em ? 'rgb(255,255,255)' : 'rgb(255,255,0)'
        const x = (b.left - r.left) * dpr
        const m = ctx.measureText(s.textContent || '')
        const asc = m.fontBoundingBoxAscent || size * 0.86
        const desc = m.fontBoundingBoxDescent || size * 0.25
        // centre the font box inside the span's box (matches how the browser lays it out)
        const y = (b.top - r.top) * dpr + (b.height * dpr - (asc + desc)) / 2 + asc
        ctx.fillText(s.textContent || '', x, y)
      })
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas)
      gl.viewport(0, 0, W, H)
    }

    // spring-follow pointer for the three blobs (in device px, GL y-up)
    const target = { x: 0.68, y: 0.45, active: false }
    const blobs = [0, 1, 2].map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }))
    const stiff = [0.09, 0.05, 0.03]
    let inited = false

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      target.x = (e.clientX - r.left) / r.width
      target.y = (e.clientY - r.top) / r.height
      target.active = true
    }
    const onLeave = () => (target.active = false)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(host)

    let raf = 0
    const t0 = performance.now()
    const ro = new ResizeObserver(() => paintText())
    document.fonts.ready.then(() => {
      paintText()
      ro.observe(host)
    })

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible || !W) return
      const t = (performance.now() - t0) / 1000
      // autonomous drift when idle (and on touch devices)
      const idleX = 0.66 + Math.sin(t * 0.45) * 0.18
      const idleY = 0.42 + Math.cos(t * 0.37) * 0.16
      const tx = (target.active ? target.x : idleX) * W
      const ty = (1 - (target.active ? target.y : idleY)) * H
      blobs.forEach((b, i) => {
        if (!inited) { b.x = tx; b.y = ty }
        const s = reduce ? 1 : stiff[i]
        b.vx = (b.vx + (tx - b.x) * s) * (reduce ? 0 : 0.78)
        b.vy = (b.vy + (ty - b.y) * s) * (reduce ? 0 : 0.78)
        b.x += reduce ? tx - b.x : b.vx
        b.y += reduce ? ty - b.y : b.vy
      })
      inited = true
      const R = Math.min(W, H) * (W < 700 * dpr ? 0.2 : 0.15)
      gl.uniform2f(u.res, W, H)
      gl.uniform1f(u.time, reduce ? 0 : t)
      gl.uniform1f(u.rev, reduce ? 1 : Math.min(1, Math.max(0, (t - 0.25) / 1.6)))
      gl.uniform1f(u.dpr, dpr)
      gl.uniform2f(u.b0, blobs[0].x, blobs[0].y)
      gl.uniform2f(u.b1, blobs[1].x + Math.sin(t * 1.3) * R * 0.25, blobs[1].y + Math.cos(t * 1.1) * R * 0.25)
      gl.uniform2f(u.b2, blobs[2].x + Math.cos(t * 0.9) * R * 0.35, blobs[2].y - Math.sin(t * 1.7) * R * 0.3)
      gl.uniform1f(u.r, R)
      gl.uniform1i(u.tex, 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [reduce])

  return (
    <section ref={wrap} className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-bone" aria-label="Introduction">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="container-x relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 md:pb-14">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow mb-6 flex items-center gap-3 text-cyan-soft/80"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_2px] shadow-cyan" />
          Mypharma Laboratories · Est. 12.12.2012
        </motion.p>
        <h1
          ref={h1Ref}
          className={`display max-w-[14ch] text-[clamp(3.4rem,10.5vw,10.5rem)] ${glOk ? 'text-transparent' : 'text-bone'}`}
        >
          {words.map((w, i) => (
            <span key={i}>
              <span data-w data-em={w.em ? '1' : '0'} className={w.em ? (glOk ? 'italic' : 'italic text-cyan-soft') : ''}>
                {w.t}
              </span>
              {w.br ? <br /> : ' '}
            </span>
          ))}
        </h1>
        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md text-base leading-relaxed text-bone/70 md:text-lg"
          >
            60+ dermatology formulations across 17 therapeutic ranges, trusted by the medical fraternity and kept{' '}
            <em className="font-display text-xl text-cyan-soft not-italic md:text-2xl">Patients Pocket Friendly</em>.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <MagneticButton as={Link} to="/products" variant="light">
              Explore the formulary
            </MagneticButton>
            <MagneticButton as={Link} to="/aboutus" variant="ghost">
              Our story
            </MagneticButton>
          </motion.div>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-bone/15 pt-5 text-bone/50">
          <span className="eyebrow">Dermis · Cuteis</span>
          <span className="eyebrow hidden md:inline">Move your cursor: the lens is liquid</span>
          <span className="eyebrow flex items-center gap-2">
            Scroll
            <motion.span animate={reduce ? {} : { y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} aria-hidden>
              ↓
            </motion.span>
          </span>
        </div>
      </div>
    </section>
  )
}
