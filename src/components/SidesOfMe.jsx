import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react'

const DECK_TONES = [
  {
    card: 'bg-[#FFFDF7] border-[#F5C842]/70',
    badge: 'bg-[#F9DFA0] text-[#171717]',
    tape: 'bg-[#F5C842]/80',
  },
  {
    card: 'bg-[#F7FAFF] border-[#B8D0F8]',
    badge: 'bg-[#DCE8FC] text-[#171717]',
    tape: 'bg-[#B8D0F8]/85',
  },
  {
    card: 'bg-[#F5FCF8] border-[#BCE4CA]',
    badge: 'bg-[#D6F0DF] text-[#14532D]',
    tape: 'bg-[#BCE4CA]/85',
  },
  {
    card: 'bg-[#FFF7FA] border-[#F6C0D0]',
    badge: 'bg-[#FADCE6] text-[#831843]',
    tape: 'bg-[#F6C0D0]/85',
  },
]

const DECK_TILTS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2']

function normalizePhotos(photos = [], fallbackAlt = '') {
  return photos
    .map((entry, idx) => {
      if (typeof entry === 'string') {
        const src = entry.trim()
        return src
          ? {
              src,
              alt: `${fallbackAlt} photo ${idx + 1}`.trim(),
              caption: '',
              preserveFull: false,
            }
          : null
      }
      if (entry && typeof entry.src === 'string' && entry.src.trim()) {
        return {
          src: entry.src.trim(),
          alt: entry.alt || `${fallbackAlt} photo ${idx + 1}`.trim(),
          caption: entry.caption || '',
          preserveFull: Boolean(entry.preserveFull),
        }
      }
      return null
    })
    .filter(Boolean)
}

