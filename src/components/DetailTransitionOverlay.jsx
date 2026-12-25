import { useEffect, useState } from 'react'

const CARD_TONES = {
  blue: 'bg-[#DCE8FC] border-[#B8D0F8] text-[#171717]',
  amber: 'bg-[#FCECC2] border-[#F9DFA0] text-[#171717]',
  mint: 'bg-[#D6F0DF] border-[#BCE4CA] text-[#14532D]',
  pink: 'bg-[#FADCE6] border-[#F6C0D0] text-[#831843]',
}

const TONE_CYCLE = ['blue', 'amber', 'mint', 'pink']
const CARD_TILTS = ['-rotate-2', 'rotate-1', '-rotate-1']
const PHOTO_TILTS = ['-rotate-3', 'rotate-2', '-rotate-2']

function buildWorkCards(item) {
  const details = item.details || {}

  if (Array.isArray(details.highlights) && details.highlights.length > 0) {
    return details.highlights.slice(0, 3).map((card, idx) => ({
      label: card.label,
      value: card.value,
      subtext: card.subtext || '',
      tone: card.color || TONE_CYCLE[idx % TONE_CYCLE.length],
    }))
  }

  // Fallback for items without explicit `highlights` (e.g. GrowthSkill)
  const fallback = [
    item.role && {
      label: 'Role',
      value: item.role,
      subtext: item.organization || '',
      tone: 'blue',
    },
    details.team && {
      label: 'Team',
      value: details.team,
      subtext: item.period || '',
      tone: 'amber',
    },
    (details.summaryTag || item.outcome) && {
      label: 'Outcome',
      value: details.summaryTag || item.outcome,
      subtext: '',
      tone: 'mint',
    },
  ].filter(Boolean)

  return fallback.slice(0, 3)
}

export function DetailTransitionOverlay({
  item,
  kindLabel,
  onStartExit,
  onComplete,
}) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  const title = item.title || item.role
  const workCards = buildWorkCards(item)
  const galleryItems = Array.isArray(item.gallery)
    ? item.gallery.filter((img) => Boolean(img?.src)).slice(0, 3)
    : []

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    const duration = 1150
    const start = performance.now()
    let rafId = 0
    let exitTimer = 0
    let doneTimer = 0

    const tick = (now) => {
      const ratio = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - ratio, 2.6)
      setProgress(Math.round(eased * 100))

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true)
          onStartExit?.()
          doneTimer = window.setTimeout(onComplete, 420)
        }, 220)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [item.id, onStartExit, onComplete])

  const handleSkip = () => {
    if (exiting) return
    setExiting(true)
    onStartExit?.()
    window.setTimeout(onComplete, 260)
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Opening ${title}`}
      className={`intro-curtain fixed inset-0 z-[140] flex flex-col items-center justify-center overflow-hidden bg-[#FAF9F5] px-4 py-6 sm:px-6 ${
        exiting ? 'intro-curtain-exit pointer-events-none' : ''
      }`}
      style={{
        backgroundImage:
          'linear-gradient(to bottom, rgba(23, 23, 23, 0.055) 1px, transparent 1px)',
        backgroundSize: '100% 30px',
      }}
    >
      {/* Top chrome bar + Skip */}
      <div className="absolute inset-x-0 top-0 mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E84C88]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2DA86A]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F5C842]" />
          <span className="ml-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252] sm:text-[11px]">
            Opening {kindLabel} {item.number}
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="cursor-pointer rounded-sm border border-[#171717]/20 bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] transition-colors hover:border-[#171717] hover:bg-[#F5C842] hover:text-[#171717]"
        >
          Skip
        </button>
      </div>

      {/* Main Preview Stage: Title + Work Highlight Cards + Real Gallery Snapshots */}
      <div className="flex w-full max-w-4xl flex-col items-center text-center">
        {/* Eyebrow + Title in Figma selection box */}
        {(item.organization || item.period) && (
          <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
            {[item.organization, item.period].filter(Boolean).join(' · ')}
          </p>
        )}

        <div className="selection-frame mb-6 animate-[popIn_320ms_cubic-bezier(0.22,1,0.36,1)_both]">
          <span className="selection-handle -left-1 -top-1" aria-hidden="true" />
          <span className="selection-handle -right-1 -top-1" aria-hidden="true" />
          <span className="selection-handle -bottom-1 -left-1" aria-hidden="true" />
          <span className="selection-handle -bottom-1 -right-1" aria-hidden="true" />
          <p className="font-display text-4xl font-black uppercase leading-[0.92] tracking-tight text-[#171717] sm:text-6xl">
            {title}
          </p>
        </div>

        {/* Staggered Work Cards Pop-In */}
        {workCards.length > 0 && (
          <div className="grid w-full max-w-3xl grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3.5">
            {workCards.map((card, idx) => {
              const toneClass = CARD_TONES[card.tone] || CARD_TONES.amber
              const tiltClass = CARD_TILTS[idx % CARD_TILTS.length]
              return (
                <div
                  key={`${card.label}-${idx}`}
                  style={{ animationDelay: `${90 + idx * 100}ms` }}
                  className={`dossier-card-pop rounded-[2px] border p-3.5 text-left shadow-[0_8px_20px_rgba(23,23,23,0.08)] sm:p-4 ${toneClass} ${tiltClass}`}
                >
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider opacity-75">
                    {card.label}
                  </span>
                  <p className="mt-1 font-display text-2xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-3xl">
                    {card.value}
                  </p>
                  {card.subtext && (
                    <p className="mt-1 truncate font-mono text-[10px] opacity-80">
                      {card.subtext}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Staggered Real Gallery Snapshots Fanning In */}
        {galleryItems.length > 0 && (
          <div
            className={`mt-5 grid w-full max-w-3xl gap-3 ${
              galleryItems.length === 1
                ? 'max-w-md grid-cols-1'
                : galleryItems.length === 2
                  ? 'grid-cols-2'
                  : 'grid-cols-3'
            }`}
          >
            {galleryItems.map((img, gIdx) => {
              const tiltClass = PHOTO_TILTS[gIdx % PHOTO_TILTS.length]
              return (
                <div
                  key={`${img.src}-${gIdx}`}
                  style={{ animationDelay: `${260 + gIdx * 110}ms` }}
                  className={`dossier-card-pop relative overflow-hidden rounded-[2px] border border-[#171717]/15 bg-white p-1.5 shadow-[0_12px_26px_rgba(23,23,23,0.12)] sm:p-2 ${tiltClass}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1.5 left-1/2 h-3 w-10 -translate-x-1/2 rotate-2 bg-[#F9DFA0]/85"
                  />
                  <div className="h-20 w-full overflow-hidden rounded-[2px] bg-[#F5F3EC] sm:h-32">
                    <img
                      src={img.src}
                      alt={img.alt || img.title || title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  {img.title && (
                    <p className="mt-1.5 truncate px-0.5 text-left font-mono text-[9px] font-semibold uppercase tracking-wider text-[#262626] sm:text-[10px]">
                      {img.title}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Compact Progress Bar */}
        <div className="mt-6 w-full max-w-xs">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
            <span>
              {progress < 45
                ? 'Loading work summary...'
                : progress < 88
                  ? 'Unfolding gallery & details...'
                  : 'Ready'}
            </span>
            <span className="text-[#171717]">{progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-[2px] border border-[#171717] bg-white p-0.5 shadow-[2px_2px_0_rgba(23,23,23,0.12)]">
            <div
              className="h-full bg-[#F5C842] transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
