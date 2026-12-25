import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  X,
  ZoomIn,
} from 'lucide-react'
import { Reveal } from './Reveal'

const INITIAL_VISIBLE = 6

const CATEGORY_ORDER = [
  'Certification',
  'Speaker',
  'Committee & Organization',
  'Others',
]

const CATEGORY_STYLES = {
  Certification: {
    badge: 'bg-[#F9DFA0] text-[#171717] border-[#171717]/15',
    tabActive: 'bg-[#F5C842] text-[#171717] border-[#171717]',
    dot: 'bg-[#F5C842]',
  },
  Speaker: {
    badge: 'bg-[#FADCE6] text-[#831843] border-[#F6C0D0]',
    tabActive: 'bg-[#C82E6B] text-white border-[#C82E6B]',
    dot: 'bg-[#C82E6B]',
  },
  'Committee & Organization': {
    badge: 'bg-[#DCE8FC] text-[#1E3A8A] border-[#B8D0F8]',
    tabActive: 'bg-[#2956CC] text-white border-[#2956CC]',
    dot: 'bg-[#2956CC]',
  },
  Others: {
    badge: 'bg-[#D6F0DF] text-[#14532D] border-[#BCE4CA]',
    tabActive: 'bg-[#1E824C] text-white border-[#1E824C]',
    dot: 'bg-[#1E824C]',
  },
}

const DEFAULT_STYLE = CATEGORY_STYLES.Others

