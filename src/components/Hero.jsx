import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Scissors,
  Sparkles,
} from 'lucide-react'

// Organic hand-torn horizontal paper contour (viewBox 0 0 1200 44)
const TEAR_LINE_PATH =
  'M0,22 L28,15 L52,27 L84,18 L114,29 L148,14 L182,25 L215,12 L248,28 L286,17 L318,30 L352,15 L390,26 L422,13 L458,28 L494,16 L530,31 L566,14 L602,25 L638,11 L674,27 L710,16 L746,29 L782,13 L818,26 L854,15 L890,30 L926,17 L962,25 L998,12 L1034,28 L1070,16 L1106,29 L1142,14 L1174,24 L1200,19'

const UPPER_TEAR_FILL = `${TEAR_LINE_PATH} L1200,0 L0,0 Z`
const LOWER_TEAR_FILL = `${TEAR_LINE_PATH} L1200,44 L0,44 Z`

const BUBBLE_TONES = {
  blue: 'bg-[#DCE8FC] text-[#171717] border-[#171717]/20',
  mint: 'bg-[#D6F0DF] text-[#14532D] border-[#1E824C]/30',
  amber: 'bg-[#F5C842] text-[#171717] border-[#171717]/25',
  cobalt: 'bg-[#2956CC] text-white border-[#2956CC]',
  pink: 'bg-[#FADCE6] text-[#831843] border-[#C82E6B]/30',
  cream: 'bg-[#FCECC2] text-[#78490A] border-[#78490A]/25',
  emerald: 'bg-[#1E824C] text-white border-[#1E824C]',
  charcoal: 'bg-[#171717] text-[#FAF9F5] border-[#171717]',
  rare: 'bg-[#FFF3B0] text-[#171717] border-dashed border-[#C82E6B]',
}

// Alternating perimeter positions around the Polaroid so the portrait face stays unobstructed
const BUBBLE_SLOTS = [
  '-top-7 -left-4 sm:-top-8 sm:-left-8 -rotate-2',
  '-top-7 -right-4 sm:-top-8 sm:-right-6 rotate-2',
  'bottom-8 -left-10 sm:top-[64%] sm:bottom-auto sm:-left-24 lg:-left-28 -rotate-2',
  'bottom-8 -right-10 sm:top-[60%] sm:bottom-auto sm:-right-12 lg:-right-16 rotate-2',
  '-bottom-6 -left-6 sm:-bottom-7 sm:-left-10 rotate-1',
  '-bottom-6 -right-6 sm:-bottom-7 sm:-right-8 -rotate-2',
]