export function SidesOfMe({ data }) {
  const items = data?.items?.filter(Boolean) ?? []
  // phase: 'closed' | 'loading' | 'open'
  const [phase, setPhase] = useState('closed')
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingExiting, setLoadingExiting] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomPhotoIndex, setZoomPhotoIndex] = useState(null)

  const isVisible = phase !== 'closed'
  const hasMultipleCards = items.length > 1
  const currentCard = items[activeIndex] ?? items[0] ?? null
  const photos = currentCard
    ? normalizePhotos(currentCard.photos, currentCard.title)
    : []
  const zoomedPhoto =
    zoomPhotoIndex !== null ? photos[zoomPhotoIndex] ?? null : null

  const closeAll = () => {
    setZoomPhotoIndex(null)
    setLoadingExiting(false)
    setLoadingProgress(0)
    setPhase('closed')
  }

  const openSidesOfMe = () => {
    setActiveIndex(0)
    setZoomPhotoIndex(null)
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setPhase('open')
      return
    }
    setLoadingProgress(0)
    setLoadingExiting(false)
    setPhase('loading')
  }

  const finishLoading = (targetIdx) => {
    if (typeof targetIdx === 'number') {
      setActiveIndex(targetIdx)
    }
    setLoadingExiting(false)
    setPhase('open')
  }

  // Animated staggered card-deck loading sequence before opening the card popup
  useEffect(() => {
    if (phase !== 'loading') return undefined

    const duration = 1050
    const start = performance.now()
    let rafId = 0
    let exitTimer = 0
    let doneTimer = 0

    const tick = (now) => {
      const ratio = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - ratio, 2.4)
      setLoadingProgress(Math.round(eased * 100))

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        exitTimer = window.setTimeout(() => {
          setLoadingExiting(true)
          doneTimer = window.setTimeout(() => {
            setLoadingExiting(false)
            setPhase('open')
          }, 220)
        }, 160)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [phase])

  useEffect(() => {
    setZoomPhotoIndex(null)
  }, [activeIndex, phase])

  useEffect(() => {
    if (!isVisible) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (zoomPhotoIndex !== null) {
          setZoomPhotoIndex(null)
        } else {
          closeAll()
        }
      } else if (phase === 'open' && zoomPhotoIndex !== null && photos.length > 1) {
        if (event.key === 'ArrowRight') {
          setZoomPhotoIndex((prev) => (prev + 1) % photos.length)
        } else if (event.key === 'ArrowLeft') {
          setZoomPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)
        }
      } else if (phase === 'open' && zoomPhotoIndex === null && hasMultipleCards) {
        if (event.key === 'ArrowRight') {
          setActiveIndex((prev) => (prev + 1) % items.length)
        } else if (event.key === 'ArrowLeft') {
          setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isVisible, phase, zoomPhotoIndex, photos.length, hasMultipleCards, items.length])

  if (!items.length) return null

  const goPreviousCard = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
  }

  const goNextCard = () => {
    setActiveIndex((prev) => (prev + 1) % items.length)
  }

  const photoGridClass =
    photos.length === 1
      ? 'grid-cols-1'
      : photos.length === 2
        ? 'grid-cols-2'
        : 'grid-cols-2 sm:grid-cols-3'

  const previewItems = items.slice(0, 4)
  const deckGridClass =
    previewItems.length === 1
      ? 'grid-cols-1 max-w-[220px]'
      : previewItems.length === 2
        ? 'grid-cols-2 max-w-md'
        : previewItems.length === 3
          ? 'grid-cols-2 sm:grid-cols-3 max-w-2xl'
          : 'grid-cols-2 sm:grid-cols-4 max-w-3xl'

  return (
    <>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pb-8 sm:pb-10 pt-2">
        <div className="flex flex-col items-center justify-center text-center">
          {data.eyebrow && (
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.06em] text-[#525252]">
              {data.eyebrow}
            </p>
          )}
          <button
            type="button"
            onClick={openSidesOfMe}
            className="mt-2.5 inline-flex items-center gap-2 rounded-lg border border-[#171717]/20 bg-white px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#171717] shadow-[0_3px_0_rgba(23,23,23,0.85)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F9DFA0] hover:shadow-[0_4px_0_rgba(23,23,23,0.95)] active:translate-y-0 active:shadow-[0_1px_0_rgba(23,23,23,0.95)] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C82E6B]" aria-hidden="true" />
            <span>{data.buttonLabel || 'Sides of Me'}</span>
          </button>
        </div>
      </div>

      {/* Loading Stage: Staggered Pop-Up Cards Deck */}
      {phase === 'loading' &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            aria-label="Opening Sides of Me"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeAll()
              }
            }}
            className={`lightbox-backdrop fixed inset-0 z-[130] flex flex-col items-center justify-center bg-[#171717]/78 backdrop-blur-sm p-4 sm:p-6 transition-opacity duration-200 ${
              loadingExiting ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <div
              className={`flex w-full max-w-3xl flex-col items-center text-center transition-all duration-200 ${
                loadingExiting ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
              }`}
            >
              {/* Top pill & Skip */}
              <div className="mb-4 flex w-full items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 backdrop-blur-xs">
                  <span className="h-2 w-2 rounded-full bg-[#F5C842]" />
                  <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-white/90">
                    {data.buttonLabel || 'Sides of Me'} · {items.length}{' '}
                    {items.length === 1 ? 'Card' : 'Cards'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => finishLoading()}
                  className="cursor-pointer rounded-md border border-white/25 bg-white/10 px-3 py-1 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-[#F5C842] hover:bg-[#F5C842] hover:text-[#171717]"
                >
                  Skip
                </button>
              </div>

              {/* Eyebrow */}
              {data.eyebrow && (
                <p className="mb-4 font-mono text-[11px] sm:text-xs tracking-[0.06em] text-white/75">
                  {data.eyebrow}
                </p>
              )}

              {/* Staggered Pop-Up Mini Cards */}
              <div className={`grid w-full gap-3 sm:gap-3.5 ${deckGridClass}`}>
                {previewItems.map((card, idx) => {
                  const tone = DECK_TONES[idx % DECK_TONES.length]
                  const tilt = DECK_TILTS[idx % DECK_TILTS.length]
                  const cardPhotos = normalizePhotos(card.photos, card.title)
                  const thumb = cardPhotos[0] ?? null

                  return (
                    <button
                      key={card.id || idx}
                      type="button"
                      onClick={() => finishLoading(idx)}
                      style={{ animationDelay: `${70 + idx * 115}ms` }}
                      className={`dossier-card-pop relative flex flex-col overflow-hidden rounded-xl border p-2 text-left shadow-[0_14px_30px_rgba(0,0,0,0.28)] transition-transform duration-150 hover:scale-[1.03] hover:rotate-0 cursor-pointer ${tone.card} ${tilt}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -top-1 left-1/2 h-2.5 w-9 -translate-x-1/2 rotate-2 ${tone.tape}`}
                      />

                      {thumb && (
                        <div
                          className={`mb-2 h-20 sm:h-24 w-full overflow-hidden rounded-lg bg-[#171717]/[0.05] ${
                            thumb.preserveFull
                              ? 'flex items-center justify-center p-1'
                              : ''
                          }`}
                        >
                          <img
                            src={thumb.src}
                            alt={thumb.alt}
                            className={`h-full w-full ${
                              thumb.preserveFull ? 'object-contain' : 'object-cover'
                            }`}
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`truncate rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.06em] ${tone.badge}`}
                        >
                          {card.role || 'Highlight'}
                        </span>
                        <span className="shrink-0 font-mono text-[9px] font-semibold text-[#737373]">
                          0{idx + 1}
                        </span>
                      </div>

                      <p className="mt-1.5 line-clamp-2 font-[family-name:var(--font-display)] text-lg sm:text-xl font-black uppercase leading-[0.98] tracking-tight text-[#171717]">
                        {card.title}
                      </p>
                    </button>
                  )
                })}
              </div>

              {/* Compact Progress Bar */}
              <div className="mt-5 w-full max-w-[240px]">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-white/80">
                  <span>
                    {loadingProgress < 50
                      ? 'Collecting cards...'
                      : loadingProgress < 92
                        ? 'Unfolding stories...'
                        : 'Ready'}
                  </span>
                  <span className="text-[#F5C842]">{loadingProgress}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full border border-white/20 bg-white/10 p-[1px]">
                  <div
                    className="h-full rounded-full bg-[#F5C842] transition-[width] duration-75 ease-out"
                    style={{ width: `${loadingProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {/* Main Sides of Me Card Modal */}
      {phase === 'open' &&
        currentCard &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sides-of-me-card-title"
            className="lightbox-backdrop fixed inset-0 z-[130] flex items-center justify-center bg-[#171717]/75 backdrop-blur-xs p-3 sm:p-6"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeAll()
              }
            }}
          >
            <div className="lightbox-dialog relative flex w-full max-w-[640px] max-h-[85vh] flex-col overflow-hidden rounded-2xl border border-[#171717]/20 bg-[#FAF9F5] shadow-[0_24px_64px_rgba(0,0,0,0.34)]">
              {/* Top warm amber accent strip */}
              <div className="h-1 w-full shrink-0 bg-[#F5C842]" />

              {/* Modal Header */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#171717]/10 bg-white/85 px-4 py-2.5 sm:px-5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-[#E84C88]" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#525252]">
                    {data.buttonLabel || 'Sides of Me'}
                  </span>
                  {hasMultipleCards && (
                    <span className="rounded bg-[#171717]/[0.06] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#525252]">
                      {activeIndex + 1} / {items.length}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeAll}
                  aria-label="Close Sides of Me popup"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:bg-[#171717] hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Single-View Card Body (1. Compact Zoomable Photos -> 2. Title -> 3. Role -> 4. What I Did) */}
              <div
                key={currentCard.id || activeIndex}
                className="flex-1 overflow-y-auto px-4 py-3.5 sm:px-5 sm:py-4 space-y-3"
              >
                {/* 1. Compact Documentation Photos (click any photo to zoom) */}
                {photos.length > 0 && (
                  <div
                    style={{ animationDelay: '30ms' }}
                    className={`dossier-card-pop grid gap-2.5 ${photoGridClass}`}
                  >
                    {photos.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setZoomPhotoIndex(idx)}
                        aria-label={`Zoom photo: ${photo.alt}`}
                        className="group relative overflow-hidden rounded-xl border border-[#171717]/14 bg-white p-1 text-left shadow-[0_2px_8px_rgba(23,23,23,0.05)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#171717]/40 hover:shadow-[0_6px_16px_rgba(23,23,23,0.12)] cursor-zoom-in"
                      >
                        <div
                          className={`relative w-full overflow-hidden rounded-lg bg-[#171717]/[0.04] ${
                            photo.preserveFull
                              ? 'h-48 sm:h-56 p-1.5 flex items-center justify-center'
                              : 'h-24 sm:h-32'
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className={`h-full w-full transition-transform duration-200 group-hover:scale-[1.03] ${
                              photo.preserveFull
                                ? 'object-contain'
                                : 'object-cover'
                            }`}
                          />
                          <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded-md bg-[#171717]/78 px-1.5 py-0.5 font-mono text-[9px] font-medium text-white backdrop-blur-xs transition-colors group-hover:bg-[#171717]">
                            <ZoomIn className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>Zoom</span>
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* 2. Title & 3. Role Label */}
                <div
                  style={{ animationDelay: '90ms' }}
                  className="dossier-card-pop"
                >
                  <h3
                    id="sides-of-me-card-title"
                    className="font-[family-name:var(--font-display)] text-[26px] sm:text-[32px] font-black uppercase leading-[0.96] tracking-tight text-[#171717]"
                  >
                    {currentCard.title}
                  </h3>

                  {currentCard.role && (
                    <div className="mt-1.5">
                      <span className="inline-flex items-center rounded-md border border-[#171717]/15 bg-[#F9DFA0] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#171717]">
                        {currentCard.role}
                      </span>
                    </div>
                  )}
                </div>

                {/* 4. What I Did / Short Description & Highlights */}
                {(currentCard.description ||
                  (currentCard.highlights &&
                    currentCard.highlights.length > 0)) && (
                  <div
                    style={{ animationDelay: '150ms' }}
                    className="dossier-card-pop rounded-xl border border-[#171717]/12 bg-white px-3.5 py-3 sm:px-4 sm:py-3.5 space-y-2.5"
                  >
                    {currentCard.description && (
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#737373]">
                          What I Did
                        </p>
                        <p className="mt-1 text-[13px] sm:text-sm leading-relaxed text-[#262626]">
                          {currentCard.description}
                        </p>
                      </div>
                    )}

                    {currentCard.highlights &&
                      currentCard.highlights.length > 0 && (
                        <div
                          className={
                            currentCard.description
                              ? 'border-t border-dashed border-[#171717]/12 pt-2.5'
                              : ''
                          }
                        >
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#737373]">
                            {currentCard.highlightsHeading || 'Highlights'}
                          </p>
                          <ul className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                            {currentCard.highlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2 text-[13px] leading-snug text-[#262626]"
                              >
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3568E8]"
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>
                )}
              </div>

              {/* Footer Navigation (only when more than 1 card exists) */}
              {hasMultipleCards && (
                <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#171717]/10 bg-white/90 px-4 py-2.5 sm:px-5">
                  <button
                    type="button"
                    onClick={goPreviousCard}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#171717]/15 bg-white px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-white cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Previous</span>
                  </button>

                  <span className="font-mono text-[11px] text-[#525252]">
                    {activeIndex + 1} / {items.length}
                  </span>

                  <button
                    type="button"
                    onClick={goNextCard}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#171717]/15 bg-white px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-white cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}

      {/* Full-Viewport Photo Zoom Lightbox */}
      {zoomedPhoto &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Zoomed photo: ${zoomedPhoto.alt}`}
            className="lightbox-backdrop fixed inset-0 z-[140] flex items-center justify-center bg-[#171717]/88 backdrop-blur-sm p-3 sm:p-6"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setZoomPhotoIndex(null)
              }
            }}
          >
            <div className="lightbox-dialog relative flex max-w-4xl w-full flex-col items-center">
              <div className="mb-2.5 flex w-full items-center justify-between gap-3 text-white">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/80">
                  {photos.length > 1
                    ? `Photo ${zoomPhotoIndex + 1} / ${photos.length}`
                    : 'Photo Preview'}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomPhotoIndex(null)}
                  aria-label="Close zoomed photo"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#171717] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#0f0f0f] p-1.5 sm:p-2 shadow-2xl">
                <img
                  src={zoomedPhoto.src}
                  alt={zoomedPhoto.alt}
                  className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain"
                />

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomPhotoIndex(
                          (prev) => (prev - 1 + photos.length) % photos.length,
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#171717]/75 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#171717] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomPhotoIndex((prev) => (prev + 1) % photos.length)
                      }
                      aria-label="Next photo"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#171717]/75 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#171717] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
