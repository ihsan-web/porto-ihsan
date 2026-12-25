import { ArrowRight, ChevronDown, Clock } from 'lucide-react'
import { Reveal } from './Reveal'

const EXPERIENCE_THEMES = {
  amber: {
    dot: 'bg-[#F5C842]',
    tab: 'bg-[#F5C842] text-[#171717]',
    accentBar: 'border-l-[#F5C842]',
    orgText: 'text-[#9A6700]',
    border: 'border-[#171717]/20',
  },
  cobalt: {
    dot: 'bg-[#2956CC]',
    tab: 'bg-[#2956CC] text-white',
    accentBar: 'border-l-[#2956CC]',
    orgText: 'text-[#2956CC]',
    border: 'border-[#171717]/20',
  },
  emerald: {
    dot: 'bg-[#1E824C]',
    tab: 'bg-[#1E824C] text-white',
    accentBar: 'border-l-[#1E824C]',
    orgText: 'text-[#1E824C]',
    border: 'border-[#171717]/20',
  },
  rose: {
    dot: 'bg-[#C82E6B]',
    tab: 'bg-[#C82E6B] text-white',
    accentBar: 'border-l-[#C82E6B]',
    orgText: 'text-[#C82E6B]',
    border: 'border-[#171717]/20',
  },
}

