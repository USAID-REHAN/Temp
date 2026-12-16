import {
  Brain,
  Bug,
  CircleCheck,
  Cloud,
  Code,
  Crosshair,
  Crown,
  Flame,
  Footprints,
  Globe,
  GraduationCap,
  KeyRound,
  Landmark,
  Layers,
  Library,
  MessageSquare,
  Radar,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  Target,
  Zap,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
import { Link } from 'react-router-dom'

export function LogoMark({ className = 'size-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 2 29 7v8c0 7-6 12-13 15C9 27 3 22 3 15V7Z" fill="color-mix(in oklab, var(--accent) 12%, #030712)" stroke="var(--accent)" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M16 5.2 26.2 9v6.2c0 5.4-4.5 9.3-10.2 11.8" stroke="var(--accent-hi)" strokeWidth="0.7" strokeLinejoin="round" fill="none" opacity="0.65" />
      <path d="m10 11 5 5-5 5m7-1h5" stroke="#fff" strokeWidth="2.2" fill="none" />
    </svg>
  )
}

export function Logo({ to = '/' }) {
  return (
    <Link to={to} className="group flex shrink-0 items-center gap-2.5 rounded-md" aria-label="CipherHall home">
      <span className="transition-[filter,transform] duration-500 group-hover:scale-105 group-hover:drop-shadow-[0_0_10px_var(--accent)]"><LogoMark /></span>
      <span className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-paper sm:text-[1.22rem]">Cipher<span className="font-normal text-accent-hi">Hall</span></span>
    </Link>
  )
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>/?'

/** Character offset of each word in the original space-separated text. */
function wordStarts(words) {
  let offset = 0
  return words.map((word) => {
    const start = offset
    offset += word.length + 1
    return start
  })
}

/**
 * Text that decrypts itself once: every character starts as cipher glyphs and resolves
 * to plaintext, roughly left to right. Screen readers get the plain text immediately,
 * and people who prefer reduced motion see the final text with no animation.
 */
export function CipherText({ text, className, duration = 1500, delay = 150 }) {
  const [reduce] = useState(prefersReducedMotion)
  const chars = useMemo(() => [...text], [text])
  const words = useMemo(() => text.split(' '), [text])
  const starts = useMemo(() => wordStarts(words), [words])
  const [frame, setFrame] = useState(() => (reduce ? null : chars.map(() => GLYPHS[0])))

  useEffect(() => {
    if (reduce) return
    const resolveAt = chars.map((_, i) => delay + (i / chars.length) * duration * 0.6 + Math.random() * duration * 0.4)
    const start = performance.now()
    let raf
    let last = 0
    const tick = (now) => {
      const t = now - start
      if (t >= delay + duration) return setFrame(null)
      if (now - last > 45) {
        last = now
        setFrame(chars.map((ch, i) => (ch === ' ' || t >= resolveAt[i] ? null : GLYPHS[(Math.random() * GLYPHS.length) | 0])))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [chars, duration, delay, reduce])

  if (!frame) return <span className={className}>{text}</span>

  // While scrambling, each character keeps its final width (the real glyph is drawn transparent
  // underneath) so the headline never reflows.
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => {
          const start = starts[w]
          return (
            <span key={w}>
              <span className="inline-block whitespace-nowrap">
                {[...word].map((ch, i) => {
                  const glyph = frame[start + i]
                  return (
                    <span key={i} className="relative inline-block">
                      <span className={glyph ? 'text-transparent' : undefined}>{ch}</span>
                      {glyph && <span className="absolute inset-0 text-center text-attack">{glyph}</span>}
                    </span>
                  )
                })}
              </span>
              {w < words.length - 1 && ' '}
            </span>
          )
        })}
      </span>
    </span>
  )
}

const ICONS = {
  // categories
  brain: Brain,
  globe: Globe,
  crosshair: Crosshair,
  'key-round': KeyRound,
  cloud: Cloud,
  search: Search,
  bug: Bug,
  radar: Radar,
  smartphone: Smartphone,
  code: Code,
  landmark: Landmark,
  layers: Layers,
  // achievements
  footprints: Footprints,
  'check-circle': CircleCheck,
  target: Target,
  'graduation-cap': GraduationCap,
  library: Library,
  flame: Flame,
  zap: Zap,
  star: Star,
  crown: Crown,
  'message-square': MessageSquare,
}
/** Lucide icon for an icon name stored in the database. */
export const iconFor = (name) => ICONS[name] ?? ShieldCheck

/** Renders the Lucide icon for an icon name stored in the database. */
export function IconFor({ name, ...props }) {
  const Icon = ICONS[name] ?? ShieldCheck
  return <Icon {...props} />
}
