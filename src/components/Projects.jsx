import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react'
import { Reveal } from './Reveal'

const THEME_STYLES = {
  charcoal: {
    tab: 'bg-[#191919] text-[#FAF9F5]',
    header: 'bg-[#191919] text-[#FAF9F5]',
    muted: 'text-[#FAF9F5]/75',
    pill: 'bg-[#F5C842] text-[#171717]',
    iconWrap: 'bg-white/12 text-[#FAF9F5]',
    border: 'border-[#191919]',
  },
  amber: {
    tab: 'bg-[#F5C842] text-[#171717]',
    header: 'bg-[#F5C842] text-[#171717]',
    muted: 'text-[#171717]/75',
    pill: 'bg-[#171717] text-[#FAF9F5]',
    iconWrap: 'bg-[#171717]/12 text-[#171717]',
    border: 'border-[#171717]/25',
  },
  cobalt: {
    tab: 'bg-[#2956CC] text-white',
    header: 'bg-[#2956CC] text-white',
    muted: 'text-white/90',
    pill: 'bg-white/20 text-white',
    iconWrap: 'bg-white/15 text-white',
    border: 'border-[#2956CC]',
  },
  emerald: {
    tab: 'bg-[#1E824C] text-white',
    header: 'bg-[#1E824C] text-white',
    muted: 'text-white/90',
    pill: 'bg-white/20 text-white',
    iconWrap: 'bg-white/15 text-white',
    border: 'border-[#1E824C]',
  },
  rose: {
    tab: 'bg-[#C82E6B] text-white',
    header: 'bg-[#C82E6B] text-white',
    muted: 'text-white/90',
    pill: 'bg-white/20 text-white',
    iconWrap: 'bg-white/15 text-white',
    border: 'border-[#C82E6B]',
  },
  paper: {
    tab: 'bg-[#171717] text-[#FAF9F5]',
    header: 'bg-white text-[#171717]',
    muted: 'text-[#525252]',
    pill: 'bg-[#FCECC2] text-[#171717] border border-[#171717]/15',
    iconWrap: 'bg-[#171717]/8 text-[#171717]',
    border: 'border-[#171717]/25',
  },
}

