import { useEffect, useState } from 'react'

const STAGES = [
  { threshold: 0, label: '01 · Opening notebook' },
  { threshold: 38, label: '02 · Loading case studies' },
  { threshold: 78, label: '03 · Ready to explore' },
]

export function IntroLoader({ name, headline, onComplete }) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    const duration = 1150
    const start = performance.now()
    let rafId = 0
    let exitTimer = 0

    const tick = (now) => {
      const elapsed = now - start
      const ratio = Math.min(1, elapsed / duration)
      // Smooth easeOutCubic progression
      const eased = 1 - Math.pow(1 - ratio, 3)
      const pct = Math.round(eased * 100)
      setProgress(pct)

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true)
          window.setTimeout(onComplete, 480)
        }, 160)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
    }
  }, [onComplete])

  const handleSkip = () => {
    setExiting(true)
    window.setTimeout(onComplete, 320)
  }

  const activeStageIndex = STAGES.reduce(
    (acc, stage, idx) => (progress >= stage.threshold ? idx : acc),
    0,
  )

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`intro-curtain fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#FAF9F5] px-6 ${
        exiting ? 'intro-curtain-exit pointer-events-none' : ''
      }`}
      style={{
        backgroundImage:
          'linear-gradient(to bottom, rgba(23, 23, 23, 0.055) 1px, transparent 1px)',
        backgroundSize: '100% 30px',
      }}
    >
      {/* Top bar dots + skip */}
      <div className="absolute left-0 right-0 top-0 mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E84C88]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2DA86A]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F5C842]" />
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="cursor-pointer rounded-sm border border-[#171717]/20 bg-white/90 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] transition-colors hover:border-[#171717] hover:bg-[#F5C842] hover:text-[#171717]"
        >
          Skip
        </button>
      </div>

      {/* Center Figma Selection Card */}
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-4 inline-flex -rotate-1 items-center gap-2 rounded-[2px] bg-[#F5C842] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717] shadow-xs">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#171717]" />
          {headline}
        </div>

        <div className="selection-frame mb-6 animate-[popIn_360ms_cubic-bezier(0.22,1,0.36,1)_both]">
          <span className="selection-handle -left-1 -top-1" aria-hidden="true" />
          <span className="selection-handle -right-1 -top-1" aria-hidden="true" />
          <span className="selection-handle -bottom-1 -left-1" aria-hidden="true" />
          <span className="selection-handle -bottom-1 -right-1" aria-hidden="true" />
          <p className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight text-[#171717] sm:text-6xl">
            {name}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-xs">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
            <span>{STAGES[activeStageIndex].label}</span>
            <span className="text-[#171717]">{progress}%</span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-[2px] border border-[#171717] bg-white p-0.5 shadow-[2px_2px_0_rgba(23,23,23,0.12)]">
            <div
              className="h-full bg-[#F5C842] transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* 3 Step Pills */}
          <div className="mt-4 flex items-center justify-center gap-1.5">
            {STAGES.map((stage, idx) => {
              const reached = progress >= stage.threshold
              return (
                <span
                  key={stage.label}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    reached
                      ? idx === 0
                        ? 'w-7 bg-[#171717]'
                        : idx === 1
                          ? 'w-7 bg-[#2956CC]'
                          : 'w-7 bg-[#1E824C]'
                      : 'w-3 bg-[#171717]/15'
                  }`}
                />
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