export function Experience({ data, openId, onToggleOpen, onOpenDetail }) {
  return (
    <section
      id="experience"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap items-end gap-4 sm:gap-5">
              <h2 className="font-display text-5xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-6xl">
                {data.heading}
              </h2>

              {data.totalDuration && (
                <div className="sticker-card relative inline-flex -rotate-1 items-center gap-2.5 rounded-[2px] border border-[#171717]/20 bg-[#FCECC2] px-3.5 py-2 shadow-[3px_3px_0_rgba(23,23,23,0.12)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 left-1/2 h-3 w-10 -translate-x-1/2 rotate-2 bg-white/80"
                  />
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] bg-[#171717] text-[#F5C842]">
                    <Clock className="h-3.5 w-3.5" />
                  </span>
                  <div className="leading-none">
                    <span className="block font-mono text-[9px] font-semibold uppercase tracking-wider text-[#78490A]">
                      {data.totalDurationLabel || 'Total Experience'}
                    </span>
                    <span className="mt-0.5 block font-display text-2xl font-black uppercase leading-none tracking-tight text-[#171717]">
                      {data.totalDuration}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <p className="font-mono text-xs uppercase tracking-wider text-[#525252]">
              Select a role to inspect details
            </p>
          </div>
        </Reveal>

        <ol className="relative space-y-6 border-l-2 border-[#171717]/15 pl-5 sm:pl-8">
          {data.items.map((item, index) => {
            const isOpen = openId === item.id
            const style =
              EXPERIENCE_THEMES[item.accent] || EXPERIENCE_THEMES.amber
            const validGallery = Array.isArray(item.gallery)
              ? item.gallery.filter((img) => Boolean(img?.src))
              : []
            const hasGallery = validGallery.length > 0
            const hasTopRowBoth = Boolean(item.program && item.problemOrGoal)

            return (
              <Reveal key={item.id} delay={index * 55}>
                <li className="relative">
                  {/* Timeline marker dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[28px] top-9 h-3.5 w-3.5 rounded-full border-2 border-[#FAF9F5] ring-2 ring-[#171717]/15 sm:-left-[40px] ${style.dot}`}
                  />

                  {/* Angled Folder Tab */}
                  <div className="flex items-end">
                    <div
                      className={`folder-tab inline-flex items-center gap-2.5 pl-4 pr-7 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${style.tab}`}
                    >
                      {item.number && <span>Role {item.number}</span>}
                      {item.number && item.period && (
                        <span aria-hidden="true" className="opacity-50">
                          ·
                        </span>
                      )}
                      {item.period && <span>{item.period}</span>}
                    </div>
                  </div>

                  {/* Clickable Accordion Card */}
                  <div
                    className={`overflow-hidden rounded-b-sm rounded-tr-sm border ${style.border} border-l-4 ${style.accentBar} bg-white shadow-[0_6px_22px_rgba(23,23,23,0.06)] transition-shadow duration-200 ${
                      isOpen ? 'shadow-[0_12px_30px_rgba(23,23,23,0.1)]' : ''
                    }`}
                  >
                    <button
                      type="button"
                      id={`experience-trigger-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`experience-panel-${item.id}`}
                      onClick={() => onToggleOpen(item.id)}
                      className="flex w-full cursor-pointer items-start justify-between gap-4 bg-white px-5 py-5 text-left transition-colors hover:bg-[#FAF9F5]/80 sm:items-center sm:px-7 sm:py-6"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                          {item.role}
                        </h3>
                        <p
                          className={`mt-2 font-mono text-xs font-semibold uppercase tracking-wider sm:text-sm ${style.orgText}`}
                        >
                          {item.organization}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#171717]/6 text-[#171717] transition-transform duration-300 sm:mt-0 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      >
                        <ChevronDown className="h-5 w-5" />
                      </span>
                    </button>

                    {/* Expandable Summary Panel */}
                    <div
                      id={`experience-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`experience-trigger-${item.id}`}
                      data-open={isOpen}
                      className="accordion-panel"
                    >
                      <div className="accordion-inner">
                        <div className="space-y-4 border-t border-[#171717]/10 bg-[#FAF9F5]/65 p-5 sm:p-7">
                          {(item.program || item.problemOrGoal) && (
                            <div
                              className={`grid gap-4 ${
                                hasTopRowBoth ? 'sm:grid-cols-2' : 'grid-cols-1'
                              }`}
                            >
                              {item.program && (
                                <div className="rounded-[2px] bg-[#DCE8FC] p-4 text-[#171717]">
                                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A]/80">
                                    Key Initiative
                                  </span>
                                  <p className="mt-1.5 text-base font-semibold leading-snug text-[#171717]">
                                    {item.program}
                                  </p>
                                </div>
                              )}

                              {item.problemOrGoal && (
                                <div className="rounded-[2px] bg-[#FCECC2] p-4 text-[#171717]">
                                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#78490A]/80">
                                    {item.problemOrGoalLabel || 'Goal'}
                                  </span>
                                  <p className="mt-1.5 text-sm leading-relaxed text-[#171717] sm:text-[15px]">
                                    {item.problemOrGoal}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          {item.whatIDid && (
                            <div className="rounded-[2px] border border-[#171717]/12 bg-white p-4 sm:p-5">
                              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                                What I Did
                              </span>
                              <p className="mt-2 text-sm leading-[1.75] text-[#262626] sm:text-[15px]">
                                {item.whatIDid}
                              </p>
                            </div>
                          )}

                          {item.outcome && (
                            <div className="rounded-[2px] bg-[#D6F0DF] p-4 sm:p-5">
                              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#14532D]/80">
                                Outcome
                              </span>
                              <p className="mt-1.5 text-base font-bold leading-snug text-[#171717] sm:text-lg">
                                {item.outcome}
                              </p>
                            </div>
                          )}

                          {/* Action row: Open Dedicated Detail Page */}
                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <a
                              href={`#/experience/${item.id}`}
                              onClick={(e) => {
                                e.preventDefault()
                                onOpenDetail(item.id)
                              }}
                              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#171717] bg-[#171717] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAF9F5] shadow-[3px_3px_0_#F5C842] transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#F5C842]"
                            >
                              View Full Details
                              <ArrowRight className="h-3.5 w-3.5" />
                            </a>
                          </div>

                          {hasGallery && (
                            <div className="pt-2">
                              <span className="mb-3 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                                Gallery
                              </span>
                              <div className="grid gap-4 sm:grid-cols-2">
                                {validGallery.map((image, imgIdx) => (
                                  <figure
                                    key={`${item.id}-img-${imgIdx}`}
                                    className="overflow-hidden rounded-[2px] border border-[#171717]/12 bg-white p-2 shadow-xs"
                                  >
                                    <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-[2px] bg-[#F5F3EC]">
                                      <img
                                        src={image.src}
                                        alt={image.alt || item.role}
                                        loading="lazy"
                                        className="h-full w-full object-contain"
                                      />
                                    </div>
                                    {image.caption && (
                                      <figcaption className="mt-2 px-1 font-mono text-[11px] text-[#525252]">
                                        {image.caption}
                                      </figcaption>
                                    )}
                                  </figure>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export function Organization({ data, openId, onToggleOpen, onOpenDetail }) {
  return (
    <section id="organization" className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-5xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-6xl">
              {data.heading}
            </h2>
            <p className="font-mono text-xs uppercase tracking-wider text-[#525252]">
              Select a role to inspect details
            </p>
          </div>
        </Reveal>

        <ol className="relative space-y-6 border-l-2 border-[#171717]/15 pl-5 sm:pl-8">
          {data.items.map((item, index) => {
            const isOpen = openId === item.id
            const style =
              EXPERIENCE_THEMES[item.accent] || EXPERIENCE_THEMES.emerald
            const validGallery = Array.isArray(item.gallery)
              ? item.gallery.filter((img) => Boolean(img?.src))
              : []
            const hasGallery = validGallery.length > 0
            const hasTopRowBoth = Boolean(item.role && item.problemOrGoal)
            const hasOutcome =
              typeof item.outcome === 'string' &&
              item.outcome.trim().length > 0 &&
              item.outcome.trim().toUpperCase() !== '[ISI]'

            return (
              <Reveal key={item.id} delay={index * 55}>
                <li className="relative">
                  {/* Timeline marker dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[28px] top-9 h-3.5 w-3.5 rounded-full border-2 border-[#FAF9F5] ring-2 ring-[#171717]/15 sm:-left-[40px] ${style.dot}`}
                  />

                  {/* Angled Folder Tab */}
                  <div className="flex items-end">
                    <div
                      className={`folder-tab inline-flex items-center gap-2.5 pl-4 pr-7 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${style.tab}`}
                    >
                      {item.number && <span>Org {item.number}</span>}
                      {item.number && item.period && (
                        <span aria-hidden="true" className="opacity-50">
                          ·
                        </span>
                      )}
                      {item.period && <span>{item.period}</span>}
                    </div>
                  </div>

                  {/* Clickable Accordion Card */}
                  <div
                    className={`overflow-hidden rounded-b-sm rounded-tr-sm border ${style.border} border-l-4 ${style.accentBar} bg-white shadow-[0_6px_22px_rgba(23,23,23,0.06)] transition-shadow duration-200 ${
                      isOpen ? 'shadow-[0_12px_30px_rgba(23,23,23,0.1)]' : ''
                    }`}
                  >
                    <button
                      type="button"
                      id={`organization-trigger-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`organization-panel-${item.id}`}
                      onClick={() => onToggleOpen(item.id)}
                      className="flex w-full cursor-pointer items-start justify-between gap-4 bg-white px-5 py-5 text-left transition-colors hover:bg-[#FAF9F5]/80 sm:items-center sm:px-7 sm:py-6"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-[#171717] sm:text-4xl">
                          {item.role}
                        </h3>
                        <p
                          className={`mt-2 font-mono text-xs font-semibold uppercase tracking-wider sm:text-sm ${style.orgText}`}
                        >
                          {item.organization}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#171717]/6 text-[#171717] transition-transform duration-300 sm:mt-0 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      >
                        <ChevronDown className="h-5 w-5" />
                      </span>
                    </button>

                    {/* Expandable Summary Panel */}
                    <div
                      id={`organization-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`organization-trigger-${item.id}`}
                      data-open={isOpen}
                      className="accordion-panel"
                    >
                      <div className="accordion-inner">
                        <div className="space-y-4 border-t border-[#171717]/10 bg-[#FAF9F5]/65 p-5 sm:p-7">
                          {(item.role || item.problemOrGoal) && (
                            <div
                              className={`grid gap-4 ${
                                hasTopRowBoth ? 'sm:grid-cols-2' : 'grid-cols-1'
                              }`}
                            >
                              {item.role && (
                                <div className="rounded-[2px] bg-[#DCE8FC] p-4 text-[#171717]">
                                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A]/80">
                                    Role
                                  </span>
                                  <p className="mt-1.5 text-base font-semibold leading-snug text-[#171717]">
                                    {item.role}
                                  </p>
                                </div>
                              )}

                              {item.problemOrGoal && (
                                <div className="rounded-[2px] bg-[#FCECC2] p-4 text-[#171717]">
                                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#78490A]/80">
                                    {item.problemOrGoalLabel || 'Goal'}
                                  </span>
                                  <p className="mt-1.5 text-sm leading-relaxed text-[#171717] sm:text-[15px]">
                                    {item.problemOrGoal}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          {item.whatIDid && (
                            <div className="rounded-[2px] border border-[#171717]/12 bg-white p-4 sm:p-5">
                              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                                What I Did
                              </span>
                              <p className="mt-2 text-sm leading-[1.75] text-[#262626] sm:text-[15px]">
                                {item.whatIDid}
                              </p>
                            </div>
                          )}

                          {hasOutcome && (
                            <div className="rounded-[2px] bg-[#D6F0DF] p-4 sm:p-5">
                              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#14532D]/80">
                                Outcome
                              </span>
                              <p className="mt-1.5 text-base font-bold leading-snug text-[#171717] sm:text-lg">
                                {item.outcome}
                              </p>
                            </div>
                          )}

                          {/* Action row: Open Dedicated Detail Page */}
                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <a
                              href={`#/organization/${item.id}`}
                              onClick={(e) => {
                                e.preventDefault()
                                onOpenDetail(item.id)
                              }}
                              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#171717] bg-[#171717] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAF9F5] shadow-[3px_3px_0_#F5C842] transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#F5C842]"
                            >
                              View Full Details
                              <ArrowRight className="h-3.5 w-3.5" />
                            </a>
                          </div>

                          {hasGallery && (
                            <div className="pt-2">
                              <span className="mb-3 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                                Gallery
                              </span>
                              <div className="grid gap-4 sm:grid-cols-2">
                                {validGallery.map((image, imgIdx) => (
                                  <figure
                                    key={`${item.id}-img-${imgIdx}`}
                                    className="overflow-hidden rounded-[2px] border border-[#171717]/12 bg-white p-2 shadow-xs"
                                  >
                                    <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-[2px] bg-[#F5F3EC]">
                                      <img
                                        src={image.src}
                                        alt={image.alt || item.role}
                                        loading="lazy"
                                        className="h-full w-full object-contain"
                                      />
                                    </div>
                                    {image.caption && (
                                      <figcaption className="mt-2 px-1 font-mono text-[11px] text-[#525252]">
                                        {image.caption}
                                      </figcaption>
                                    )}
                                  </figure>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