export function Projects({ data, openId, onToggleOpen, onOpenDetail }) {
  return (
    <section
      id="projects"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-5xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-6xl">
                {data.heading}
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#525252]">
              Select a folder to inspect details
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {data.items.map((project, index) => {
            const isOpen = openId === project.id
            const style =
              THEME_STYLES[project.theme] || THEME_STYLES.charcoal
            const validGallery = Array.isArray(project.gallery)
              ? project.gallery.filter((img) => Boolean(img?.src))
              : []
            const hasGallery = validGallery.length > 0
            const hasTopRowBoth = Boolean(
              project.role && project.problemOrGoal,
            )

            return (
              <Reveal key={project.id} delay={index * 45}>
                <article className="group">
                  {/* Angled Manila Folder Tab */}
                  <div className="flex items-end">
                    <div
                      className={`folder-tab inline-flex items-center gap-2.5 pl-4 pr-7 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${style.tab}`}
                    >
                      <span>Project {project.number}</span>
                      {project.period && (
                        <>
                          <span aria-hidden="true" className="opacity-50">
                            ·
                          </span>
                          <span className="opacity-90">{project.period}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Folder Card Shell */}
                  <div
                    className={`overflow-hidden rounded-b-sm rounded-tr-sm border ${style.border} bg-white shadow-[0_6px_22px_rgba(23,23,23,0.06)] transition-shadow duration-200 ${
                      isOpen ? 'shadow-[0_12px_30px_rgba(23,23,23,0.1)]' : ''
                    }`}
                  >
                    {/* Clickable Accordion Header */}
                    <button
                      type="button"
                      id={`project-trigger-${project.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`project-panel-${project.id}`}
                      onClick={() => onToggleOpen(project.id)}
                      className={`flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-5 text-left transition-opacity sm:items-center sm:px-7 sm:py-6 ${style.header}`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-3xl font-extrabold uppercase leading-none tracking-tight sm:text-4xl">
                            {project.title}
                          </h3>
                          {project.badge && (
                            <span
                              className={`inline-flex items-center rounded-[2px] px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wide ${style.pill}`}
                            >
                              {project.badge}
                            </span>
                          )}
                        </div>

                        {(project.organization || project.role) && (
                          <div
                            className={`mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium ${style.muted}`}
                          >
                            {project.organization && (
                              <span>{project.organization}</span>
                            )}
                            {project.organization && project.role && (
                              <span aria-hidden="true" className="opacity-50">
                                /
                              </span>
                            )}
                            {project.role && <span>{project.role}</span>}
                          </div>
                        )}
                      </div>

                      <span
                        className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm transition-transform duration-300 sm:mt-0 ${style.iconWrap} ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown className="h-5 w-5" />
                      </span>
                    </button>

                    {/* Expandable Detail Panel (In-place Accordion) */}
                    <div
                      id={`project-panel-${project.id}`}
                      role="region"
                      aria-labelledby={`project-trigger-${project.id}`}
                      data-open={isOpen}
                      className="accordion-panel"
                    >
                      <div className="accordion-inner">
                        <div className="space-y-4 border-t border-[#171717]/10 bg-[#FAF9F5]/65 p-5 sm:p-7">
                          {/* Row 1: Role & Problem/Goal pastel sticky cards */}
                          {(project.role || project.problemOrGoal) && (
                            <div
                              className={`grid gap-4 ${
                                hasTopRowBoth ? 'sm:grid-cols-2' : 'grid-cols-1'
                              }`}
                            >
                              {project.role && (
                                <div className="relative rounded-[2px] bg-[#DCE8FC] p-4 text-[#171717]">
                                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A]/80">
                                    Role
                                  </span>
                                  <p className="mt-1.5 text-base font-semibold leading-snug text-[#171717]">
                                    {project.role}
                                  </p>
                                </div>
                              )}

                              {project.problemOrGoal && (
                                <div className="relative rounded-[2px] bg-[#FCECC2] p-4 text-[#171717]">
                                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#78490A]/80">
                                    {project.problemOrGoalLabel || 'Goal'}
                                  </span>
                                  <p className="mt-1.5 text-sm leading-relaxed text-[#171717] sm:text-[15px]">
                                    {project.problemOrGoal}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Row 2: What I Did */}
                          {project.whatIDid && (
                            <div className="rounded-[2px] border border-[#171717]/12 bg-white p-4 sm:p-5">
                              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                                What I Did
                              </span>
                              <p className="mt-2 text-sm leading-[1.75] text-[#262626] sm:text-[15px]">
                                {project.whatIDid}
                              </p>
                            </div>
                          )}

                          {/* Row 2b: Idea (for concept case studies) */}
                          {project.idea && (
                            <div className="rounded-[2px] bg-[#FADCE6] p-4 sm:p-5">
                              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#831843]/80">
                                Idea
                              </span>
                              <p className="mt-1.5 text-sm leading-[1.75] text-[#171717] sm:text-[15px]">
                                {project.idea}
                              </p>
                            </div>
                          )}

                          {/* Row 3: Outcome Highlight Callout */}
                          {project.outcome && (
                            <div className="relative rounded-[2px] bg-[#D6F0DF] p-4 sm:p-5">
                              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#14532D]/80">
                                Outcome
                              </span>
                              <p className="mt-1.5 text-base font-bold leading-snug text-[#171717] sm:text-lg">
                                {project.outcome}
                              </p>
                            </div>
                          )}

                          {/* Action Buttons: Open Dedicated Detail Page + Optional Case Study Link */}
                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <a
                              href={`#/projects/${project.id}`}
                              onClick={(e) => {
                                e.preventDefault()
                                onOpenDetail(project.id)
                              }}
                              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#171717] bg-[#171717] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAF9F5] shadow-[3px_3px_0_#F5C842] transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#F5C842]"
                            >
                              View Full Details
                              <ArrowRight className="h-3.5 w-3.5" />
                            </a>

                            {project.caseStudy &&
                              (project.caseStudy.url ? (
                                <a
                                  href={project.caseStudy.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 rounded-sm border border-[#171717]/30 bg-white px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#171717] transition-all hover:-translate-y-0.5 hover:border-[#171717] hover:bg-[#F5C842]/30"
                                >
                                  {project.caseStudy.label}
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              ) : (
                                <span
                                  role="button"
                                  aria-disabled="true"
                                  title="Add your Notion link in src/data/content.js"
                                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-sm border border-dashed border-[#171717]/35 bg-white px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#525252]"
                                >
                                  {project.caseStudy.label}
                                  <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                                </span>
                              ))}
                          </div>

                          {/* Optional Image Gallery Slot (hidden automatically when empty) */}
                          {hasGallery && (
                            <div className="pt-2">
                              <span className="mb-3 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                                Gallery
                              </span>
                              <div className="grid gap-4 sm:grid-cols-2">
                                {validGallery.map((image, imgIdx) => (
                                  <figure
                                    key={`${project.id}-img-${imgIdx}`}
                                    className="overflow-hidden rounded-[2px] border border-[#171717]/12 bg-white p-2 shadow-xs"
                                  >
                                    <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-[2px] bg-[#F5F3EC]">
                                      <img
                                        src={image.src}
                                        alt={image.alt || project.title}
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
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