const ARCHIVE_TEXT = 'PORTFOLIO ARCHIVE'
const ARCHIVE_COLORS = [
  '#E84C88', // pink
  '#1E824C', // green
  '#2956CC', // cobalt
  '#F5A623', // amber
  '#7C3AED', // violet
  '#EA580C', // coral
]
const ARCHIVE_LETTER_INDICES = Array.from(ARCHIVE_TEXT).reduce(
  (acc, ch, idx) => {
    if (ch !== ' ') acc.push(idx)
    return acc
  },
  [],
)

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export function Hero({
  data,
  about,
  sections = [],
  projects = [],
  experiences = [],
  education,
  organization,
  skills = [],
  onNavigateSection,
  onOpenProject,
  onOpenExperience,
}) {
  const runwayRef = useRef(null)
  const underLayerRef = useRef(null)
  const watermarkRef = useRef(null)
  const leftSatRef = useRef(null)
  const rightSatRef = useRef(null)
  const collageRef = useRef(null)
  const topRowRef = useRef(null)
  const bottomRowRef = useRef(null)
  const dockRef = useRef(null)
  const upperSheetRef = useRef(null)
  const lowerSheetRef = useRef(null)
  const scissorsRef = useRef(null)
  const promptBtnRef = useRef(null)
  const promptTextRef = useRef(null)
  const upperShadowPathRef = useRef(null)
  const upperEdgePathRef = useRef(null)
  const upperDashPathRef = useRef(null)
  const lowerEdgePathRef = useRef(null)

  const [photoError, setPhotoError] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false })
  const [upperCleared, setUpperCleared] = useState(false)
  const [archiveVisible, setArchiveVisible] = useState(false)
  const [archiveCaptured, setArchiveCaptured] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true,
  )

  const upperClearedRef = useRef(false)
  const archiveVisibleRef = useRef(false)
  const lastPromptBucketRef = useRef('')
  const archiveGateRef = useRef({
    hasPaused: false,
    lockUntil: 0,
    bypassUntil: 0,
    lastScrollY: 0,
  })
  const [typedCount, setTypedCount] = useState(0)
  const [activeBubble, setActiveBubble] = useState(null)
  const [bubblePhase, setBubblePhase] = useState('in')
  const [bubblePaused, setBubblePaused] = useState(false)
  const [bubbleKick, setBubbleKick] = useState(0)
  const [archiveStep, setArchiveStep] = useState(0)
  const [archiveColorShift, setArchiveColorShift] = useState(0)
  const bubbleStepRef = useRef(0)
  const regularIdxRef = useRef(0)
  const slotIdxRef = useRef(0)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const syncMotion = () => setReducedMotion(motionQuery.matches)
    const syncDesktop = () => setIsDesktop(desktopQuery.matches)
    syncMotion()
    syncDesktop()
    motionQuery.addEventListener('change', syncMotion)
    desktopQuery.addEventListener('change', syncDesktop)
    return () => {
      motionQuery.removeEventListener('change', syncMotion)
      desktopQuery.removeEventListener('change', syncDesktop)
    }
  }, [])

  // Gentle typewriter animation for the Hero name
  useEffect(() => {
    const fullName = data.name || ''
    if (reducedMotion) {
      setTypedCount(fullName.length)
      return
    }

    setTypedCount(0)
    let current = 0
    let timeoutId = 0

    const typeNext = () => {
      current += 1
      setTypedCount(current)
      if (current < fullName.length) {
        const nextChar = fullName[current]
        const delay = nextChar === ' ' ? 130 : 88
        timeoutId = window.setTimeout(typeNext, delay)
      }
    }

    timeoutId = window.setTimeout(typeNext, 220)
    return () => window.clearTimeout(timeoutId)
  }, [data.name, reducedMotion])

  // Chasing one-by-one color animation across "PORTFOLIO ARCHIVE" (runs ONLY while visible on screen)
  useEffect(() => {
    const totalLetters = ARCHIVE_LETTER_INDICES.length
    if (reducedMotion) {
      setArchiveStep(totalLetters)
      return
    }

    if (!archiveVisible) return undefined

    let timerId = 0
    const isAllLit = archiveStep >= totalLetters

    timerId = window.setTimeout(
      () => {
        if (isAllLit) {
          setArchiveColorShift((shift) => (shift + 1) % ARCHIVE_COLORS.length)
          setArchiveStep(0)
        } else {
          setArchiveStep((step) => step + 1)
        }
      },
      isAllLit ? 2100 : 160,
    )

    return () => window.clearTimeout(timerId)
  }, [archiveStep, reducedMotion, archiveVisible])

  // Alternating pop-up micro-info bubbles around the Polaroid (paused once Hero sheet peels away)
  useEffect(() => {
    const regularBubbles = Array.isArray(data.photoBubbles)
      ? data.photoBubbles
      : []
    if (
      !regularBubbles.length ||
      reducedMotion ||
      bubblePaused ||
      upperCleared
    ) {
      if (reducedMotion) setActiveBubble(null)
      return undefined
    }

    let showTimer = 0
    let hideTimer = 0
    let nextTimer = 0

    const scheduleNext = (initialDelay = 300) => {
      showTimer = window.setTimeout(() => {
        bubbleStepRef.current += 1
        const isRareTurn =
          Boolean(data.rarePhotoBubble?.text) &&
          bubbleStepRef.current % 7 === 0

        let chosen
        if (isRareTurn) {
          chosen = { ...data.rarePhotoBubble, isRare: true }
        } else {
          const item =
            regularBubbles[regularIdxRef.current % regularBubbles.length]
          regularIdxRef.current += 1
          chosen = { ...item, isRare: false }
        }

        const slotClass =
          BUBBLE_SLOTS[slotIdxRef.current % BUBBLE_SLOTS.length]
        slotIdxRef.current += 1

        setActiveBubble({
          ...chosen,
          slotClass,
          key: bubbleStepRef.current,
        })
        setBubblePhase('in')

        // Hold visible, then pop out cleanly before showing the next bubble
        const holdDuration = isRareTurn ? 2600 : 2100
        hideTimer = window.setTimeout(() => {
          setBubblePhase('out')
          nextTimer = window.setTimeout(() => {
            setActiveBubble(null)
            scheduleNext(260)
          }, 260)
        }, holdDuration)
      }, initialDelay)
    }

    scheduleNext(bubbleKick > 0 ? 40 : activeBubble ? 260 : 650)

    return () => {
      window.clearTimeout(showTimer)
      window.clearTimeout(hideTimer)
      window.clearTimeout(nextTimer)
    }
  }, [
    data.photoBubbles,
    data.rarePhotoBubble,
    reducedMotion,
    bubblePaused,
    bubbleKick,
    upperCleared,
  ])

  const triggerNextBubbleNow = () => {
    setBubblePaused(false)
    setBubbleKick((k) => k + 1)
  }

  // Direct GPU-composited scroll driver (zero React re-renders per scroll frame for 60fps Android scrolling!)
  useEffect(() => {
    if (reducedMotion) return undefined

    let rafId = 0
    let captureResetTimer = 0
    const navOffset = 56
    const ARCHIVE_STOP_RATIO = 0.76
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches

    const getMetrics = () => {
      const el = runwayRef.current
      if (!el) return null
      const rect = el.getBoundingClientRect()
      const stageHeight = Math.max(1, window.innerHeight - navOffset)
      const travel = Math.max(1, el.offsetHeight - stageHeight)
      const sectionTopDoc = rect.top + window.scrollY
      const scrolled = navOffset - rect.top
      const archiveStopY = Math.round(
        sectionTopDoc - navOffset + travel * ARCHIVE_STOP_RATIO,
      )
      return { stageHeight, travel, scrolled, archiveStopY }
    }

    const applyVisualProgress = (progress, handoffProgress) => {
      const ripProgress = clamp(progress / 0.38, 0, 1)
      const peelProgress = clamp((progress - 0.34) / 0.3, 0, 1)
      const easedPeel = 1 - Math.pow(1 - peelProgress, 2.2)

      const seamGapPx = ripProgress * 18
      const upperTranslateY = -(seamGapPx * 0.65) - easedPeel * 114
      const upperRotateDeg = -(ripProgress * 1.1) - easedPeel * 3.8
      const lowerTranslateY = seamGapPx * 0.75 + easedPeel * 120
      const lowerRotateDeg = ripProgress * 0.9 + easedPeel * 2.6

      const scissorsPercent = clamp(ripProgress * 100, 2, 98)
      const showScissors = progress > 0.005 && progress < 0.48
      const underLayerOpacity = clamp(
        ripProgress * 1.15 + easedPeel * 0.25,
        0,
        1,
      )

      const collageReveal = clamp((progress - 0.08) / 0.54, 0, 1)
      const easedCollage = 1 - Math.pow(1 - collageReveal, 2.4)
      const easedHandoff = 1 - Math.pow(1 - handoffProgress, 1.7)
      const archivePresence = easedCollage * (1 - easedHandoff * 0.9)
      const rowShift = (easedCollage - 0.5) * 16 + easedHandoff * 34
      const leftSatelliteX = (1 - easedCollage) * 64 + easedHandoff * 96
      const rightSatelliteX = (1 - easedCollage) * -64 - easedHandoff * 96
      const leftSatelliteY = (1 - easedCollage) * 24 + easedHandoff * 46
      const rightSatelliteY = (1 - easedCollage) * -20 + easedHandoff * 42
      const collageTranslateY = (1 - easedCollage) * 40 + easedHandoff * 64
      const collageScale =
        (0.87 + easedCollage * 0.13) * (1 - easedHandoff * 0.16)
      const collageRotate = -2.4 + easedCollage * 1.1 + easedHandoff * 3.4

      if (underLayerRef.current) {
        underLayerRef.current.style.opacity = underLayerOpacity.toFixed(3)
        underLayerRef.current.style.visibility =
          underLayerOpacity > 0.005 ? 'visible' : 'hidden'
      }

      if (watermarkRef.current) {
        watermarkRef.current.style.opacity = clamp(
          archivePresence * 0.95,
          0,
          0.95,
        ).toFixed(3)
        watermarkRef.current.style.transform = `translate3d(0, ${(
          (1 - easedCollage) * 16 +
          easedHandoff * 28
        ).toFixed(2)}px, 0) scale(${(1 - easedHandoff * 0.06).toFixed(4)})`
      }

      if (leftSatRef.current) {
        leftSatRef.current.style.transform = `translate3d(${leftSatelliteX.toFixed(
          2,
        )}px, ${leftSatelliteY.toFixed(2)}px, 0) rotate(${(
          -3.5 -
          easedHandoff * 3
        ).toFixed(2)}deg) scale(${(1 - easedHandoff * 0.08).toFixed(4)})`
        leftSatRef.current.style.opacity = clamp(
          (archivePresence - 0.12) * 1.4,
          0,
          1,
        ).toFixed(3)
      }

      if (rightSatRef.current) {
        rightSatRef.current.style.transform = `translate3d(${rightSatelliteX.toFixed(
          2,
        )}px, ${rightSatelliteY.toFixed(2)}px, 0) rotate(${(
          3.2 +
          easedHandoff * 3
        ).toFixed(2)}deg) scale(${(1 - easedHandoff * 0.08).toFixed(4)})`
        rightSatRef.current.style.opacity = clamp(
          (archivePresence - 0.12) * 1.4,
          0,
          1,
        ).toFixed(3)
      }

      if (collageRef.current) {
        collageRef.current.style.transform = `translate3d(0, ${collageTranslateY.toFixed(
          2,
        )}px, 0) scale(${collageScale.toFixed(4)}) rotate(${collageRotate.toFixed(
          2,
        )}deg)`
        collageRef.current.style.opacity = clamp(
          archivePresence * 1.35,
          0,
          1,
        ).toFixed(3)
      }

      if (topRowRef.current) {
        topRowRef.current.style.transform = `translate3d(${(-rowShift).toFixed(
          2,
        )}px, 0, 0)`
      }

      if (bottomRowRef.current) {
        bottomRowRef.current.style.transform = `translate3d(${rowShift.toFixed(
          2,
        )}px, 0, 0)`
      }

      if (dockRef.current) {
        dockRef.current.style.transform = `translate3d(0, ${(
          (1 - easedCollage) * 18 +
          easedHandoff * 26
        ).toFixed(2)}px, 0) scale(${(1 - easedHandoff * 0.06).toFixed(4)})`
        dockRef.current.style.opacity = clamp(
          (archivePresence - 0.08) * 1.4,
          0,
          1,
        ).toFixed(3)
      }

      if (upperSheetRef.current) {
        upperSheetRef.current.style.transform = `translate3d(0, ${upperTranslateY.toFixed(
          2,
        )}%, 0) rotate(${upperRotateDeg.toFixed(2)}deg)`
        upperSheetRef.current.style.visibility =
          peelProgress >= 0.99 ? 'hidden' : 'visible'
      }

      if (lowerSheetRef.current) {
        lowerSheetRef.current.style.transform = `translate3d(0, ${lowerTranslateY.toFixed(
          2,
        )}%, 0) rotate(${lowerRotateDeg.toFixed(2)}deg)`
        lowerSheetRef.current.style.visibility =
          peelProgress >= 0.99 ? 'hidden' : 'visible'
      }

      if (upperShadowPathRef.current) {
        upperShadowPathRef.current.setAttribute(
          'stroke-opacity',
          (progress > 0.01 ? 0.14 + ripProgress * 0.12 : 0).toFixed(3),
        )
      }

      if (upperEdgePathRef.current) {
        upperEdgePathRef.current.setAttribute(
          'stroke-width',
          progress > 0.01 ? '3.5' : '0',
        )
      }

      if (upperDashPathRef.current) {
        upperDashPathRef.current.setAttribute(
          'stroke-opacity',
          clamp(0.28 - ripProgress * 0.25, 0, 0.28).toFixed(3),
        )
      }

      if (lowerEdgePathRef.current) {
        lowerEdgePathRef.current.setAttribute(
          'stroke-width',
          progress > 0.01 ? '3' : '0',
        )
      }

      if (scissorsRef.current) {
        scissorsRef.current.style.opacity = showScissors ? '1' : '0'
        scissorsRef.current.style.left = `${scissorsPercent.toFixed(2)}%`
      }

      if (promptBtnRef.current) {
        promptBtnRef.current.style.opacity = clamp(
          1 - peelProgress * 2.2,
          0,
          1,
        ).toFixed(3)
      }

      if (promptTextRef.current) {
        const nextText =
          progress < 0.04
            ? 'Scroll down to tear open'
            : progress < 0.5
              ? `Tearing... ${Math.round(ripProgress * 100)}%`
              : 'Opening portfolio'
        if (lastPromptBucketRef.current !== nextText) {
          lastPromptBucketRef.current = nextText
          promptTextRef.current.textContent = nextText
        }
      }

      // Only flip React state on threshold crossings (at most 1-2 times per scroll)
      const nextUpperCleared = peelProgress > 0.62
      if (upperClearedRef.current !== nextUpperCleared) {
        upperClearedRef.current = nextUpperCleared
        setUpperCleared(nextUpperCleared)
      }

      const nextArchiveVisible = progress > 0.12 && handoffProgress < 0.94
      if (archiveVisibleRef.current !== nextArchiveVisible) {
        archiveVisibleRef.current = nextArchiveVisible
        setArchiveVisible(nextArchiveVisible)
      }
    }

    const triggerArchiveStop = (stopY, smooth = true) => {
      const gate = archiveGateRef.current
      gate.hasPaused = true
      gate.lockUntil = Date.now() + 720
      gate.lastScrollY = stopY
      setArchiveCaptured(true)
      window.clearTimeout(captureResetTimer)
      captureResetTimer = window.setTimeout(() => {
        setArchiveCaptured(false)
      }, 1600)
      window.scrollTo({
        top: stopY,
        behavior: smooth ? 'smooth' : 'auto',
      })
    }

    const updateProgress = () => {
      rafId = 0
      const metrics = getMetrics()
      if (!metrics) return
      const { stageHeight, travel, scrolled, archiveStopY } = metrics
      const gate = archiveGateRef.current
      const now = Date.now()
      const y = window.scrollY

      // Reset detent when user returns back up to the top Hero cover (never during an active bypass/restore)
      if (y < archiveStopY * 0.22 && now > gate.bypassUntil) {
        gate.hasPaused = false
        gate.lockUntil = 0
      }

      // On desktop (fine pointer), catch fast scrollbar jumps / PageDown trying to skip past PORTFOLIO ARCHIVE.
      // On mobile touch (coarse pointer), let native compositor fling stay silky-smooth without mid-fling scrollTo hijacks.
      if (
        !isCoarsePointer &&
        !gate.hasPaused &&
        now > gate.bypassUntil &&
        gate.lastScrollY < archiveStopY - 24 &&
        y > archiveStopY + 24
      ) {
        triggerArchiveStop(archiveStopY, false)
        applyVisualProgress(ARCHIVE_STOP_RATIO, 0)
        return
      }

      gate.lastScrollY = y

      const next = clamp(scrolled / travel, 0, 1)
      const unstickDistance = Math.max(0, scrolled - travel)
      const nextHandoff = clamp(unstickDistance / (stageHeight * 0.85), 0, 1)
      applyVisualProgress(next, nextHandoff)
    }

    const onWheel = (event) => {
      const gate = archiveGateRef.current
      const now = Date.now()

      // Never block upward scroll or intentional nav-link jumps
      if (event.deltaY <= 0 || now < gate.bypassUntil) return

      const metrics = getMetrics()
      if (!metrics) return
      const { archiveStopY } = metrics
      const y = window.scrollY

      // Absorb remaining trackpad/wheel momentum briefly right after landing on PORTFOLIO ARCHIVE
      if (now < gate.lockUntil) {
        event.preventDefault()
        return
      }

      // First downward pass from Hero -> always stop cleanly on PORTFOLIO ARCHIVE before continuing below
      if (!gate.hasPaused && y < archiveStopY - 8) {
        const projectedY = y + event.deltaY
        if (projectedY >= archiveStopY - 40 || y >= archiveStopY * 0.52) {
          event.preventDefault()
          triggerArchiveStop(archiveStopY, true)
        }
      }
    }

    const onBypassDetent = () => {
      const gate = archiveGateRef.current
      const globalBypass = window.__portfolioBypassDetentUntil || 0
      gate.bypassUntil = Math.max(Date.now() + 1800, globalBypass)
      gate.hasPaused = true
      gate.lockUntil = 0
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    const initialGlobalBypass = window.__portfolioBypassDetentUntil || 0
    if (Date.now() < initialGlobalBypass) {
      archiveGateRef.current.bypassUntil = initialGlobalBypass
      archiveGateRef.current.hasPaused = true
      archiveGateRef.current.lockUntil = 0
    }
    archiveGateRef.current.lastScrollY = window.scrollY
    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    if (!isCoarsePointer) {
      window.addEventListener('wheel', onWheel, { passive: false })
    }
    window.addEventListener('resize', onScroll, { passive: true })
    window.addEventListener('portfolio:bypass-detent', onBypassDetent)
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.clearTimeout(captureResetTimer)
      window.removeEventListener('scroll', onScroll)
      if (!isCoarsePointer) {
        window.removeEventListener('wheel', onWheel)
      }
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('portfolio:bypass-detent', onBypassDetent)
    }
  }, [reducedMotion, isDesktop])

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: Number((-py * 10).toFixed(2)),
      ry: Number((px * 10).toFixed(2)),
      active: true,
    })
  }

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false })
  }

  const handleTearToArchive = () => {
    const el = runwayRef.current
    if (!el) return
    const navOffset = 56
    const rect = el.getBoundingClientRect()
    const stageHeight = Math.max(1, window.innerHeight - navOffset)
    const travel = Math.max(1, el.offsetHeight - stageHeight)
    const sectionTopDoc = rect.top + window.scrollY
    const stopY = Math.round(sectionTopDoc - navOffset + travel * 0.76)
    window.scrollTo({ top: stopY, behavior: 'smooth' })
  }

  const handleContinueToAbout = () => {
    if (onNavigateSection) {
      onNavigateSection('about')
    } else {
      const aboutEl = document.getElementById('about')
      if (aboutEl) aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const displayedName = data.name.slice(0, typedCount)
  const isTypingDone = typedCount >= data.name.length

  // Real items from content.js (zero fabricated data)
  const projBootcamp = projects.find(
    (p) => p.id === 'bootcamp-product-development',
  )
  const projEnterprise = projects.find(
    (p) => p.id === 'integrated-enterprise-system',
  )
  const projExpo = projects.find((p) => p.id === 'career-compass-expo-2025')
  const projTraining = projects.find((p) => p.id === 'training-camp-2025')
  const expPusatKarir = experiences.find((e) => e.id === 'pusat-karir')

  const heroBody = (
    <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
        {/* Left: Reference-inspired selection-framed display typography */}
        <div className="flex flex-col items-start">
          <div className="washi-tape mb-3.5 inline-flex -rotate-1 items-center gap-2 rounded-[2px] bg-[#F5C842] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717] transition-transform duration-200 hover:rotate-0 sm:mb-5 sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#171717]" />
            {data.headline}
          </div>

          <div className="selection-frame group mb-4 transition-transform duration-200 hover:-translate-y-0.5 sm:mb-6">
            <span
              className="selection-handle -left-1 -top-1 transition-transform group-hover:scale-125"
              aria-hidden="true"
            />
            <span
              className="selection-handle -right-1 -top-1 transition-transform group-hover:scale-125"
              aria-hidden="true"
            />
            <span
              className="selection-handle -bottom-1 -left-1 transition-transform group-hover:scale-125"
              aria-hidden="true"
            />
            <span
              className="selection-handle -bottom-1 -right-1 transition-transform group-hover:scale-125"
              aria-hidden="true"
            />
            <h1
              aria-label={data.name}
              className="relative inline-flex min-h-[0.88em] items-center font-display text-5xl font-black uppercase leading-[0.88] tracking-tight text-[#171717] sm:text-7xl md:text-[5.5rem]"
            >
              <span className="invisible select-none" aria-hidden="true">
                {data.name}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 inline-flex items-center whitespace-nowrap"
              >
                <span>{displayedName}</span>
                <span
                  className={`typing-cursor ml-1 inline-block h-[0.78em] w-[3px] rounded-[1px] bg-[#2956CC] sm:w-[4px] ${
                    isTypingDone ? 'opacity-70' : ''
                  }`}
                />
              </span>
            </h1>
          </div>

          <p className="max-w-xl text-base font-medium leading-relaxed text-[#262626] sm:text-xl sm:leading-relaxed">
            {data.subheadline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5">
            <a
              href={data.primaryCta.href}
              onClick={(e) => {
                if (onNavigateSection) {
                  e.preventDefault()
                  onNavigateSection('projects')
                }
              }}
              className="inline-flex items-center gap-2 rounded-sm border border-[#171717] bg-[#171717] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAF9F5] shadow-[3px_3px_0_#F5C842] transition-all hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#F5C842] active:translate-y-0 sm:px-5 sm:py-3"
            >
              {data.primaryCta.label}
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={data.secondaryCta.href}
              download
              className="inline-flex items-center gap-2 rounded-sm border border-[#171717]/30 bg-white px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#171717] shadow-[3px_3px_0_rgba(23,23,23,0.08)] transition-all hover:-translate-y-0.5 hover:border-[#171717] hover:bg-[#F5C842]/30 active:translate-y-0 sm:px-5 sm:py-3"
            >
              <Download className="h-4 w-4" />
              {data.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Right: Interactive Pointer-Tilting Taped Polaroid Portrait Frame + Alternating Pop-Up Bubbles */}
        <div
          className="relative mt-4 flex justify-center lg:mt-0 lg:justify-end"
          style={{ perspective: '900px' }}
        >
          <div className="relative w-full max-w-[185px] sm:max-w-[240px] lg:max-w-[280px]">
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              onClick={triggerNextBubbleNow}
              title="Click to cycle quick highlights"
              style={{
                transform: tilt.active
                  ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.02)`
                  : 'rotate(2deg)',
              }}
              className="relative w-full cursor-pointer border border-[#171717]/12 bg-white p-2.5 pb-6 shadow-[0_14px_32px_rgba(23,23,23,0.1)] transition-[transform,box-shadow] duration-200 ease-out hover:shadow-[0_20px_40px_rgba(23,23,23,0.16)] sm:p-3 sm:pb-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-2.5 h-5 w-14 -rotate-12 bg-[#BCE4CA]/80 shadow-xs"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-2.5 h-5 w-14 rotate-12 bg-[#F9DFA0]/85 shadow-xs"
              />

              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F0EEE8]">
                {!photoError ? (
                  <img
                    src={data.photo.src}
                    alt={data.photo.alt}
                    decoding="async"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-[50%_42%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#171717]/20 bg-[#F5F3EC] p-6 text-center">
                    <span className="font-display text-6xl font-black tracking-tight text-[#171717]/25">
                      IR
                    </span>
                    <span className="mt-2 font-mono text-[11px] text-[#525252]">
                      {data.photo.src}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between px-0.5 sm:mt-3">
                <span className="font-hand text-lg font-semibold text-[#262626] sm:text-xl">
                  {data.name}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#2956CC]" />
              </div>
            </div>

            {/* Alternating Micro Info Pop-Up Bubble around the Polaroid */}
            {activeBubble && !upperCleared && (
              <button
                key={activeBubble.key}
                type="button"
                onMouseEnter={() => setBubblePaused(true)}
                onMouseLeave={() => setBubblePaused(false)}
                onClick={() => {
                  if (activeBubble.isRare) {
                    onNavigateSection?.('contact')
                  } else {
                    triggerNextBubbleNow()
                  }
                }}
                className={`absolute z-30 max-w-[205px] cursor-pointer rounded-[3px] border px-2.5 py-1.5 text-left font-mono text-[10px] font-semibold leading-snug shadow-[0_8px_20px_rgba(23,23,23,0.16)] sm:max-w-[235px] sm:px-3 sm:py-1.5 sm:text-[11px] ${
                  activeBubble.slotClass
                } ${
                  BUBBLE_TONES[activeBubble.tone] || BUBBLE_TONES.amber
                } ${
                  bubblePhase === 'in' ? 'photo-bubble-in' : 'photo-bubble-out'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {activeBubble.isRare ? (
                    <Sparkles className="h-3 w-3 shrink-0 text-[#C82E6B]" />
                  ) : (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-75" />
                  )}
                  <span>{activeBubble.text}</span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  if (reducedMotion) {
    return (
      <section
        id="hero"
        className="relative overflow-hidden border-b border-[#171717]/10 py-14 sm:py-20 lg:py-24"
      >
        {heroBody}
      </section>
    )
  }

  return (
    <section
      id="hero"
      ref={runwayRef}
      className="relative h-[245vh] sm:h-[255vh]"
    >
      {/* Sticky full-viewport paper-tear stage */}
      <div
        className="sticky top-14 h-[calc(100svh-3.5rem)] w-full overflow-hidden"
        style={{ contain: 'layout style paint' }}
      >
        {/* UNDERLYING NOTEBOOK SHOWCASE COLLAGE (keeps main warm ruled paper background!) */}
        <div
          ref={underLayerRef}
          className={`absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-[#FAF9F5] px-3 py-3 sm:px-6 sm:py-4 will-change-[opacity] ${
            upperCleared ? 'z-30' : 'z-0'
          }`}
          style={{
            backgroundImage:
              'linear-gradient(to bottom, rgba(23, 23, 23, 0.055) 1px, transparent 1px)',
            backgroundSize: '100% 30px',
            opacity: 0,
            visibility: 'hidden',
          }}
        >
          {/* Giant editorial watermark with chasing letter-by-letter color lights -> full color finale */}
          <div
            ref={watermarkRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-2 flex flex-col items-center select-none text-center sm:top-3 will-change-transform"
            style={{ opacity: 0 }}
          >
            <p className="font-display text-6xl font-black uppercase leading-[0.84] tracking-tight sm:text-8xl md:text-[7.5rem]">
              {Array.from(ARCHIVE_TEXT).map((char, charIdx) => {
                if (char === ' ') {
                  return (
                    <span
                      key={`space-${charIdx}`}
                      className="inline-block w-[0.22em]"
                    >
                      {' '}
                    </span>
                  )
                }

                const letterOrder = ARCHIVE_LETTER_INDICES.indexOf(charIdx)
                const isAllLit = archiveStep >= ARCHIVE_LETTER_INDICES.length
                const isCurrentLit = !isAllLit && archiveStep === letterOrder
                const isLit = isAllLit || isCurrentLit
                const letterColor =
                  ARCHIVE_COLORS[
                    (letterOrder + archiveColorShift) % ARCHIVE_COLORS.length
                  ]

                return (
                  <span
                    key={`${char}-${charIdx}`}
                    style={{
                      color: isLit ? letterColor : 'rgba(23, 23, 23, 0.085)',
                      opacity: isAllLit ? 0.55 : isCurrentLit ? 0.85 : 1,
                      transform: isCurrentLit
                        ? 'translate3d(0, -4px, 0) scale(1.06)'
                        : 'translate3d(0, 0, 0) scale(1)',
                    }}
                    className="inline-block transition-[color,opacity,transform] duration-200"
                  >
                    {char}
                  </span>
                )
              })}
            </p>
          </div>

          {/* Center Showcase Assembly: Left Satellites (desktop only) + Rich Angled Bento Wall + Right Satellites (desktop only) */}
          <div className="relative z-10 flex w-full max-w-[1220px] items-center justify-center">
            {/* LEFT FLOATING SATELLITE CARDS (mounted only on desktop >= 1024px so mobile doesn't decode hidden images) */}
            {isDesktop && (
              <div
                ref={leftSatRef}
                className="mr-3 flex w-44 shrink-0 flex-col gap-2.5 will-change-transform"
                style={{ opacity: 0 }}
              >
                {/* Satellite 1: GrowthSkill Tracker */}
                <button
                  type="button"
                  onClick={() => onOpenExperience?.('growthskill')}
                  className="group cursor-pointer overflow-hidden rounded-lg border border-[#171717]/20 bg-white p-2 text-left shadow-[0_10px_24px_rgba(23,23,23,0.1)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-0 hover:border-[#171717]"
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="rounded-[2px] bg-[#F5C842] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#171717]">
                      Tracker
                    </span>
                    <ArrowUpRight className="h-3 w-3 text-[#525252] group-hover:text-[#171717]" />
                  </div>
                  <div className="h-20 w-full overflow-hidden rounded-[4px] border border-[#171717]/10 bg-[#F5F3EC]">
                    <img
                      src="/images/growthskill-timeline-tracker.png"
                      alt="GrowthSkill task tracker"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-left-top"
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] font-semibold text-[#171717]">
                    GrowthSkill · Dec 2026
                  </p>
                </button>

                {/* Satellite 2: Education */}
                {education && (
                  <button
                    type="button"
                    onClick={() => onNavigateSection?.('education')}
                    className="group cursor-pointer rounded-lg border border-[#171717]/20 bg-[#D6F0DF] p-2.5 text-left shadow-[0_10px_24px_rgba(23,23,23,0.08)] transition-transform duration-200 hover:-translate-y-1 hover:border-[#171717]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-[2px] bg-[#14532D] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                        {education.gpa}
                      </span>
                      <ArrowUpRight className="h-3 w-3 text-[#14532D]" />
                    </div>
                    <p className="mt-1.5 font-display text-lg font-black uppercase leading-tight text-[#171717]">
                      {education.institution}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] text-[#14532D]">
                      {education.degree}
                    </p>
                  </button>
                )}

                {/* Satellite 3: About Note */}
                {about && (
                  <button
                    type="button"
                    onClick={() => onNavigateSection?.('about')}
                    className="group cursor-pointer rounded-lg border border-[#171717]/18 bg-[#FCECC2] p-2.5 text-left shadow-[0_8px_20px_rgba(23,23,23,0.08)] transition-transform duration-200 hover:-translate-y-1 hover:border-[#171717]"
                  >
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#78490A]">
                      About Me
                    </span>
                    <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-[#171717]">
                      {about.body}
                    </p>
                  </button>
                )}
              </div>
            )}

            {/* CENTER TILTED SHOWCASE COLLAGE (no backdrop-blur on moving layer for 60fps Android GPU compositing) */}
            <div
              ref={collageRef}
              className="relative w-full max-w-[800px] overflow-hidden rounded-2xl border-2 border-[#171717]/15 bg-white/95 p-2.5 shadow-[0_16px_40px_rgba(23,23,23,0.11)] sm:p-3.5 will-change-transform"
              style={{ opacity: 0 }}
            >
              {/* TOP ROW (drifts slightly left on scroll) */}
              <div
                ref={topRowRef}
                className="grid grid-cols-12 gap-2 sm:gap-3 will-change-transform"
              >
                {/* Tile 1: Pusat Karir Team Photo + Impact */}
                {expPusatKarir && (
                  <button
                    type="button"
                    onClick={() => onOpenExperience?.(expPusatKarir.id)}
                    className="group relative col-span-5 flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#171717]/18 bg-[#FCECC2] p-2.5 text-left shadow-xs transition-transform duration-200 hover:z-20 hover:scale-[1.03] sm:col-span-4 sm:p-3"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="rounded-[2px] bg-[#2956CC] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                        Work Exp
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#171717]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <div className="my-1.5 h-16 w-full overflow-hidden rounded-md border border-[#171717]/12 bg-white sm:my-2 sm:h-24">
                      <img
                        src="/images/pusat-karir-team.jpg"
                        alt="Pusat Karir UIN Jakarta team"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <p className="font-display text-lg font-black uppercase leading-none text-[#171717] sm:text-xl">
                        Pusat Karir
                      </p>
                      <p className="mt-1 font-mono text-[9px] font-semibold text-[#14532D] sm:text-[10px]">
                        +60% Participation · 47 staff
                      </p>
                    </div>
                  </button>
                )}

                {/* Tile 2 (Centerpiece): GrowthSkill Bootcamp + Real Excel Poster */}
                {projBootcamp && (
                  <button
                    type="button"
                    onClick={() => onOpenProject?.(projBootcamp.id)}
                    className="group relative col-span-7 flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#171717]/20 bg-[#FAF9F5] p-2.5 text-left shadow-xs transition-transform duration-200 hover:z-20 hover:scale-[1.03] sm:col-span-5 sm:p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-[2px] bg-[#171717] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#F5C842]">
                        Project 01 · GrowthSkill
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#171717]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    <div className="my-1.5 grid grid-cols-1 items-center gap-2 sm:my-2 sm:grid-cols-[1.15fr_0.85fr] sm:gap-2.5">
                      <div>
                        <h3 className="font-display text-xl font-black uppercase leading-[0.92] tracking-tight text-[#171717] sm:text-2xl">
                          {projBootcamp.title}
                        </h3>
                        <p className="mt-1 font-mono text-[9px] font-medium text-[#525252] sm:text-[10px]">
                          {projBootcamp.role}
                        </p>
                        <span className="mt-1.5 inline-block rounded-[2px] bg-[#D6F0DF] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#14532D] sm:text-[10px]">
                          {projBootcamp.outcome}
                        </span>
                      </div>

                      <div className="h-16 overflow-hidden rounded-md border border-[#171717]/12 bg-[#1E824C]/10 shadow-xs sm:h-28">
                        <img
                          src="/images/growthskill-excel-bootcamp.jpg"
                          alt="Microsoft Excel Bootcamp poster"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </button>
                )}

                {/* Tile 3 (Desktop Right): Training Camp 2025 (Vibrant Rose) */}
                {projTraining && (
                  <button
                    type="button"
                    onClick={() => onOpenProject?.(projTraining.id)}
                    className="group relative hidden cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#C82E6B] bg-[#C82E6B] p-3 text-left text-white shadow-xs transition-transform duration-200 hover:z-20 hover:scale-[1.03] sm:col-span-3 sm:flex"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-[2px] bg-white/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                        Project {projTraining.number}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-white/85" />
                    </div>
                    <div className="mt-2">
                      <h3 className="font-display text-xl font-black uppercase leading-[0.95]">
                        {projTraining.title}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] text-white/90">
                        {projTraining.role}
                      </p>
                    </div>
                    <p className="mt-2 rounded-[2px] bg-white/15 px-2 py-1 font-mono text-[9px] font-semibold">
                      120 participants · 5 divisions
                    </p>
                  </button>
                )}
              </div>

              {/* BOTTOM ROW (drifts slightly right on scroll for dynamic counter-motion) */}
              <div
                ref={bottomRowRef}
                className="mt-2 grid grid-cols-12 gap-2 sm:mt-3 sm:gap-3 will-change-transform"
              >
                {/* Tile 4: Career Compass Expo 2025 */}
                {projExpo && (
                  <button
                    type="button"
                    onClick={() => onOpenProject?.(projExpo.id)}
                    className="group col-span-6 flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#171717]/15 bg-[#F5C842] p-2.5 text-left text-[#171717] shadow-xs transition-transform duration-200 hover:z-20 hover:scale-[1.03] sm:col-span-4 sm:p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-[2px] bg-[#171717] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#FAF9F5]">
                        Project {projExpo.number}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                    <div className="mt-1.5">
                      <h3 className="font-display text-lg font-black uppercase leading-[0.95] sm:text-xl">
                        {projExpo.title}
                      </h3>
                      <p className="mt-1 font-mono text-[9px] font-bold sm:text-[10px]">
                        1,032 registered · 712 attended (68.99%)
                      </p>
                    </div>
                  </button>
                )}

                {/* Tile 5: Integrated Enterprise System + Jira Kanban Preview */}
                {projEnterprise && (
                  <button
                    type="button"
                    onClick={() => onOpenProject?.(projEnterprise.id)}
                    className="group relative col-span-6 flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#1E824C] bg-[#1E824C] p-2.5 text-left text-white shadow-xs transition-transform duration-200 hover:z-20 hover:scale-[1.03] sm:col-span-5 sm:p-3"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="rounded-[2px] bg-white/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                        Project {projEnterprise.number}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-white/80" />
                    </div>
                    <div className="mt-1.5 flex items-end justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-black uppercase leading-[0.95] sm:text-xl">
                          {projEnterprise.title}
                        </h3>
                        <p className="mt-1 font-mono text-[9px] text-white/90 sm:text-[10px]">
                          5 Modules · Passed testing
                        </p>
                      </div>
                      <div className="hidden h-12 w-16 shrink-0 overflow-hidden rounded-[4px] border border-white/25 bg-white sm:block">
                        <img
                          src="/images/ies-jira-kanban.jpg"
                          alt="Integrated Enterprise System Jira Kanban"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </button>
                )}

                {/* Tile 6: Skills Sticker Cluster */}
                <button
                  type="button"
                  onClick={() => onNavigateSection?.('skills')}
                  className="group col-span-12 flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#2956CC] bg-[#2956CC] p-2.5 text-left text-white shadow-xs transition-transform duration-200 hover:z-20 hover:scale-[1.03] sm:col-span-3 sm:p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-[2px] bg-[#F5C842] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#171717]">
                      Skills
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/80" />
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {skills.map((group, gIdx) => (
                      <span
                        key={group.id}
                        className={`rounded-[3px] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase ${
                          gIdx === 0
                            ? '-rotate-2 bg-[#F5C842] text-[#171717]'
                            : gIdx === 1
                              ? 'rotate-1 bg-white text-[#171717]'
                              : '-rotate-1 bg-[#1E824C] text-white'
                        }`}
                      >
                        {group.name}
                      </span>
                    ))}
                  </div>
                </button>
              </div>
            </div>

            {/* RIGHT FLOATING SATELLITE CARDS (mounted only on desktop >= 1024px) */}
            {isDesktop && (
              <div
                ref={rightSatRef}
                className="ml-3 flex w-44 shrink-0 flex-col gap-2.5 will-change-transform"
                style={{ opacity: 0 }}
              >
                {/* Satellite 4: Timeline Calendar Preview */}
                <button
                  type="button"
                  onClick={() => onOpenExperience?.('pusat-karir')}
                  className="group cursor-pointer overflow-hidden rounded-lg border border-[#171717]/20 bg-white p-2 text-left shadow-[0_10px_24px_rgba(23,23,23,0.1)] transition-transform duration-200 hover:-translate-y-1 hover:border-[#171717]"
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="rounded-[2px] bg-[#2956CC] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                      Timeline
                    </span>
                    <ArrowUpRight className="h-3 w-3 text-[#525252]" />
                  </div>
                  <div className="h-20 w-full overflow-hidden rounded-[4px] border border-[#171717]/10 bg-white">
                    <img
                      src="/images/pusat-karir-timeline.png"
                      alt="Program timeline"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] font-semibold text-[#171717]">
                    7 Programs Monitored
                  </p>
                </button>

                {/* Satellite 5: Organization (HIMSI) */}
                {organization && (
                  <button
                    type="button"
                    onClick={() => onNavigateSection?.('organization')}
                    className="group cursor-pointer rounded-lg border border-[#171717]/20 bg-[#DCE8FC] p-2.5 text-left shadow-[0_10px_24px_rgba(23,23,23,0.08)] transition-transform duration-200 hover:-translate-y-1 hover:border-[#171717]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-[2px] bg-[#2956CC] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                        {organization.shortOrganization ||
                          organization.organization}
                      </span>
                      <ArrowUpRight className="h-3 w-3 text-[#1E3A8A]" />
                    </div>
                    <p className="mt-1.5 font-display text-lg font-black uppercase leading-tight text-[#171717]">
                      {organization.role}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] text-[#1E3A8A]">
                      {organization.period}
                    </p>
                  </button>
                )}

                {/* Satellite 6: Explore All Projects */}
                <button
                  type="button"
                  onClick={() => onNavigateSection?.('projects')}
                  className="group cursor-pointer rounded-lg border border-[#171717] bg-[#171717] p-2.5 text-left text-[#FAF9F5] shadow-[3px_3px_0_#F5C842] transition-transform duration-200 hover:-translate-y-1"
                >
                  <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#F5C842]">
                    Full Archive
                  </span>
                  <div className="mt-1 flex items-end justify-between">
                    <p className="font-display text-2xl font-black uppercase leading-none">
                      {projects.length} Projects
                    </p>
                    <ArrowUpRight className="h-4 w-4 text-[#F5C842]" />
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Bottom Navigation Dock + Clear "Keep Scrolling" Cue */}
          <div
            ref={dockRef}
            className="relative z-20 mt-3 flex flex-col items-center gap-2 sm:mt-4 will-change-transform"
            style={{ opacity: 0 }}
          >
            {sections.length > 0 && (
              <div className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-[#171717]/20 bg-white/95 px-2.5 py-1 shadow-[0_6px_20px_rgba(23,23,23,0.08)] sm:gap-1.5 sm:px-3.5">
                {sections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => onNavigateSection?.(sec.id)}
                    className="cursor-pointer rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#262626] transition-colors hover:bg-[#F5C842] hover:text-[#171717] sm:px-2.5 sm:py-1 sm:text-[11px]"
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={handleContinueToAbout}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#171717]/25 bg-[#F5C842] px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#171717] shadow-xs transition-transform hover:-translate-y-0.5 sm:text-[11px] ${
                archiveCaptured ? 'scale-105 ring-2 ring-[#171717]/25' : ''
              }`}
            >
              <ArrowDown className="h-3 w-3 animate-bounce" />
              {archiveCaptured
                ? 'Scroll again to continue to About'
                : 'Click any card above or scroll again to continue'}
              <ArrowDown className="h-3 w-3 animate-bounce" />
            </button>
          </div>
        </div>

        {/* UPPER TORN SHEET: Main Hero Cover (Ihsan Ramadhan + Photo) — GPU transform only, zero per-frame drop-shadow! */}
        <div
          ref={upperSheetRef}
          className={`absolute inset-x-0 top-0 z-20 flex flex-col justify-between will-change-transform ${
            upperCleared ? 'pointer-events-none' : ''
          }`}
          style={{
            height: '84%',
            transformOrigin: '12% 100%',
            backfaceVisibility: 'hidden',
          }}
        >
          {/* Ruled notebook upper sheet surface */}
          <div
            className="flex flex-1 flex-col justify-center bg-[#FAF9F5] pt-4 pb-2 sm:pt-8"
            style={{
              backgroundImage:
                'linear-gradient(to bottom, rgba(23, 23, 23, 0.055) 1px, transparent 1px)',
              backgroundSize: '100% 30px',
            }}
          >
            {heroBody}
          </div>

          {/* Jagged hand-torn bottom edge of upper Hero sheet (lightweight SVG shadow stroke instead of costly CSS filter) */}
          <div className="relative -mb-[22px] h-[44px] w-full shrink-0">
            <svg
              viewBox="0 0 1200 44"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="block h-full w-full"
            >
              <path
                ref={upperShadowPathRef}
                d={TEAR_LINE_PATH}
                transform="translate(0, 4)"
                fill="none"
                stroke="#171717"
                strokeOpacity="0"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d={UPPER_TEAR_FILL} fill="#FAF9F5" />
              <path
                ref={upperEdgePathRef}
                d={TEAR_LINE_PATH}
                fill="none"
                stroke="#DFDACB"
                strokeWidth="0"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={upperDashPathRef}
                d={TEAR_LINE_PATH}
                fill="none"
                stroke="#171717"
                strokeOpacity="0.28"
                strokeWidth="1.25"
                strokeDasharray="6 6"
              />
            </svg>

            {/* Gliding Scissors marker ripping left-to-right across the perforation */}
            <div
              ref={scissorsRef}
              aria-hidden="true"
              style={{ left: '2%', opacity: 0 }}
              className="pointer-events-none absolute top-1/2 z-30 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full border border-[#171717] bg-[#F5C842] p-1.5 text-[#171717] shadow-md will-change-[left,opacity]"
            >
              <Scissors className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>

        {/* LOWER TORN SCRAP STRIP: Interlocks seamlessly at p=0, splits & drops as you scroll */}
        <div
          ref={lowerSheetRef}
          className={`absolute inset-x-0 bottom-0 z-10 flex flex-col will-change-transform ${
            upperCleared ? 'pointer-events-none' : ''
          }`}
          style={{
            height: '16%',
            transformOrigin: '88% 0%',
            backfaceVisibility: 'hidden',
          }}
        >
          {/* Matching complementary jagged top edge of lower scrap */}
          <div className="relative -mt-[22px] h-[44px] w-full shrink-0">
            <svg
              viewBox="0 0 1200 44"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="block h-full w-full"
            >
              <path d={LOWER_TEAR_FILL} fill="#FAF9F5" />
              <path
                ref={lowerEdgePathRef}
                d={TEAR_LINE_PATH}
                fill="none"
                stroke="#D8D2C2"
                strokeWidth="0"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Lower scrap body with Scroll-to-Tear prompt */}
          <div
            className="flex flex-1 items-center justify-center border-b border-[#171717]/10 bg-[#FAF9F5] px-4 pb-3"
            style={{
              backgroundImage:
                'linear-gradient(to bottom, rgba(23, 23, 23, 0.055) 1px, transparent 1px)',
              backgroundSize: '100% 30px',
            }}
          >
            <button
              ref={promptBtnRef}
              type="button"
              onClick={handleTearToArchive}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-sm border border-dashed border-[#171717]/30 bg-white/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#262626] transition-colors hover:border-[#171717] hover:bg-[#F5C842] hover:text-[#171717]"
            >
              <Scissors className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              <span ref={promptTextRef}>Scroll down to tear open</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
