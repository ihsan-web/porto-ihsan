import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { content } from './data/content'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience, Organization } from './components/ExperienceAndOrg'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Education } from './components/Education'
import { ContactFooter } from './components/ContactFooter'
import { DetailView } from './components/DetailView'
import { DetailTransitionOverlay } from './components/DetailTransitionOverlay'
import { SectionDivider } from './components/SectionDivider'
import { SidesOfMe } from './components/SidesOfMe'
import { HallOfCertificates } from './components/HallOfCertificates'

function parseDetailRoute(hash) {
  const match = hash.match(
    /^#\/(experience|projects|organization)\/([^/?#]+)$/,
  )
  if (!match) return null
  const [, type, id] = match
  const list =
    type === 'experience'
      ? content.experience.items
      : type === 'organization'
        ? content.organization.items
        : content.projects.items
  const item = list.find((entry) => entry.id === id)
  if (!item) return null
  return { type, id, item, items: list }
}

export default function App() {
  const [route, setRoute] = useState(() => parseDetailRoute(window.location.hash))
  const [activeSection, setActiveSection] = useState('hero')
  const [openExperienceId, setOpenExperienceId] = useState(
    content.experience.items[0]?.id ?? null,
  )
  const [openProjectId, setOpenProjectId] = useState(
    content.projects.items[0]?.id ?? null,
  )
  const [openOrganizationId, setOpenOrganizationId] = useState(
    content.organization.items[0]?.id ?? null,
  )
  const [transitionTarget, setTransitionTarget] = useState(null)
  const [detailRevealReady, setDetailRevealReady] = useState(true)
  const returnScrollYRef = useRef(null)
  const pendingScrollTargetRef = useRef(null)
  const wasOnDetailRef = useRef(Boolean(parseDetailRoute(window.location.hash)))

  const bypassHeroDetent = useCallback((durationMs = 2200) => {
    window.__portfolioBypassDetentUntil = Date.now() + durationMs
    window.dispatchEvent(new CustomEvent('portfolio:bypass-detent'))
  }, [])

  const scrollInstantTo = useCallback((top) => {
    try {
      window.scrollTo({ top, left: 0, behavior: 'instant' })
    } catch {
      window.scrollTo(0, top)
    }
  }, [])

  const handleTransitionStartExit = useCallback(() => {
    setDetailRevealReady(true)
  }, [])

  const handleTransitionComplete = useCallback(() => {
    setTransitionTarget(null)
    setDetailRevealReady(true)
  }, [])

  // Sync with browser Back / Forward & hash changes
  useEffect(() => {
    const handleRouteChange = () => {
      const next = parseDetailRoute(window.location.hash)
      if (!next && wasOnDetailRef.current) {
        const savedY = returnScrollYRef.current
        if (typeof savedY === 'number') {
          returnScrollYRef.current = null
          bypassHeroDetent(2200)
          pendingScrollTargetRef.current = { type: 'position', top: savedY }
        }
      }
      wasOnDetailRef.current = Boolean(next)
      setRoute(next)
      if (next) {
        scrollInstantTo(0)
      }
    }

    window.addEventListener('hashchange', handleRouteChange)
    window.addEventListener('popstate', handleRouteChange)
    return () => {
      window.removeEventListener('hashchange', handleRouteChange)
      window.removeEventListener('popstate', handleRouteChange)
    }
  }, [bypassHeroDetent, scrollInstantTo])

  // Synchronously restore exact scroll position or target section right after main page mounts (before paint)
  useLayoutEffect(() => {
    if (route) return
    const target = pendingScrollTargetRef.current
    if (!target) return
    pendingScrollTargetRef.current = null

    const applyScroll = () => {
      if (target.type === 'position') {
        bypassHeroDetent(1800)
        scrollInstantTo(target.top)
      } else if (target.type === 'section') {
        if (target.id === 'hero') {
          scrollInstantTo(0)
        } else {
          bypassHeroDetent(1800)
          const el = document.getElementById(target.id)
          if (el) {
            const top = Math.max(
              0,
              el.getBoundingClientRect().top + window.scrollY - 64,
            )
            scrollInstantTo(top)
          } else {
            scrollInstantTo(0)
          }
        }
      }
    }

    // Apply immediately before first paint, then re-verify on next frame after layout settles
    applyScroll()
    const rafId = window.requestAnimationFrame(applyScroll)
    return () => window.cancelAnimationFrame(rafId)
  }, [route, bypassHeroDetent, scrollInstantTo])

  // Track active section on main page
  useEffect(() => {
    if (route) {
      setActiveSection(route.type)
      return
    }

    const ids = content.navigation.map((item) => item.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [route])

  const openDetail = (type, id) => {
    if (!route) {
      returnScrollYRef.current = window.scrollY
    }
    wasOnDetailRef.current = true

    if (type === 'experience') setOpenExperienceId(id)
    if (type === 'projects') setOpenProjectId(id)
    if (type === 'organization') setOpenOrganizationId(id)

    const list =
      type === 'experience'
        ? content.experience.items
        : type === 'organization'
          ? content.organization.items
          : content.projects.items
    const item = list.find((entry) => entry.id === id)
    if (item) {
      setDetailRevealReady(false)
      setTransitionTarget({
        item,
        kindLabel:
          type === 'experience'
            ? 'Role'
            : type === 'organization'
              ? 'Organization'
              : 'Project',
      })
    }

    window.location.hash = `#/${type}/${id}`
    scrollInstantTo(0)
  }

  const handleBackToPortfolio = () => {
    const fallbackSection = route?.type || 'hero'
    const savedY = returnScrollYRef.current
    returnScrollYRef.current = null
    wasOnDetailRef.current = false
    setTransitionTarget(null)
    setDetailRevealReady(true)

    if (typeof savedY === 'number') {
      bypassHeroDetent(2200)
      pendingScrollTargetRef.current = { type: 'position', top: savedY }
      window.history.pushState(null, '', `#${fallbackSection}`)
      setRoute(null)
    } else {
      navigateToMainSection(fallbackSection)
    }
  }

  const navigateToMainSection = (sectionId = 'hero') => {
    returnScrollYRef.current = null
    if (sectionId !== 'hero') {
      bypassHeroDetent(2200)
    }
    if (route) {
      wasOnDetailRef.current = false
      setTransitionTarget(null)
      setDetailRevealReady(true)
      pendingScrollTargetRef.current = { type: 'section', id: sectionId }
      window.history.pushState(
        null,
        '',
        sectionId === 'hero' ? '#hero' : `#${sectionId}`,
      )
      setRoute(null)
    } else {
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <div className="min-h-screen text-[#171717]">
      {transitionTarget && (
        <DetailTransitionOverlay
          key={transitionTarget.item.id}
          item={transitionTarget.item}
          kindLabel={transitionTarget.kindLabel}
          onStartExit={handleTransitionStartExit}
          onComplete={handleTransitionComplete}
        />
      )}

      <Navbar
        items={content.navigation}
        activeId={activeSection}
        onNavigateSection={navigateToMainSection}
      />

      {route ? (
        <main className="py-10 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <DetailView
              item={route.item}
              items={route.items}
              backLabel="Back to Portfolio"
              kindLabel={
                route.type === 'experience'
                  ? 'Role'
                  : route.type === 'organization'
                    ? 'Organization'
                    : 'Project'
              }
              onBack={handleBackToPortfolio}
              onSelect={(nextId) => openDetail(route.type, nextId)}
              contact={content.contact}
              ownerName={content.hero.name}
              revealReady={detailRevealReady}
            />
          </div>
        </main>
      ) : (
        <>
          <main>
            <Hero
              data={content.hero}
              about={content.about}
              sections={content.navigation.filter((item) => item.id !== 'hero')}
              projects={content.projects.items}
              experiences={content.experience.items}
              education={content.education.items[0]}
              organization={content.organization.items[0]}
              skills={content.skills.groups}
              onNavigateSection={navigateToMainSection}
              onOpenProject={(id) => openDetail('projects', id)}
              onOpenExperience={(id) => openDetail('experience', id)}
            />
            <SectionDivider number="01" label="About" accent="rose" />
            <About data={content.about} />
            <SectionDivider number="02" label="Education" accent="emerald" />
            <Education data={content.education} />
            <SectionDivider number="03" label="Work Experience" accent="amber" />
            <Experience
              data={content.experience}
              openId={openExperienceId}
              onToggleOpen={(id) =>
                setOpenExperienceId((cur) => (cur === id ? null : id))
              }
              onOpenDetail={(id) => openDetail('experience', id)}
            />
            <SectionDivider number="04" label="Projects" accent="cobalt" />
            <Projects
              data={content.projects}
              openId={openProjectId}
              onToggleOpen={(id) =>
                setOpenProjectId((cur) => (cur === id ? null : id))
              }
              onOpenDetail={(id) => openDetail('projects', id)}
            />
            <SectionDivider number="05" label="Organization" accent="emerald" />
            <Organization
              data={content.organization}
              openId={openOrganizationId}
              onToggleOpen={(id) =>
                setOpenOrganizationId((cur) => (cur === id ? null : id))
              }
              onOpenDetail={(id) => openDetail('organization', id)}
            />
            <SidesOfMe data={content.sidesOfMe} />
            <SectionDivider number="06" label="Skills" accent="amber" />
            <Skills data={content.skills} />
            <SectionDivider number="07" label="Certificates" accent="cobalt" />
            <HallOfCertificates data={content.certificates} />
            <SectionDivider number="08" label="Contact" accent="charcoal" />
          </main>
          <ContactFooter
            data={content.contact}
            ownerName={content.hero.name}
          />
        </>
      )}
    </div>
  )
}
