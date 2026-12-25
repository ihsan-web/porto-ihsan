import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'

const METRIC_COLORS = {
  blue: 'bg-[#DCE8FC] text-[#171717] border-[#B8D0F8]',
  amber: 'bg-[#FCECC2] text-[#171717] border-[#F9DFA0]',
  mint: 'bg-[#D6F0DF] text-[#171717] border-[#BCE4CA]',
  pink: 'bg-[#FADCE6] text-[#171717] border-[#F6C0D0]',
}

const HIGHLIGHT_STYLES = {
  blue: {
    card: 'bg-[#DCE8FC] border-[#B8D0F8]',
    label: 'text-[#1E3A8A]/85',
  },
  amber: {
    card: 'bg-[#FCECC2] border-[#F9DFA0]',
    label: 'text-[#78490A]/85',
  },
  mint: {
    card: 'bg-[#D6F0DF] border-[#BCE4CA]',
    label: 'text-[#14532D]/85',
  },
  pink: {
    card: 'bg-[#FADCE6] border-[#F6C0D0]',
    label: 'text-[#831843]/85',
  },
}

const ACCENT_CYCLE = ['blue', 'amber', 'mint', 'pink']

const BOOTCAMP_ACCENTS = {
  emerald: {
    topBar: 'bg-[#1E824C]',
    ring: 'ring-[#1E824C]',
    pill: 'bg-[#D6F0DF] text-[#14532D]',
  },
  cobalt: {
    topBar: 'bg-[#2956CC]',
    ring: 'ring-[#2956CC]',
    pill: 'bg-[#DCE8FC] text-[#1E3A8A]',
  },
  amber: {
    topBar: 'bg-[#F5C842]',
    ring: 'ring-[#D4A017]',
    pill: 'bg-[#FCECC2] text-[#78490A]',
  },
  rose: {
    topBar: 'bg-[#C82E6B]',
    ring: 'ring-[#C82E6B]',
    pill: 'bg-[#FADCE6] text-[#831843]',
  },
  charcoal: {
    topBar: 'bg-[#171717]',
    ring: 'ring-[#171717]',
    pill: 'bg-[#171717] text-[#FAF9F5]',
  },
}

const PIC_STYLES = {
  PM: 'bg-[#B91C1C] text-white',
  GD: 'bg-[#2563EB] text-white',
  SMM: 'bg-[#0F766E] text-white',
  CD: 'bg-[#6D28D9] text-white',
}

const STATUS_STYLES = {
  Done: 'bg-[#D6F0DF] text-[#14532D] border-[#BCE4CA]',
  'On Progress': 'bg-[#FCECC2] text-[#78490A] border-[#F9DFA0]',
}

const STEP_BADGE_COLORS = [
  'bg-[#171717] text-[#FAF9F5]',
  'bg-[#F5C842] text-[#171717]',
  'bg-[#2956CC] text-white',
  'bg-[#1E824C] text-white',
  'bg-[#C82E6B] text-white',
  'bg-[#171717] text-[#FAF9F5]',
]

function hasText(value) {
  if (typeof value !== 'string') return false
  const trimmed = value.trim()
  return trimmed.length > 0 && trimmed.toUpperCase() !== '[ISI]'
}

function PopBlock({
  children,
  ready = true,
  delay = 0,
  immediate = false,
  className = '',
  id,
}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(immediate)

  useEffect(() => {
    if (immediate) {
      setInView(true)
      return
    }
    const node = ref.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [immediate])

  const popped = ready && inView

  return (
    <div
      id={id}
      ref={ref}
      data-popped={popped}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`pop-block ${className}`}
    >
      {children}
    </div>
  )
}