export function HallOfCertificates({ data }) {
  const items = (data?.items ?? []).filter((item) => item && item.image)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null)

  const configuredCategories =
    Array.isArray(data?.categories) && data.categories.length > 0
      ? data.categories
      : CATEGORY_ORDER

  // Hide categories that have no entries
  const availableCategories = configuredCategories.filter((cat) =>
    items.some((item) => item.category === cat),
  )

  const filteredItems =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory)

  const visibleItems = showAll
    ? filteredItems
    : filteredItems.slice(0, INITIAL_VISIBLE)

  const hasMore = filteredItems.length > INITIAL_VISIBLE
  const remainingCount = filteredItems.length - INITIAL_VISIBLE
  const activeItem =
    activeLightboxIndex !== null
      ? filteredItems[activeLightboxIndex] ?? null
      : null

  useEffect(() => {
    setShowAll(false)
    setActiveLightboxIndex(null)
  }, [selectedCategory])

  useEffect(() => {
    if (activeLightboxIndex === null) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveLightboxIndex(null)
      } else if (filteredItems.length > 1 && event.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) => (prev + 1) % filteredItems.length)
      } else if (filteredItems.length > 1 && event.key === 'ArrowLeft') {
        setActiveLightboxIndex(
          (prev) => (prev - 1 + filteredItems.length) % filteredItems.length,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeLightboxIndex, filteredItems.length])

  return (
    <section id="certificates" className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          {/* Section Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-4xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-5xl">
                {data?.heading || 'Hall of Certificates'}
              </h2>
              {data?.subtitle && (
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#525252]">
                  {data.subtitle}
                </p>
              )}
            </div>

            {items.length > 0 && (
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#525252]">
                {filteredItems.length}{' '}
                {filteredItems.length === 1 ? 'Certificate' : 'Certificates'}
              </p>
            )}
          </div>

          {/* Interactive Category Filters (hide empty categories) */}
          {items.length > 0 && availableCategories.length > 0 && (
            <div
              role="tablist"
              aria-label="Filter certificates by category"
              className="mt-6 flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                onClick={() => setSelectedCategory('All')}
                className={`cursor-pointer rounded-[2px] border px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                  selectedCategory === 'All'
                    ? 'border-[#171717] bg-[#171717] text-[#FAF9F5]'
                    : 'border-[#171717]/20 bg-white text-[#525252] hover:border-[#171717] hover:text-[#171717]'
                }`}
              >
                All ({items.length})
              </button>

              {availableCategories.map((category) => {
                const count = items.filter(
                  (item) => item.category === category,
                ).length
                const style = CATEGORY_STYLES[category] || DEFAULT_STYLE
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer rounded-[2px] border px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                      isActive
                        ? style.tabActive
                        : 'border-[#171717]/20 bg-white text-[#525252] hover:border-[#171717] hover:text-[#171717]'
                    }`}
                  >
                    {category} ({count})
                  </button>
                )
              })}
            </div>
          )}

          {/* Certificates Grid or Placeholder */}
          {items.length === 0 ? (
            <div className="mt-8 flex flex-col items-center justify-center rounded-sm border border-dashed border-[#171717]/20 bg-white/80 px-6 py-12 text-center">
              <Award
                className="h-7 w-7 text-[#737373]"
                aria-hidden="true"
              />
              <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#525252]">
                {data?.emptyPlaceholder || 'Certificate coming soon'}
              </p>
            </div>
          ) : (
            <>
              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleItems.map((cert, idx) => {
                  const style = CATEGORY_STYLES[cert.category] || DEFAULT_STYLE
                  return (
                    <button
                      key={cert.id || `${cert.image}-${idx}`}
                      type="button"
                      onClick={() => setActiveLightboxIndex(idx)}
                      aria-label={`Inspect certificate: ${cert.title}`}
                      className="sticker-card group flex flex-col overflow-hidden rounded-sm border border-[#171717]/15 bg-white text-left shadow-[0_6px_18px_rgba(23,23,23,0.05)] hover:border-[#171717]/35 hover:shadow-[0_12px_28px_rgba(23,23,23,0.1)] cursor-zoom-in"
                    >
                      {/* Uncropped Certificate Preview */}
                      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden border-b border-[#171717]/10 bg-[#F5F3EC] p-2.5">
                        <img
                          src={cert.image}
                          alt={cert.alt || cert.title}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#171717]/78 px-1.5 py-0.5 font-mono text-[9px] font-medium text-white backdrop-blur-xs transition-colors group-hover:bg-[#171717]">
                          <ZoomIn className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>Zoom</span>
                        </span>
                      </div>

                      {/* Card Details: Category + Year -> Title -> Issuer */}
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-center justify-between gap-2">
                          {cert.category && (
                            <span
                              className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${style.badge}`}
                            >
                              {cert.category}
                            </span>
                          )}
                          {cert.year && (
                            <span className="shrink-0 font-mono text-[11px] font-semibold text-[#525252]">
                              {cert.year}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2.5 font-display text-2xl font-black uppercase leading-[1.02] tracking-tight text-[#171717]">
                          {cert.title}
                        </h3>

                        {cert.issuer && (
                          <p className="mt-auto pt-2.5 font-mono text-[11px] leading-snug text-[#525252]">
                            {cert.issuer}
                          </p>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Show More / Show Less Button when > 6 items */}
              {hasMore && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAll((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#171717]/20 bg-white px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#171717] shadow-[0_3px_0_rgba(23,23,23,0.85)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F9DFA0] hover:shadow-[0_4px_0_rgba(23,23,23,0.95)] active:translate-y-0 active:shadow-[0_1px_0_rgba(23,23,23,0.95)] cursor-pointer"
                  >
                    {showAll ? (
                      <>
                        <span>Show Less</span>
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>Show More ({remainingCount})</span>
                        <ChevronDown
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </Reveal>
      </div>

      {/* Full-Viewport Certificate Zoom Lightbox */}
      {activeItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-lightbox-title"
            className="lightbox-backdrop fixed inset-0 z-[135] flex items-center justify-center bg-[#171717]/86 backdrop-blur-sm p-3 sm:p-6"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setActiveLightboxIndex(null)
              }
            }}
          >
            <div className="lightbox-dialog relative flex w-full max-w-4xl flex-col items-center">
              {/* Top Bar */}
              <div className="mb-2.5 flex w-full items-center justify-between gap-3 text-white">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/80">
                    {activeLightboxIndex + 1} / {filteredItems.length}
                  </span>
                  {activeItem.category && (
                    <span className="rounded bg-white/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                      {activeItem.category}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveLightboxIndex(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#171717] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Certificate Image Frame */}
              <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#0f0f0f] p-2 sm:p-3 shadow-2xl">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt || activeItem.title}
                  className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveLightboxIndex(
                          (prev) =>
                            (prev - 1 + filteredItems.length) %
                            filteredItems.length,
                        )
                      }
                      aria-label="Previous certificate"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#171717]/75 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#171717] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveLightboxIndex(
                          (prev) => (prev + 1) % filteredItems.length,
                        )
                      }
                      aria-label="Next certificate"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#171717]/75 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#171717] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Footer */}
              <div className="mt-3 w-full rounded-lg border border-white/15 bg-white/10 px-4 py-2.5 text-left text-white backdrop-blur-xs">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3
                    id="certificate-lightbox-title"
                    className="font-display text-xl sm:text-2xl font-black uppercase leading-tight tracking-tight text-white"
                  >
                    {activeItem.title}
                  </h3>
                  {activeItem.year && (
                    <span className="font-mono text-xs font-semibold text-[#F5C842]">
                      {activeItem.year}
                    </span>
                  )}
                </div>
                {activeItem.issuer && (
                  <p className="mt-0.5 font-mono text-[11px] text-white/80">
                    {activeItem.issuer}
                  </p>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}
