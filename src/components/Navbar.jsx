import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navbar({ items, activeId, onNavigateSection }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const progressBarRef = useRef(null)

  const navItems = items.filter((item) => item.id !== 'contact')
  const contactItem = items.find((item) => item.id === 'contact')

  useEffect(() => {
    let rafId = 0
    const updateProgress = () => {
      rafId = 0
      const bar = progressBarRef.current
      if (!bar) return
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const ratio =
        scrollable <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / scrollable))
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [activeId])

  const handleLinkClick = (event, id) => {
    setMobileOpen(false)
    if (onNavigateSection) {
      event.preventDefault()
      onNavigateSection(id)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#171717]/12 bg-[#FAF9F5]/98 lg:bg-[#FAF9F5]/95 lg:backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* Left: compact brand mark + desktop folder-tab nav */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            aria-label="Ihsan Ramadhan — Home"
            className="mr-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#171717] font-mono text-[10px] font-semibold text-[#FAF9F5] transition-transform hover:scale-110 active:scale-95"
          >
            IR
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex lg:gap-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm px-2 py-1 font-mono text-[11px] font-medium uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-[#F5C842] text-[#171717] shadow-[0_1px_0_rgba(23,23,23,0.18)]'
                      : 'text-[#525252] hover:-translate-y-px hover:bg-[#171717]/6 hover:text-[#171717]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-[1px] transition-colors ${
                      isActive ? 'bg-[#171717]' : 'bg-[#171717]/30'
                    }`}
                  />
                  {item.label}
                </a>
              )
            })}
          </nav>
        </div>

        {/* Right: reference window accent dots + Contact button + mobile toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E84C88]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2DA86A]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5C842]" />
          </div>

          {contactItem && (
            <a
              href={`#${contactItem.id}`}
              onClick={(e) => handleLinkClick(e, contactItem.id)}
              className={`hidden items-center rounded-sm border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all lg:inline-flex ${
                activeId === contactItem.id
                  ? 'border-[#171717] bg-[#171717] text-[#FAF9F5]'
                  : 'border-[#171717]/25 bg-white text-[#171717] hover:-translate-y-px hover:border-[#171717] hover:bg-[#F5C842]'
              }`}
            >
              {contactItem.label}
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[#171717]/20 bg-white text-[#171717] transition-colors hover:bg-[#F5C842] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Live scroll progress bar (GPU scaleX, zero React re-renders during scroll) */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-[#171717]/6"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#F5C842] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="animate-[fadeIn_180ms_ease-out] border-t border-[#171717]/10 bg-[#FAF9F5] px-4 py-3 shadow-md lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {items.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex items-center gap-2 rounded-sm px-3 py-2 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#F5C842] text-[#171717]'
                      : 'border border-[#171717]/10 bg-white/80 text-[#262626] hover:bg-[#171717]/5'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-[1px] ${
                      isActive ? 'bg-[#171717]' : 'bg-[#171717]/30'
                    }`}
                  />
                  {item.label}
                </a>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