export function DetailView({
  item,
  items,
  backLabel,
  kindLabel,
  onBack,
  onSelect,
  contact,
  ownerName,
  revealReady = true,
}) {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [activeStep, setActiveStep] = useState(0)
  const [focusedBootcamp, setFocusedBootcamp] = useState(null)
  const [focusedModule, setFocusedModule] = useState(null)
  const [integrationFilter, setIntegrationFilter] = useState('ALL')
  const [picFilter, setPicFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const details = item.details || {}
  const gallery = Array.isArray(item.gallery)
    ? item.gallery.filter((img) => hasText(img?.src))
    : []
  const currentIndex = items.findIndex((entry) => entry.id === item.id)
  const prevItem = currentIndex > 0 ? items[currentIndex - 1] : null
  const nextItem =
    currentIndex >= 0 && currentIndex < items.length - 1
      ? items[currentIndex + 1]
      : null

  // Reset per-item interactive state when switching items
  useEffect(() => {
    setLightboxIndex(null)
    setZoom(1)
    setActiveStep(0)
    setFocusedBootcamp(null)
    setFocusedModule(null)
    setIntegrationFilter('ALL')
    setPicFilter('ALL')
    setStatusFilter('ALL')
  }, [item.id])

  // Reset zoom when switching images inside lightbox
  useEffect(() => {
    setZoom(1)
  }, [lightboxIndex])

  // Keyboard controls for gallery lightbox
  useEffect(() => {
    if (lightboxIndex === null) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null)
      } else if (event.key === 'ArrowRight' && gallery.length > 1) {
        setLightboxIndex((idx) => (idx + 1) % gallery.length)
      } else if (event.key === 'ArrowLeft' && gallery.length > 1) {
        setLightboxIndex((idx) => (idx - 1 + gallery.length) % gallery.length)
      } else if (event.key === '+' || event.key === '=') {
        setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))
      } else if (event.key === '-') {
        setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))
      } else if (event.key === '0') {
        setZoom(1)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxIndex, gallery.length])

  // Build Wayline-style pastel metadata cards from available fields only
  const metaCards = [
    item.role && {
      label: 'Role',
      value: item.role,
      bg: 'bg-[#DCE8FC]',
      labelColor: 'text-[#1E3A8A]/80',
    },
    item.period && {
      label: 'Timeline',
      value: item.period,
      bg: 'bg-[#FCECC2]',
      labelColor: 'text-[#78490A]/80',
    },
    item.organization && {
      label: 'Organization',
      value: item.organization,
      bg: 'bg-[#D6F0DF]',
      labelColor: 'text-[#14532D]/80',
    },
    (hasText(details.team) || item.program || item.badge) && {
      label: hasText(details.team)
        ? 'Team'
        : item.program
          ? 'Key Initiative'
          : 'Status',
      value: hasText(details.team) ? details.team : item.program || item.badge,
      bg: 'bg-[#FADCE6]',
      labelColor: 'text-[#831843]/80',
    },
  ].filter(Boolean)

  const title = item.title || item.role
  const eyebrowParts = [
    item.number ? `${kindLabel} ${item.number}` : null,
    item.organization || null,
    item.period || null,
  ].filter(Boolean)

  const hasHighlights =
    Array.isArray(details.highlights) && details.highlights.length > 0
  const hasProgramsMonitored =
    Array.isArray(details.programsMonitored) &&
    details.programsMonitored.length > 0
  const hasModules =
    Array.isArray(details.modules) && details.modules.length > 0
  const hasSubEvents =
    Array.isArray(details.subEvents) && details.subEvents.length > 0
  const eventFlowSteps = Array.isArray(details.eventFlow)
    ? details.eventFlow
        .map((step) =>
          typeof step === 'string'
            ? { title: step, detail: '' }
            : { title: step?.title || '', detail: step?.detail || '' },
        )
        .filter((step) => hasText(step.title))
    : []
  const hasEventFlow = eventFlowSteps.length > 0
  const visibleDivisions = Array.isArray(details.divisions)
    ? details.divisions.filter((div) => hasText(div?.name))
    : []
  const hasDivisions = visibleDivisions.length > 0
  const hasFunnel = Boolean(
    details.funnel &&
      Array.isArray(details.funnel.stages) &&
      details.funnel.stages.length > 0,
  )
  const integrationFlows = Array.isArray(details.integrationMap)
    ? details.integrationMap.filter(
        (flow) =>
          hasText(flow?.from) && hasText(flow?.to) && hasText(flow?.data),
      )
    : []
  const hasIntegrationMap = integrationFlows.length > 0
  const integrationModules = Array.from(
    new Set(integrationFlows.flatMap((flow) => [flow.from, flow.to])),
  )
  const visibleIntegrationFlows =
    integrationFilter === 'ALL'
      ? integrationFlows
      : integrationFlows.filter(
          (flow) =>
            flow.from === integrationFilter || flow.to === integrationFilter,
        )
  const visibleProductThinking = Array.isArray(details.productThinking)
    ? details.productThinking.filter((entry) => hasText(entry?.text))
    : []
  const hasProductThinking = visibleProductThinking.length > 0
  const visibleUserResearch = Array.isArray(details.userResearch)
    ? details.userResearch.filter((entry) => hasText(entry?.value))
    : []
  const hasUserResearch = visibleUserResearch.length > 0
  const hasBeforeAfter = Boolean(
    details.beforeAfter &&
      Array.isArray(details.beforeAfter.items) &&
      details.beforeAfter.items.length > 0,
  )
  const hasApproach =
    Array.isArray(details.approach) && details.approach.length > 0
  const hasMonitoring = Boolean(details.monitoring)
  const hasTargetMarket = hasText(details.targetMarket)
  const hasChallengesDecisions = hasText(details.challengesDecisions)
  const hasLessonsLearned = hasText(details.lessonsLearned)

  const hasRichStructure = Boolean(
    hasText(details.overview) ||
      hasText(details.problem) ||
      hasText(details.myRole) ||
      hasProgramsMonitored ||
      hasModules ||
      hasSubEvents ||
      hasEventFlow ||
      hasDivisions ||
      hasIntegrationMap ||
      hasProductThinking ||
      hasUserResearch ||
      hasBeforeAfter ||
      hasApproach ||
      hasMonitoring ||
      hasFunnel ||
      hasTargetMarket ||
      hasChallengesDecisions ||
      hasLessonsLearned,
  )

  const hasMetrics =
    Array.isArray(details.metrics) && details.metrics.length > 0
  const hasSections =
    Array.isArray(details.sections) && details.sections.length > 0
  const hasTools = Array.isArray(details.tools) && details.tools.length > 0
  const hasLinks = Array.isArray(details.links) && details.links.length > 0
  const hasGallery = gallery.length > 0
  const activeLightboxImage =
    lightboxIndex !== null ? gallery[lightboxIndex] : null

  // Build Quick-Jump section pills dynamically from existing sections
  const quickJumpSections = [
    (hasText(details.overview) || hasText(details.problem)) && {
      id: 'detail-overview',
      label: 'Overview',
    },
    hasProgramsMonitored && {
      id: 'detail-programs',
      label: 'Programs',
    },
    hasModules && {
      id: 'detail-modules',
      label: 'Modules',
    },
    hasSubEvents && {
      id: 'detail-subevents',
      label: 'Sub-Events',
    },
    hasIntegrationMap && {
      id: 'detail-integration',
      label: 'Integration Map',
    },
    hasProductThinking && {
      id: 'detail-thinking',
      label: details.productThinkingHeading || 'Product Thinking',
    },
    hasEventFlow && {
      id: 'detail-event-flow',
      label: details.flowHeading || 'Event Flow',
    },
    hasDivisions && {
      id: 'detail-divisions',
      label: 'Divisions',
    },
    hasUserResearch && {
      id: 'detail-research',
      label: 'User Research',
    },
    hasBeforeAfter && {
      id: 'detail-before-after',
      label: 'Before vs After',
    },
    hasApproach && {
      id: 'detail-approach',
      label: details.approachHeading || 'My Approach',
    },
    hasText(details.myRole) && {
      id: 'detail-role',
      label: 'My Role',
    },
    hasTargetMarket && {
      id: 'detail-target-market',
      label: 'Target Market',
    },
    hasMonitoring && {
      id: 'detail-monitoring',
      label: details.monitoring?.heading || 'Monitoring',
    },
    (hasFunnel ||
      hasText(details.outcome) ||
      (!hasHighlights && item.outcome)) && {
      id: 'detail-outcome',
      label: 'Outcome',
    },
    hasGallery && {
      id: 'detail-gallery',
      label: 'Gallery',
    },
  ].filter(Boolean)

  // Live filtered tracker rows for Monitoring dashboard
  const trackerRows = details.monitoring?.tracker?.rows || []
  const availableStatuses = Array.from(
    new Set(trackerRows.map((row) => row.status).filter(Boolean)),
  )
  const hasBlankStatus = trackerRows.some((row) => !row.status)

  const filteredTrackerRows = trackerRows.filter((row) => {
    const picMatch = picFilter === 'ALL' || row.pic === picFilter
    const statusMatch =
      statusFilter === 'ALL' ||
      (statusFilter === 'UNSET' ? !row.status : row.status === statusFilter)
    return picMatch && statusMatch
  })

  const scrollToDetailSection = (id) => {
    const node = document.getElementById(id)
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <article key={item.id}>
      {/* Top Action Bar: Back + Prev/Next */}
      <PopBlock ready={revealReady} immediate delay={40}>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/12 pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#171717]/25 bg-white px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#171717] shadow-[2px_2px_0_rgba(23,23,23,0.08)] transition-all hover:-translate-y-0.5 hover:border-[#171717] hover:bg-[#F5C842] active:translate-y-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {backLabel}
          </button>

          <div className="flex items-center gap-2">
            {prevItem && (
              <button
                type="button"
                onClick={() => onSelect(prevItem.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#171717]/15 bg-white/90 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#262626] transition-all hover:-translate-y-px hover:border-[#171717] hover:bg-white"
              >
                <ArrowLeft className="h-3 w-3" />
                Prev
              </button>
            )}
            {nextItem && (
              <button
                type="button"
                onClick={() => onSelect(nextItem.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#171717]/15 bg-white/90 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#262626] transition-all hover:-translate-y-px hover:border-[#171717] hover:bg-white"
              >
                Next
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      </PopBlock>

      {/* Wayline-Inspired Header: Title + Summary (Left) & 2x2 Pastel Sticky Cards (Right) */}
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <PopBlock ready={revealReady} immediate delay={110}>
          {eyebrowParts.length > 0 && (
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#525252]">
              {eyebrowParts.join(' · ')}
            </p>
          )}

          <h1 className="font-display text-5xl font-black uppercase leading-[0.94] tracking-tight text-[#171717] sm:text-6xl">
            {title}
          </h1>

          {(item.badge ||
            hasText(details.subtitleBadge) ||
            hasText(details.team) ||
            hasText(details.summaryTag)) && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {item.badge && (
                <span className="inline-flex items-center rounded-[2px] border border-[#171717]/15 bg-[#FCECC2] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                  {item.badge}
                </span>
              )}
              {hasText(details.subtitleBadge) && (
                <span className="inline-flex items-center rounded-[2px] bg-[#F5C842] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                  {details.subtitleBadge}
                </span>
              )}
              {!hasHighlights && hasText(details.team) && (
                <span className="inline-flex items-center rounded-[2px] border border-[#171717]/15 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                  Team: {details.team}
                </span>
              )}
              {hasText(details.summaryTag) && (
                <span className="inline-flex items-center rounded-[2px] bg-[#F5C842] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                  {details.summaryTag}
                </span>
              )}
            </div>
          )}

          {!hasRichStructure && item.problemOrGoal && (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#262626] sm:text-lg">
              {item.problemOrGoal}
            </p>
          )}

          {hasTools && (
            <div className="mt-5 flex flex-wrap gap-2">
              {details.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-[2px] border border-[#171717]/15 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#262626]"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}
        </PopBlock>

        {/* 2x2 Pastel Taped Metadata Grid with staggered pop-in */}
        {metaCards.length > 0 && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {metaCards.map((card, idx) => (
              <PopBlock
                key={card.label}
                ready={revealReady}
                immediate
                delay={170 + idx * 70}
              >
                <div
                  className={`sticker-card relative h-full rounded-[2px] p-4 shadow-[0_4px_14px_rgba(23,23,23,0.06)] hover:shadow-[0_8px_20px_rgba(23,23,23,0.1)] ${card.bg} ${
                    idx % 2 === 0 ? '-rotate-[0.6deg]' : 'rotate-[0.6deg]'
                  }`}
                >
                  <span
                    className={`block font-mono text-[10px] font-semibold uppercase tracking-wider ${card.labelColor}`}
                  >
                    {card.label}
                  </span>
                  <p className="mt-1.5 text-sm font-bold leading-snug text-[#171717]">
                    {card.value}
                  </p>
                </div>
              </PopBlock>
            ))}
          </div>
        )}
      </div>

      {/* 3 Parallel Highlight Stat Cards right below header (staggered pop-in) */}
      {hasHighlights && (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {details.highlights.map((card, idx) => {
            const tone =
              HIGHLIGHT_STYLES[card.color] ||
              HIGHLIGHT_STYLES[ACCENT_CYCLE[idx % ACCENT_CYCLE.length]]
            return (
              <PopBlock
                key={`${card.label}-${idx}`}
                ready={revealReady}
                immediate
                delay={260 + idx * 85}
              >
                <div
                  className={`sticker-card relative h-full rounded-[2px] border p-5 shadow-[0_5px_16px_rgba(23,23,23,0.05)] hover:shadow-[0_10px_22px_rgba(23,23,23,0.09)] ${tone.card}`}
                >
                  <span
                    className={`block font-mono text-[11px] font-semibold uppercase tracking-wider ${tone.label}`}
                  >
                    {card.label}
                  </span>
                  <p className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-[2.15rem]">
                    {card.value}
                  </p>
                  {hasText(card.subtext) && (
                    <p className="mt-2 font-mono text-xs text-[#262626]">
                      {card.subtext}
                    </p>
                  )}
                </div>
              </PopBlock>
            )
          })}
        </div>
      )}

      {/* Interactive Quick-Jump Section Pills */}
      {quickJumpSections.length >= 2 && (
        <PopBlock ready={revealReady} immediate delay={420}>
          <nav
            aria-label="Case study sections"
            className="mt-7 flex flex-wrap items-center gap-2 rounded-sm border border-[#171717]/10 bg-white/80 px-3.5 py-2.5"
          >
            <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
              Jump to:
            </span>
            {quickJumpSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToDetailSection(sec.id)}
                className="cursor-pointer rounded-[2px] border border-[#171717]/15 bg-[#FAF9F5] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#262626] transition-all hover:-translate-y-px hover:border-[#171717] hover:bg-[#F5C842] hover:text-[#171717]"
              >
                {sec.label}
              </button>
            ))}
          </nav>
        </PopBlock>
      )}

      {/* Optional Full-Width Cover Image */}
      {details.coverImage?.src && (
        <figure className="mt-9 overflow-hidden rounded-sm border border-[#171717]/12 bg-white p-2.5 shadow-[0_8px_24px_rgba(23,23,23,0.07)]">
          <img
            src={details.coverImage.src}
            alt={details.coverImage.alt || title}
            className="max-h-[460px] w-full rounded-[2px] object-cover"
          />
          {details.coverImage.caption && (
            <figcaption className="mt-2.5 px-1 font-mono text-xs text-[#525252]">
              {details.coverImage.caption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Main Content Dossier Sheet */}
      <div className="mt-9 space-y-6">
        {hasRichStructure ? (
          <>
            {/* Overview + Problem */}
            {(hasText(details.overview) || hasText(details.problem)) && (
              <div
                id="detail-overview"
                className="grid scroll-mt-20 gap-5 md:grid-cols-2"
              >
                {hasText(details.overview) && (
                  <PopBlock ready={revealReady} delay={60}>
                    <div className="sticker-card relative h-full rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_4px_16px_rgba(23,23,23,0.04)] hover:shadow-[0_8px_22px_rgba(23,23,23,0.08)]">
                      <span className="inline-block rounded-[2px] bg-[#DCE8FC] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A]">
                        Overview
                      </span>
                      <p className="mt-3.5 text-sm leading-[1.85] text-[#1F1F1F] sm:text-[15px]">
                        {details.overview}
                      </p>
                    </div>
                  </PopBlock>
                )}

                {hasText(details.problem) && (
                  <PopBlock ready={revealReady} delay={150}>
                    <div className="sticker-card relative h-full rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_4px_16px_rgba(23,23,23,0.04)] hover:shadow-[0_8px_22px_rgba(23,23,23,0.08)]">
                      <span className="inline-block rounded-[2px] bg-[#FCECC2] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#78490A]">
                        {details.problemHeading || 'Problem'}
                      </span>
                      <p className="mt-3.5 text-sm leading-[1.85] text-[#1F1F1F] sm:text-[15px]">
                        {details.problem}
                      </p>
                    </div>
                  </PopBlock>
                )}
              </div>
            )}

            {/* Modules Grid (e.g. 5 Integrated Enterprise System modules) */}
            {hasModules && (
              <PopBlock
                id="detail-modules"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="relative rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_6px_20px_rgba(23,23,23,0.05)] sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-8 h-4 w-16 rotate-1 bg-[#F9DFA0]/85"
                />
                <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-[2px] bg-[#F5C842] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                      System Scope
                    </span>
                    <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                      Modules
                    </h2>
                  </div>
                  <span className="rounded-[2px] bg-[#F5F3EC] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#262626]">
                    {details.modules.length} Modules
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {details.modules.map((mod, mIdx) => {
                    const accent =
                      BOOTCAMP_ACCENTS[mod.accent] || BOOTCAMP_ACCENTS.amber
                    const isFocused = focusedModule === mod.id
                    return (
                      <button
                        key={mod.id || `${mod.name}-${mIdx}`}
                        type="button"
                        onClick={() =>
                          setFocusedModule((cur) =>
                            cur === mod.id ? null : mod.id,
                          )
                        }
                        aria-pressed={isFocused}
                        className={`flex cursor-pointer flex-col overflow-hidden rounded-[2px] border text-left transition-all duration-200 ${
                          isFocused
                            ? `border-[#171717] bg-white shadow-[4px_4px_0_#171717] -translate-y-0.5 ring-1 ${accent.ring}`
                            : 'border-[#171717]/15 bg-[#FAF9F5]/85 shadow-[0_3px_12px_rgba(23,23,23,0.04)] hover:-translate-y-0.5 hover:border-[#171717]/35 hover:bg-white'
                        }`}
                      >
                        <div className={`h-1.5 w-full ${accent.topBar}`} />
                        <div className="flex flex-1 flex-col p-4 sm:p-5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                              Module {mod.number || String(mIdx + 1).padStart(2, '0')}
                            </span>
                            {hasText(mod.featureCount) && (
                              <span
                                className={`rounded-[2px] px-2 py-0.5 font-mono text-[10px] font-semibold ${accent.pill}`}
                              >
                                {mod.featureCount}
                              </span>
                            )}
                          </div>

                          <h3 className="mt-2.5 font-display text-2xl font-black uppercase leading-tight tracking-tight text-[#171717]">
                            {mod.name}
                          </h3>

                          {hasText(mod.description) && (
                            <p className="mt-2.5 text-sm leading-relaxed text-[#262626]">
                              {mod.description}
                            </p>
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
                </div>
              </PopBlock>
            )}

            {/* Integration Map Visual Diagram (automatically hidden while empty) */}
            {hasIntegrationMap && (
              <PopBlock
                id="detail-integration"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="relative rounded-sm border border-[#171717]/15 bg-white/95 p-6 shadow-[0_8px_24px_rgba(23,23,23,0.06)] sm:p-8">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-[#171717]/10 pb-4">
                  <div>
                    <span className="inline-block rounded-[2px] bg-[#DCE8FC] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A]">
                      Data Flow
                    </span>
                    <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                      Integration Map
                    </h2>
                  </div>

                  {integrationModules.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setIntegrationFilter('ALL')}
                        aria-pressed={integrationFilter === 'ALL'}
                        className={`cursor-pointer rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase transition-all ${
                          integrationFilter === 'ALL'
                            ? 'border-[#171717] bg-[#171717] text-[#FAF9F5]'
                            : 'border-[#171717]/20 bg-white text-[#525252] hover:border-[#171717]'
                        }`}
                      >
                        All ({integrationFlows.length})
                      </button>
                      {integrationModules.map((modName) => (
                        <button
                          key={modName}
                          type="button"
                          onClick={() =>
                            setIntegrationFilter((cur) =>
                              cur === modName ? 'ALL' : modName,
                            )
                          }
                          aria-pressed={integrationFilter === modName}
                          className={`cursor-pointer rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase transition-all ${
                            integrationFilter === modName
                              ? 'border-[#2956CC] bg-[#2956CC] text-white'
                              : 'border-[#171717]/20 bg-white text-[#262626] hover:border-[#171717]'
                          }`}
                        >
                          {modName}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  {visibleIntegrationFlows.map((flow, fIdx) => (
                    <div
                      key={`${flow.from}-${flow.to}-${fIdx}`}
                      className="grid items-center gap-3 rounded-[2px] border border-[#171717]/12 bg-[#FAF9F5]/85 p-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)_auto_minmax(0,1fr)]"
                    >
                      <div className="rounded-[2px] border border-[#171717]/15 bg-white px-3 py-2 font-mono text-xs font-bold uppercase text-[#171717]">
                        {flow.from}
                      </div>
                      <ArrowRight className="hidden h-4 w-4 text-[#2956CC] sm:block" />
                      <div className="rounded-[2px] bg-[#FCECC2] px-3 py-2 text-center text-xs font-semibold text-[#171717]">
                        {flow.data}
                      </div>
                      <ArrowRight className="hidden h-4 w-4 text-[#2956CC] sm:block" />
                      <div className="rounded-[2px] border border-[#171717]/15 bg-[#DCE8FC] px-3 py-2 font-mono text-xs font-bold uppercase text-[#1E3A8A]">
                        {flow.to}
                      </div>
                    </div>
                  ))}
                </div>
                </div>
              </PopBlock>
            )}

            {/* Programs I Monitored */}
            {hasProgramsMonitored && (
              <PopBlock
                id="detail-programs"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="relative rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_4px_16px_rgba(23,23,23,0.04)] sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-8 h-4 w-16 rotate-1 bg-[#B8D0F8]/80"
                />
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-3xl font-black uppercase tracking-tight text-[#171717] sm:text-4xl">
                    Programs I Monitored
                  </h2>
                  <span className="rounded-[2px] bg-[#F5F3EC] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#262626]">
                    {details.programsMonitored.length} Programs
                  </span>
                </div>

                <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {details.programsMonitored.map((program, pIdx) => (
                    <li
                      key={`${program}-${pIdx}`}
                      className="sticker-card flex items-center gap-3 rounded-[2px] border border-[#171717]/10 bg-[#FAF9F5]/85 px-3.5 py-2.5 text-sm font-semibold text-[#171717] hover:border-[#171717]/30 hover:bg-[#FCECC2]/40"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[#171717] font-mono text-[10px] font-bold text-[#FAF9F5]">
                        {String(pIdx + 1).padStart(2, '0')}
                      </span>
                      <span>{program}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </PopBlock>
            )}

            {/* Sub-Events (e.g. 3 cards for Career Compass Expo) */}
            {hasSubEvents && (
              <PopBlock
                id="detail-subevents"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="relative rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_6px_20px_rgba(23,23,23,0.05)] sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-8 h-4 w-16 rotate-1 bg-[#BCE4CA]/85"
                />
                <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-[2px] bg-[#FCECC2] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#78490A]">
                      Program Format
                    </span>
                    <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                      Sub-Events
                    </h2>
                  </div>
                  <span className="rounded-[2px] bg-[#F5F3EC] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#262626]">
                    {details.subEvents.length} Tracks
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {details.subEvents.map((sub, sIdx) => {
                    const accent =
                      BOOTCAMP_ACCENTS[sub.accent] || BOOTCAMP_ACCENTS.amber
                    return (
                      <div
                        key={sub.id || `${sub.name}-${sIdx}`}
                        className="sticker-card flex flex-col overflow-hidden rounded-[2px] border border-[#171717]/15 bg-[#FAF9F5]/85 shadow-[0_4px_14px_rgba(23,23,23,0.04)] hover:border-[#171717]/35 hover:bg-white"
                      >
                        <div className={`h-1.5 w-full ${accent.topBar}`} />
                        <div className="p-5">
                          <span
                            className={`inline-block rounded-[2px] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${accent.pill}`}
                          >
                            Track {sub.number || String(sIdx + 1).padStart(2, '0')}
                          </span>
                          <h3 className="mt-3 font-display text-2xl font-black uppercase leading-tight tracking-tight text-[#171717] sm:text-3xl">
                            {sub.name}
                          </h3>
                        </div>
                      </div>
                    )
                  })}
                </div>
                </div>
              </PopBlock>
            )}

            {/* Product Thinking / Product Decisions (2 or 3 cards) */}
            {hasProductThinking && (
              <PopBlock
                id="detail-thinking"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_6px_20px_rgba(23,23,23,0.05)] sm:p-7">
                <div className="mb-5">
                  <span className="inline-block rounded-[2px] bg-[#F5C842] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                    {details.productThinkingEyebrow || 'Framing'}
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                    {details.productThinkingHeading || 'Product Thinking'}
                  </h2>
                </div>

                <div
                  className={`grid gap-4 ${
                    visibleProductThinking.length === 1
                      ? 'grid-cols-1'
                      : visibleProductThinking.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-3'
                  }`}
                >
                  {visibleProductThinking.map((card, idx) => {
                    const tone =
                      HIGHLIGHT_STYLES[card.color] ||
                      HIGHLIGHT_STYLES[ACCENT_CYCLE[idx % ACCENT_CYCLE.length]]
                    return (
                      <div
                        key={`${card.label}-${idx}`}
                        className={`sticker-card rounded-[2px] border p-5 hover:shadow-[0_8px_18px_rgba(23,23,23,0.08)] ${tone.card}`}
                      >
                        <span
                          className={`block font-mono text-[11px] font-semibold uppercase tracking-wider ${tone.label}`}
                        >
                          {card.label}
                        </span>
                        <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#171717] sm:text-[15px]">
                          {card.text}
                        </p>
                      </div>
                    )
                  })}
                </div>
                </div>
              </PopBlock>
            )}

            {/* Event Flow / Alignment Flow (horizontal on desktop, vertical on mobile; hidden while empty) */}
            {hasEventFlow && (
              <PopBlock
                id="detail-event-flow"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="relative rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_6px_20px_rgba(23,23,23,0.05)] sm:p-7">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-[2px] bg-[#DCE8FC] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A]">
                      {details.flowEyebrow || 'Participant Journey'}
                    </span>
                    <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                      {details.flowHeading || 'Event Flow'}
                    </h2>
                  </div>
                  <span className="rounded-[2px] bg-[#F5F3EC] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#262626]">
                    {eventFlowSteps.length} Stages
                  </span>
                </div>

                <ol className="flex flex-col items-stretch gap-3 md:flex-row md:items-center md:overflow-x-auto md:pb-1">
                  {eventFlowSteps.map((step, sIdx) => {
                    const tone =
                      HIGHLIGHT_STYLES[ACCENT_CYCLE[sIdx % ACCENT_CYCLE.length]]
                    return (
                      <li
                        key={`${step.title}-${sIdx}`}
                        className="flex flex-col items-center gap-2.5 md:flex-1 md:flex-row"
                      >
                        <div
                          className={`w-full rounded-[2px] border p-4 ${tone.card}`}
                        >
                          <span
                            className={`block font-mono text-[10px] font-semibold uppercase tracking-wider ${tone.label}`}
                          >
                            Stage {String(sIdx + 1).padStart(2, '0')}
                          </span>
                          <p className="mt-1 font-display text-xl font-black uppercase leading-tight tracking-tight text-[#171717]">
                            {step.title}
                          </p>
                          {hasText(step.detail) && (
                            <p className="mt-1 text-xs leading-relaxed text-[#262626]">
                              {step.detail}
                            </p>
                          )}
                        </div>
                        {sIdx < eventFlowSteps.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="flex shrink-0 items-center justify-center text-[#2956CC]"
                          >
                            <ArrowDown className="h-4 w-4 md:hidden" />
                            <ArrowRight className="hidden h-4 w-4 md:block" />
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ol>
                </div>
              </PopBlock>
            )}

            {/* User Research (hides any empty / [ISI] fields automatically) */}
            {hasUserResearch && (
              <PopBlock
                id="detail-research"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="relative rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_6px_20px_rgba(23,23,23,0.05)] sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-8 h-4 w-16 rotate-1 bg-[#B8D0F8]/80"
                />
                <div className="mb-5">
                  <span className="inline-block rounded-[2px] bg-[#DCE8FC] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A]">
                    Discovery
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                    User Research
                  </h2>
                </div>

                <div
                  className={`grid gap-4 ${
                    visibleUserResearch.length === 1
                      ? 'grid-cols-1'
                      : 'sm:grid-cols-2'
                  }`}
                >
                  {visibleUserResearch.map((entry, rIdx) => {
                    const tone =
                      HIGHLIGHT_STYLES[entry.color] ||
                      HIGHLIGHT_STYLES[ACCENT_CYCLE[rIdx % ACCENT_CYCLE.length]]
                    return (
                      <div
                        key={`${entry.label}-${rIdx}`}
                        className={`sticker-card rounded-[2px] border p-5 ${tone.card}`}
                      >
                        <span
                          className={`block font-mono text-[11px] font-semibold uppercase tracking-wider ${tone.label}`}
                        >
                          {entry.label}
                        </span>
                        <p className="mt-2 text-sm font-medium leading-relaxed text-[#171717] sm:text-[15px]">
                          {entry.value}
                        </p>
                      </div>
                    )
                  })}
                </div>
                </div>
              </PopBlock>
            )}

            {/* Before vs After (2-column comparison) */}
            {hasBeforeAfter && (
              <PopBlock
                id="detail-before-after"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="relative rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_6px_20px_rgba(23,23,23,0.05)] sm:p-7">
                <div className="mb-5">
                  <span className="inline-block rounded-[2px] bg-[#FADCE6] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#831843]">
                    Transformation
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                    Before vs After
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {/* Before Column */}
                  <div className="rounded-[2px] border border-[#171717]/15 bg-[#FAF9F5] p-5">
                    <span className="inline-block rounded-[2px] bg-[#171717]/10 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#525252]">
                      Before
                    </span>
                    <ul className="mt-4 space-y-3.5">
                      {details.beforeAfter.items.map((row, idx) => (
                        <li
                          key={`before-${row.aspect}-${idx}`}
                          className="border-l-2 border-[#171717]/20 pl-3.5"
                        >
                          <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                            {row.aspect}
                          </span>
                          <p className="mt-0.5 text-sm font-medium text-[#262626] sm:text-[15px]">
                            {row.before}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* After Column */}
                  <div className="rounded-[2px] border border-[#1E824C]/30 bg-[#D6F0DF]/65 p-5">
                    <span className="inline-block rounded-[2px] bg-[#1E824C] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                      After
                    </span>
                    <ul className="mt-4 space-y-3.5">
                      {details.beforeAfter.items.map((row, idx) => (
                        <li
                          key={`after-${row.aspect}-${idx}`}
                          className="border-l-2 border-[#1E824C] pl-3.5"
                        >
                          <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#14532D]/80">
                            {row.aspect}
                          </span>
                          <p className="mt-0.5 text-sm font-bold text-[#171717] sm:text-[15px]">
                            {row.after}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {hasText(details.beforeAfter.note) && (
                  <p className="mt-4 inline-flex items-center gap-2 rounded-[2px] border border-[#171717]/12 bg-[#FCECC2]/75 px-3 py-1.5 font-mono text-xs font-semibold text-[#171717]">
                    <Check className="h-3.5 w-3.5 text-[#14532D]" />
                    {details.beforeAfter.note}
                  </p>
                )}
                </div>
              </PopBlock>
            )}

            {/* Interactive Numbered Timeline (My Approach / What I Did) */}
            {hasApproach && (
              <PopBlock
                id="detail-approach"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="relative rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_6px_20px_rgba(23,23,23,0.05)] sm:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-8 h-4 w-16 -rotate-1 bg-[#F9DFA0]/85"
                />
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-3xl font-black uppercase tracking-tight text-[#171717] sm:text-4xl">
                      {details.approachHeading || 'My Approach'}
                    </h2>
                  </div>

                  {/* Interactive Stepper Controls */}
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                      Step {activeStep + 1} / {details.approach.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStep((s) =>
                          s > 0 ? s - 1 : details.approach.length - 1,
                        )
                      }
                      aria-label="Previous step"
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[2px] border border-[#171717]/20 bg-[#FAF9F5] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F5C842]"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStep((s) => (s + 1) % details.approach.length)
                      }
                      aria-label="Next step"
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[2px] border border-[#171717]/20 bg-[#FAF9F5] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F5C842]"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <ol className="relative space-y-3.5 border-l-2 border-[#171717]/15 pl-7 sm:pl-9">
                  {details.approach.map((stepItem, idx) => {
                    const isActive = activeStep === idx
                    const badgeStyle =
                      STEP_BADGE_COLORS[idx % STEP_BADGE_COLORS.length]
                    return (
                      <li
                        key={`${stepItem.title || stepItem.description}-${idx}`}
                        className="relative"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveStep(idx)}
                          aria-pressed={isActive}
                          className={`block w-full cursor-pointer rounded-[2px] border p-4 text-left transition-all duration-200 sm:p-5 ${
                            isActive
                              ? 'border-[#171717] bg-[#FCECC2]/35 shadow-[3px_3px_0_#171717]'
                              : 'border-[#171717]/10 bg-[#FAF9F5]/80 hover:border-[#171717]/30 hover:bg-white'
                          }`}
                        >
                          <span
                            className={`absolute -left-[42px] top-4 flex h-7 w-7 items-center justify-center rounded-[2px] font-mono text-[11px] font-bold shadow-xs transition-transform sm:-left-[50px] ${
                              isActive ? 'scale-110' : ''
                            } ${badgeStyle}`}
                          >
                            {stepItem.step || String(idx + 1).padStart(2, '0')}
                          </span>
                          {stepItem.title && (
                            <h3 className="font-display text-2xl font-extrabold uppercase leading-none tracking-tight text-[#171717]">
                              {stepItem.title}
                            </h3>
                          )}
                          <p
                            className={`${
                              stepItem.title ? 'mt-2' : 'font-medium'
                            } text-sm leading-relaxed text-[#262626] sm:text-[15px]`}
                          >
                            {stepItem.description}
                          </p>
                        </button>
                      </li>
                    )
                  })}
                </ol>
                </div>
              </PopBlock>
            )}

            {/* My Role */}
            {hasText(details.myRole) && (
              <PopBlock
                id="detail-role"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="relative rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_4px_16px_rgba(23,23,23,0.04)] sm:p-7">
                  <div className="border-l-[3px] border-[#E84C88] pl-5">
                    <span className="inline-block rounded-[2px] bg-[#FADCE6] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#831843]">
                      My Role
                    </span>
                    <p className="mt-3 text-base font-medium leading-[1.8] text-[#171717] sm:text-lg">
                      {details.myRole}
                    </p>
                  </div>
                </div>
              </PopBlock>
            )}

            {/* Divisions (automatically hidden while empty / [ISI]) */}
            {hasDivisions && (
              <PopBlock
                id="detail-divisions"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="relative rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_6px_20px_rgba(23,23,23,0.05)] sm:p-7">
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-[2px] bg-[#D6F0DF] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#14532D]">
                        Structure
                      </span>
                      <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                        Divisions
                      </h2>
                    </div>
                    <span className="rounded-[2px] bg-[#F5F3EC] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#262626]">
                      {visibleDivisions.length} Divisions
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleDivisions.map((div, dIdx) => {
                      const tone =
                        HIGHLIGHT_STYLES[
                          ACCENT_CYCLE[dIdx % ACCENT_CYCLE.length]
                        ]
                      return (
                        <div
                          key={`${div.name}-${dIdx}`}
                          className={`sticker-card rounded-[2px] border p-4 ${tone.card}`}
                        >
                          <span
                            className={`block font-mono text-[10px] font-semibold uppercase tracking-wider ${tone.label}`}
                          >
                            Division {String(dIdx + 1).padStart(2, '0')}
                          </span>
                          <h3 className="mt-1.5 font-display text-2xl font-black uppercase leading-tight text-[#171717]">
                            {div.name}
                          </h3>
                          {hasText(div.focus) && (
                            <p className="mt-2 text-sm leading-relaxed text-[#262626]">
                              {div.focus}
                            </p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </PopBlock>
            )}

            {/* Target Market (automatically hidden while empty / [ISI]) */}
            {hasTargetMarket && (
              <PopBlock
                id="detail-target-market"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_4px_16px_rgba(23,23,23,0.04)] sm:p-7">
                  <span className="inline-block rounded-[2px] bg-[#DCE8FC] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A]">
                    Target Market
                  </span>
                  <p className="mt-3.5 text-sm leading-[1.85] text-[#1F1F1F] sm:text-[15px]">
                    {details.targetMarket}
                  </p>
                </div>
              </PopBlock>
            )}

            {/* Challenges & Decisions + Lessons Learned (automatically hidden when empty or [ISI]) */}
            {(hasChallengesDecisions || hasLessonsLearned) && (
              <div
                className={`grid gap-5 ${
                  hasChallengesDecisions && hasLessonsLearned
                    ? 'md:grid-cols-2'
                    : 'grid-cols-1'
                }`}
              >
                {hasChallengesDecisions && (
                  <div className="rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_4px_16px_rgba(23,23,23,0.04)]">
                    <span className="inline-block rounded-[2px] bg-[#FADCE6] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#831843]">
                      Challenges &amp; Decisions
                    </span>
                    <p className="mt-3.5 text-sm leading-[1.85] text-[#1F1F1F] sm:text-[15px]">
                      {details.challengesDecisions}
                    </p>
                  </div>
                )}

                {hasLessonsLearned && (
                  <div className="rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_4px_16px_rgba(23,23,23,0.04)]">
                    <span className="inline-block rounded-[2px] bg-[#D6F0DF] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#14532D]">
                      Lessons Learned
                    </span>
                    <p className="mt-3.5 text-sm leading-[1.85] text-[#1F1F1F] sm:text-[15px]">
                      {details.lessonsLearned}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Interactive Monitoring Visual Dashboard + Filterable Task Tracker Table */}
            {hasMonitoring && (
              <PopBlock
                id="detail-monitoring"
                ready={revealReady}
                delay={60}
                className="scroll-mt-20"
              >
                <div className="space-y-6 rounded-sm border border-[#171717]/15 bg-white/95 p-6 shadow-[0_8px_24px_rgba(23,23,23,0.06)] sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#171717]/10 pb-4">
                  <div>
                    <span className="inline-block rounded-[2px] bg-[#F5C842] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                      Dashboard
                    </span>
                    <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                      {details.monitoring.heading || 'Monitoring'}
                    </h2>
                  </div>

                  {Array.isArray(details.monitoring.stages) && (
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#525252]">
                      {details.monitoring.stages.map((stage, sIdx) => (
                        <span
                          key={stage}
                          className="inline-flex items-center gap-1"
                        >
                          <span>{stage}</span>
                          {sIdx < details.monitoring.stages.length - 1 && (
                            <ChevronRight className="h-3 w-3 opacity-50" />
                          )}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3 Interactive Bootcamp Product Cards */}
                {Array.isArray(details.monitoring.bootcamps) &&
                  details.monitoring.bootcamps.length > 0 && (
                    <div className="grid gap-4 lg:grid-cols-3">
                      {details.monitoring.bootcamps.map((bootcamp) => {
                        const accent =
                          BOOTCAMP_ACCENTS[bootcamp.accent] ||
                          BOOTCAMP_ACCENTS.emerald
                        const completed = new Set(
                          bootcamp.completedStages || [],
                        )
                        const stages = details.monitoring.stages || [
                          'Research',
                          'Define',
                          'Curriculum',
                          'Material',
                        ]
                        const isFocused = focusedBootcamp === bootcamp.id

                        return (
                          <button
                            key={bootcamp.id}
                            type="button"
                            onClick={() =>
                              setFocusedBootcamp((cur) =>
                                cur === bootcamp.id ? null : bootcamp.id,
                              )
                            }
                            aria-pressed={isFocused}
                            className={`flex cursor-pointer flex-col overflow-hidden rounded-[2px] border text-left transition-all duration-200 ${
                              isFocused
                                ? `border-[#171717] bg-white shadow-[4px_4px_0_#171717] -translate-y-0.5 ring-1 ${accent.ring}`
                                : 'border-[#171717]/15 bg-[#FAF9F5]/80 shadow-[0_3px_12px_rgba(23,23,23,0.04)] hover:-translate-y-0.5 hover:border-[#171717]/35 hover:bg-white'
                            }`}
                          >
                            <div className={`h-1.5 w-full ${accent.topBar}`} />
                            <div className="flex flex-1 flex-col p-4 sm:p-5">
                              <h3 className="font-display text-2xl font-black uppercase leading-tight tracking-tight text-[#171717]">
                                {bootcamp.name}
                              </h3>

                              <div className="mt-4 space-y-3 text-sm">
                                <div>
                                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                                    Segment
                                  </span>
                                  <p className="mt-1 font-medium text-[#171717]">
                                    {bootcamp.segment || '—'}
                                  </p>
                                </div>

                                <div>
                                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                                    Learning Outcome
                                  </span>
                                  <p className="mt-1 text-xs leading-relaxed text-[#262626] sm:text-[13px]">
                                    {bootcamp.learningOutcome || '—'}
                                  </p>
                                </div>
                              </div>

                              {/* Stage Stepper: Research > Define > Curriculum > Material */}
                              <div className="mt-5 border-t border-[#171717]/10 pt-4">
                                <span className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                                  Stages
                                </span>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {stages.map((stage, idx) => {
                                    const isDone = completed.has(stage)
                                    return (
                                      <div
                                        key={stage}
                                        className="inline-flex items-center gap-1"
                                      >
                                        <span
                                          className={`inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                            isDone
                                              ? 'border-[#1E824C]/40 bg-[#D6F0DF] text-[#14532D]'
                                              : 'border-[#171717]/15 bg-white text-[#525252]'
                                          }`}
                                        >
                                          {isDone && (
                                            <Check
                                              className="h-3 w-3 shrink-0"
                                              aria-hidden="true"
                                            />
                                          )}
                                          {stage}
                                        </span>
                                        {idx < stages.length - 1 && (
                                          <ChevronRight
                                            className="h-3 w-3 text-[#171717]/35"
                                            aria-hidden="true"
                                          />
                                        )}
                                      </div>
                                    )
                                  })}
                                </div>
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  )}

                {/* Interactive Filterable Task Tracker Table */}
                {details.monitoring.tracker && trackerRows.length > 0 && (
                  <div className="pt-2">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#171717]">
                          {details.monitoring.tracker.title || 'Task Tracker'}
                        </h3>
                        <p className="mt-0.5 font-mono text-[11px] text-[#525252]">
                          Showing {filteredTrackerRows.length} of{' '}
                          {trackerRows.length} tasks
                        </p>
                      </div>

                      {(picFilter !== 'ALL' || statusFilter !== 'ALL') && (
                        <button
                          type="button"
                          onClick={() => {
                            setPicFilter('ALL')
                            setStatusFilter('ALL')
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-[2px] border border-[#171717]/20 bg-[#FAF9F5] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:bg-[#F5C842]"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Reset filters
                        </button>
                      )}
                    </div>

                    {/* Interactive PIC & Status Filter Controls */}
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 rounded-[2px] border border-[#171717]/10 bg-[#FAF9F5] px-3.5 py-2.5">
                      {Array.isArray(details.monitoring.tracker.picRoles) && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                            PIC:
                          </span>
                          <button
                            type="button"
                            onClick={() => setPicFilter('ALL')}
                            aria-pressed={picFilter === 'ALL'}
                            className={`cursor-pointer rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase transition-all ${
                              picFilter === 'ALL'
                                ? 'border-[#171717] bg-[#171717] text-[#FAF9F5]'
                                : 'border-[#171717]/20 bg-white text-[#525252] hover:border-[#171717]'
                            }`}
                          >
                            All
                          </button>
                          {details.monitoring.tracker.picRoles.map((role) => {
                            const active = picFilter === role
                            return (
                              <button
                                key={role}
                                type="button"
                                onClick={() =>
                                  setPicFilter((cur) =>
                                    cur === role ? 'ALL' : role,
                                  )
                                }
                                aria-pressed={active}
                                className={`cursor-pointer rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase transition-all ${
                                  active
                                    ? `${
                                        PIC_STYLES[role] ||
                                        'bg-[#171717] text-white'
                                      } border-transparent ring-2 ring-[#171717]/25`
                                    : 'border-[#171717]/20 bg-white text-[#262626] hover:border-[#171717]'
                                }`}
                              >
                                {role}
                              </button>
                            )
                          })}
                        </div>
                      )}

                      {(availableStatuses.length > 0 || hasBlankStatus) && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                            Status:
                          </span>
                          <button
                            type="button"
                            onClick={() => setStatusFilter('ALL')}
                            aria-pressed={statusFilter === 'ALL'}
                            className={`cursor-pointer rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase transition-all ${
                              statusFilter === 'ALL'
                                ? 'border-[#171717] bg-[#171717] text-[#FAF9F5]'
                                : 'border-[#171717]/20 bg-white text-[#525252] hover:border-[#171717]'
                            }`}
                          >
                            All
                          </button>
                          {availableStatuses.map((status) => {
                            const active = statusFilter === status
                            return (
                              <button
                                key={status}
                                type="button"
                                onClick={() =>
                                  setStatusFilter((cur) =>
                                    cur === status ? 'ALL' : status,
                                  )
                                }
                                aria-pressed={active}
                                className={`cursor-pointer rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold transition-all ${
                                  active
                                    ? `${
                                        STATUS_STYLES[status] ||
                                        'bg-[#171717] text-white'
                                      } ring-2 ring-[#171717]/20`
                                    : 'border-[#171717]/20 bg-white text-[#262626] hover:border-[#171717]'
                                }`}
                              >
                                {status}
                              </button>
                            )
                          })}
                          {hasBlankStatus && (
                            <button
                              type="button"
                              onClick={() =>
                                setStatusFilter((cur) =>
                                  cur === 'UNSET' ? 'ALL' : 'UNSET',
                                )
                              }
                              aria-pressed={statusFilter === 'UNSET'}
                              className={`cursor-pointer rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold transition-all ${
                                statusFilter === 'UNSET'
                                  ? 'border-[#171717] bg-[#171717] text-[#FAF9F5]'
                                  : 'border-[#171717]/20 bg-white text-[#525252] hover:border-[#171717]'
                              }`}
                            >
                              —
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="overflow-x-auto rounded-[2px] border border-[#171717]/15 bg-white">
                      <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-[#171717]/15 bg-[#171717] font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FAF9F5]">
                            <th className="px-4 py-3">Deadline</th>
                            <th className="px-4 py-3">To Do</th>
                            <th className="px-4 py-3">PIC</th>
                            <th className="px-4 py-3">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#171717]/10">
                          {filteredTrackerRows.length > 0 ? (
                            filteredTrackerRows.map((row, rIdx) => {
                              const statusClass =
                                STATUS_STYLES[row.status] || ''
                              return (
                                <tr
                                  key={`${row.deadline}-${row.todo}-${rIdx}`}
                                  className="transition-colors hover:bg-[#FAF9F5]"
                                >
                                  <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs font-medium text-[#262626]">
                                    {row.deadline || '—'}
                                  </td>
                                  <td className="px-4 py-2.5 text-sm text-[#171717]">
                                    {row.todo}
                                  </td>
                                  <td className="whitespace-nowrap px-4 py-2.5">
                                    {row.pic ? (
                                      <span
                                        className={`inline-flex rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase ${
                                          PIC_STYLES[row.pic] ||
                                          'bg-[#171717] text-white'
                                        }`}
                                      >
                                        {row.pic}
                                      </span>
                                    ) : (
                                      <span className="font-mono text-xs text-[#737373]">
                                        —
                                      </span>
                                    )}
                                  </td>
                                  <td className="whitespace-nowrap px-4 py-2.5">
                                    {row.status ? (
                                      <span
                                        className={`inline-flex rounded-[2px] border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                                          statusClass ||
                                          'border-[#171717]/15 bg-[#F5F3EC] text-[#171717]'
                                        }`}
                                      >
                                        {row.status}
                                      </span>
                                    ) : (
                                      <span className="font-mono text-xs text-[#737373]">
                                        —
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              )
                            })
                          ) : (
                            <tr>
                              <td
                                colSpan={4}
                                className="px-4 py-6 text-center font-mono text-xs text-[#525252]"
                              >
                                No tasks match the selected filters.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
                </div>
              </PopBlock>
            )}
          </>
        ) : (
          /* Default Compact Dossier Blocks (when rich details are not yet added) */
          <div className="grid gap-5 md:grid-cols-2">
            {item.problemOrGoal && (
              <div className="rounded-sm border border-[#171717]/12 bg-white/95 p-5 shadow-[0_4px_16px_rgba(23,23,23,0.04)] sm:p-6">
                <span className="inline-block rounded-[2px] bg-[#FCECC2] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#78490A]">
                  {item.problemOrGoalLabel || 'Goal'}
                </span>
                <p className="mt-3 text-sm leading-[1.8] text-[#262626] sm:text-[15px]">
                  {item.problemOrGoal}
                </p>
              </div>
            )}

            {item.whatIDid && (
              <div className="rounded-sm border border-[#171717]/12 bg-white/95 p-5 shadow-[0_4px_16px_rgba(23,23,23,0.04)] sm:p-6">
                <span className="inline-block rounded-[2px] bg-[#DCE8FC] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A]">
                  What I Did
                </span>
                <p className="mt-3 text-sm leading-[1.8] text-[#262626] sm:text-[15px]">
                  {item.whatIDid}
                </p>
              </div>
            )}

            {item.idea && (
              <div className="rounded-sm border border-[#171717]/12 bg-white/95 p-5 shadow-[0_4px_16px_rgba(23,23,23,0.04)] sm:p-6">
                <span className="inline-block rounded-[2px] bg-[#FADCE6] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#831843]">
                  Idea
                </span>
                <p className="mt-3 text-sm leading-[1.8] text-[#262626] sm:text-[15px]">
                  {item.idea}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Deep-Dive Narrative Sections (optional generic sections in content.js) */}
        {hasSections && (
          <div className="space-y-5">
            {details.sections.map((section, idx) => (
              <div
                key={`${section.heading}-${idx}`}
                className="rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_4px_16px_rgba(23,23,23,0.04)] sm:p-7"
              >
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#171717] sm:text-3xl">
                  {section.heading}
                </h3>
                {section.body && (
                  <p className="mt-3 text-sm leading-[1.8] text-[#262626] sm:text-[15px]">
                    {section.body}
                  </p>
                )}
                {Array.isArray(section.bullets) &&
                  section.bullets.length > 0 && (
                    <ul className="mt-3.5 space-y-2 border-l-2 border-[#F5C842] pl-4 text-sm leading-relaxed text-[#262626] sm:text-[15px]">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
              </div>
            ))}
          </div>
        )}

        {/* Wayline-Style Results / Outcome Block + Optional Visual Conversion Funnel */}
        {(hasFunnel ||
          hasText(details.outcome) ||
          (!hasHighlights && item.outcome) ||
          hasMetrics) && (
          <PopBlock
            id="detail-outcome"
            ready={revealReady}
            delay={60}
            className="scroll-mt-20"
          >
            <div className="relative rounded-sm border border-[#171717]/12 bg-white/95 p-6 shadow-[0_6px_20px_rgba(23,23,23,0.05)] sm:p-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-8 h-4 w-16 rotate-1 bg-[#BCE4CA]/85"
            />
            <span className="inline-block rounded-[2px] bg-[#D6F0DF] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#14532D]">
              Outcome
            </span>

            {hasFunnel ? (
              <div className="mt-4 space-y-4">
                {hasText(details.funnel.summary) && (
                  <p className="text-lg font-bold leading-snug text-[#171717] sm:text-xl">
                    {details.funnel.summary}
                  </p>
                )}

                <div className="space-y-3 rounded-[2px] border border-[#171717]/10 bg-[#FAF9F5]/85 p-4 sm:p-5">
                  {details.funnel.stages.map((stage, sIdx) => {
                    const isBlue = stage.color === 'blue'
                    return (
                      <div key={`${stage.label}-${sIdx}`}>
                        {sIdx > 0 && details.funnel.conversionLabel && (
                          <div className="my-2.5 flex items-center gap-2 pl-2">
                            <span className="h-5 w-0.5 bg-[#171717]/20" />
                            <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#F5C842] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#171717]">
                              ↓ {details.funnel.conversionLabel}
                            </span>
                          </div>
                        )}

                        <div className="rounded-[2px] border border-[#171717]/12 bg-white p-3.5 transition-shadow hover:shadow-sm sm:p-4">
                          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#525252]">
                              {stage.label}
                            </span>
                            <div className="flex items-baseline gap-2">
                              <span className="font-display text-3xl font-black leading-none text-[#171717] sm:text-4xl">
                                {stage.count}
                              </span>
                              <span
                                className={`rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-semibold ${
                                  isBlue
                                    ? 'bg-[#DCE8FC] text-[#1E3A8A]'
                                    : 'bg-[#D6F0DF] text-[#14532D]'
                                }`}
                              >
                                {stage.percent}%
                              </span>
                            </div>
                          </div>

                          <div className="h-3.5 w-full overflow-hidden rounded-[2px] border border-[#171717]/12 bg-[#F5F3EC] p-0.5">
                            <div
                              style={{ width: `${Math.min(100, stage.percent)}%` }}
                              className={`h-full rounded-[1px] transition-[width] duration-700 ease-out ${
                                isBlue ? 'bg-[#2956CC]' : 'bg-[#1E824C]'
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ) : (
              (hasText(details.outcome) || item.outcome) && (
                <p className="mt-3 text-lg font-bold leading-snug text-[#171717] sm:text-xl">
                  {hasText(details.outcome) ? details.outcome : item.outcome}
                </p>
              )
            )}

            {hasMetrics && (
              <div className="mt-5 grid gap-3.5 sm:grid-cols-3">
                {details.metrics.map((metric, mIdx) => {
                  const tone =
                    METRIC_COLORS[metric.color] ||
                    METRIC_COLORS[ACCENT_CYCLE[mIdx % ACCENT_CYCLE.length]]
                  return (
                    <div
                      key={`${metric.label}-${mIdx}`}
                      className={`rounded-[2px] border p-4 ${tone}`}
                    >
                      <p className="font-display text-4xl font-black leading-none tracking-tight sm:text-5xl">
                        {metric.value}
                      </p>
                      <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-wider opacity-80">
                        {metric.label}
                      </p>
                    </div>
                  )
                })}
              </div>
            )}
            </div>
          </PopBlock>
        )}

        {/* Case Study Button + Optional Additional Links */}
        {(item.caseStudy || hasLinks) && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {item.caseStudy &&
              (item.caseStudy.url ? (
                <a
                  href={item.caseStudy.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#171717] bg-[#171717] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAF9F5] shadow-[3px_3px_0_#F5C842] transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#F5C842]"
                >
                  {item.caseStudy.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span
                  role="button"
                  aria-disabled="true"
                  title="Add your Notion link in src/data/content.js"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-sm border border-dashed border-[#171717]/35 bg-white px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#525252]"
                >
                  {item.caseStudy.label}
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                </span>
              ))}

            {hasLinks &&
              details.links.map((link, lIdx) => (
                <a
                  key={`${link.label}-${lIdx}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#171717]/30 bg-white px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#171717] transition-all hover:-translate-y-0.5 hover:border-[#171717] hover:bg-[#F5C842]/30"
                >
                  {link.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
          </div>
        )}

        {/* Click-to-Enlarge Uncropped Gallery */}
        {hasGallery && (
          <div id="detail-gallery" className="scroll-mt-20 pt-2">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-3xl font-black uppercase tracking-tight text-[#171717] sm:text-4xl">
                Gallery
              </h2>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
                Click any image to zoom &amp; inspect
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {gallery.map((image, imgIdx) => {
                const isWide = Boolean(image.preserveFullWidth)
                return (
                  <PopBlock
                    key={`${item.id}-detail-img-${imgIdx}`}
                    ready={revealReady}
                    delay={60 + (imgIdx % 2) * 90}
                    className={isWide ? 'sm:col-span-2' : ''}
                  >
                    <figure className="group flex flex-col overflow-hidden rounded-[2px] border border-[#171717]/15 bg-white p-3 shadow-[0_4px_16px_rgba(23,23,23,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#171717]/35 hover:shadow-[0_12px_28px_rgba(23,23,23,0.1)]">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(imgIdx)}
                        aria-label={`Enlarge ${image.title || image.caption || title}`}
                        className="relative block w-full cursor-zoom-in overflow-hidden rounded-[2px] bg-[#F5F3EC] text-left focus:outline-none focus:ring-2 focus:ring-[#2956CC]"
                      >
                        <img
                          src={image.src}
                          alt={image.alt || image.title || title}
                          loading="lazy"
                          className={`w-full object-contain transition-transform duration-300 group-hover:scale-[1.015] ${
                            isWide ? 'h-auto' : 'mx-auto h-auto max-h-[420px]'
                          }`}
                        />
                        <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-[2px] bg-[#171717]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FAF9F5] shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#F5C842] group-hover:text-[#171717]">
                          <Maximize2 className="h-3 w-3" />
                          Zoom
                        </span>
                      </button>

                      {(image.title || image.caption) && (
                        <figcaption className="mt-3 flex flex-col gap-0.5 px-1">
                          {image.title && (
                            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#171717]">
                              {image.title}
                            </span>
                          )}
                          {image.caption && (
                            <span className="text-xs leading-relaxed text-[#525252] sm:text-[13px]">
                              {image.caption}
                            </span>
                          )}
                        </figcaption>
                      )}
                    </figure>
                  </PopBlock>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Back Button for Easy Return */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#171717]/12 pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#171717]/25 bg-white px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#F5C842]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {backLabel}
        </button>

        {nextItem && (
          <button
            type="button"
            onClick={() => onSelect(nextItem.id)}
            className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#171717] transition-opacity hover:opacity-70"
          >
            Next: {nextItem.title || nextItem.role}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Compact Dedicated Page Footer */}
      {contact && (
        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#171717]/12 pt-6 font-mono text-xs text-[#525252] sm:flex-row">
          <p>{ownerName}</p>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${contact.email}`}
              className="transition-colors hover:text-[#171717]"
            >
              Email
            </a>
            <a
              href={contact.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#171717]"
            >
              {contact.linkedin.label}
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex cursor-pointer items-center gap-1 text-[#171717] transition-opacity hover:opacity-70"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      )}

      {/* Animated Interactive Image Lightbox Pop-Up rendered at document.body */}
      {activeLightboxImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxImage.title || 'Enlarged gallery image'}
            onClick={() => setLightboxIndex(null)}
            className="lightbox-backdrop fixed inset-0 z-[130] flex flex-col items-center justify-center bg-[#171717]/92 p-3 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="lightbox-dialog relative flex max-h-[94vh] w-full max-w-6xl flex-col items-center"
            >
              {/* Top Bar: Title + Zoom Controls + Close */}
              <div className="mb-3 flex w-full flex-wrap items-center justify-between gap-3 text-[#FAF9F5]">
                <div className="min-w-0 flex-1">
                  {activeLightboxImage.title && (
                    <p className="truncate font-mono text-xs font-semibold uppercase tracking-wider text-[#F5C842]">
                      {activeLightboxImage.title}
                    </p>
                  )}
                  {activeLightboxImage.caption && (
                    <p className="truncate text-xs text-[#FAF9F5]/85 sm:text-sm">
                      {activeLightboxImage.caption}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) =>
                        Math.max(1, Number((z - 0.25).toFixed(2))),
                      )
                    }
                    disabled={zoom <= 1}
                    aria-label="Zoom out"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-white/25 bg-white/10 text-white transition-colors hover:bg-[#F5C842] hover:text-[#171717] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom"
                    className="inline-flex h-8 min-w-[52px] cursor-pointer items-center justify-center rounded-sm border border-white/25 bg-white/10 px-2 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    {Math.round(zoom * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) =>
                        Math.min(2.25, Number((z + 0.25).toFixed(2))),
                      )
                    }
                    disabled={zoom >= 2.25}
                    aria-label="Zoom in"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-white/25 bg-white/10 text-white transition-colors hover:bg-[#F5C842] hover:text-[#171717] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>

                  {gallery.length > 1 && (
                    <span className="mx-1 hidden font-mono text-xs text-[#FAF9F5]/75 sm:inline">
                      {lightboxIndex + 1} / {gallery.length}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close enlarged image"
                    className="ml-1 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-white/25 bg-white/10 text-white transition-colors hover:border-[#E84C88] hover:bg-[#E84C88]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Enlarged Zoomable & Scrollable Image Frame */}
              <div className="relative flex max-h-[72vh] w-full items-start justify-center overflow-auto rounded-sm bg-[#FAF9F5] p-2 shadow-2xl">
                <img
                  src={activeLightboxImage.src}
                  alt={
                    activeLightboxImage.alt ||
                    activeLightboxImage.title ||
                    title
                  }
                  onClick={() => setZoom((z) => (z === 1 ? 1.75 : 1))}
                  style={{
                    width: zoom === 1 ? 'auto' : `${Math.round(zoom * 100)}%`,
                    maxWidth: zoom === 1 ? '100%' : 'none',
                    maxHeight: zoom === 1 ? '68vh' : 'none',
                  }}
                  className={`object-contain transition-[width] duration-200 ${
                    zoom === 1 ? 'cursor-zoom-in' : 'cursor-zoom-out'
                  }`}
                />
              </div>

              {/* Bottom Navigation: Prev / Thumbnail Strip / Next */}
              {gallery.length > 1 && (
                <div className="mt-3.5 flex w-full flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (idx) => (idx - 1 + gallery.length) % gallery.length,
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-white/25 bg-white/10 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#F5C842] hover:text-[#171717]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>

                  <div className="flex items-center gap-2 overflow-x-auto py-0.5">
                    {gallery.map((thumb, tIdx) => {
                      const isCurrent = tIdx === lightboxIndex
                      return (
                        <button
                          key={`${thumb.src}-${tIdx}`}
                          type="button"
                          onClick={() => setLightboxIndex(tIdx)}
                          aria-label={`View ${thumb.title || `image ${tIdx + 1}`}`}
                          className={`h-11 w-16 shrink-0 cursor-pointer overflow-hidden rounded-[2px] border-2 bg-[#FAF9F5] transition-all ${
                            isCurrent
                              ? 'scale-105 border-[#F5C842]'
                              : 'border-white/20 opacity-65 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={thumb.src}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </button>
                      )
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((idx) => (idx + 1) % gallery.length)
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-white/25 bg-white/10 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#F5C842] hover:text-[#171717]"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </article>
  )
}
