import { useEffect, useRef, useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { Reveal } from './Reveal'

function parseGpa(gpaText = '') {
  const match = gpaText.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/)
  if (!match) return null
  const current = parseFloat(match[1])
  const max = parseFloat(match[2])
  if (!max) return null
  return {
    current: match[1],
    max: match[2],
    percent: Math.min(100, Math.round((current / max) * 1000) / 10),
  }
}

export function Education({ data }) {
  const cardRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [activeMilestone, setActiveMilestone] = useState('current')

  useEffect(() => {
    const node = cardRef.current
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
      { threshold: 0.15 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const primaryItem = data.items[0]
  const parsedPrimaryGpa = parseGpa(primaryItem?.gpa)

  return (
    <section
      id="education"
      ref={cardRef}
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-[240px_1fr] md:items-start md:gap-10 lg:grid-cols-[260px_1fr]">
            {/* Left Column: Heading + Tactile GPA Stamp */}
            <div>
              <h2 className="font-display text-4xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-5xl">
                {data.heading}
              </h2>

              {parsedPrimaryGpa && (
                <div className="sticker-card relative mt-5 inline-flex -rotate-2 flex-col rounded-[2px] border border-[#1E824C]/30 bg-[#D6F0DF] px-4 py-3 shadow-[0_6px_16px_rgba(23,23,23,0.06)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-12 -translate-x-1/2 rotate-2 bg-white/75"
                  />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#14532D]/80">
                    Current GPA
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-black leading-none tracking-tight text-[#171717]">
                      {parsedPrimaryGpa.current}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#14532D]">
                      / {parsedPrimaryGpa.max}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Layered Interactive Academic Credential Card */}
            <div className="space-y-4">
              {data.items.map((item) => {
                const gpaInfo = parseGpa(item.gpa)
                return (
                  <div key={item.id} className="relative">
                    {/* Tilted paper backing layer */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 -rotate-[0.7deg] rounded-sm border border-[#171717]/10 bg-[#DCE8FC]/60"
                    />

                    <div className="relative rounded-sm border border-[#171717]/15 bg-white p-6 shadow-[0_10px_28px_rgba(23,23,23,0.07)] sm:p-7">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-2.5 right-8 h-4 w-16 rotate-2 bg-[#F9DFA0]/85 shadow-xs"
                      />

                      {/* Header Row */}
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-3.5">
                          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[#171717]/15 bg-[#F5C842] text-[#171717] shadow-[2px_2px_0_#171717]">
                            <GraduationCap className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold tracking-tight text-[#171717] sm:text-xl">
                              {item.degree}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-[#525252] sm:text-base">
                              {item.institution}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex w-fit shrink-0 rounded-[2px] border border-[#171717]/12 bg-[#FAF9F5] px-2.5 py-1 font-mono text-xs font-medium text-[#262626]">
                          {item.period}
                        </span>
                      </div>

                      {/* Interactive Academic Journey Milestones */}
                      <div className="mt-6 rounded-[2px] border border-[#171717]/10 bg-[#FAF9F5]/90 p-4">
                        <div className="mb-3 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                          <span>Academic Timeline</span>
                          <span className="text-[#171717]">
                            {activeMilestone === 'start'
                              ? 'Started Aug 2024'
                              : activeMilestone === 'current'
                                ? 'Fifth-semester'
                                : 'Expected Jul 2028'}
                          </span>
                        </div>

                        <div className="relative flex items-center justify-between gap-2">
                          <div
                            aria-hidden="true"
                            className="absolute left-3 right-3 top-1/2 h-0.5 -translate-y-1/2 bg-[#171717]/15"
                          />
                          <div
                            aria-hidden="true"
                            style={{ width: inView ? '52%' : '0%' }}
                            className="absolute left-3 top-1/2 h-0.5 -translate-y-1/2 bg-[#2956CC] transition-[width] duration-700 ease-out"
                          />

                          {[
                            { id: 'start', label: 'Aug 2024', tone: 'bg-[#171717] text-[#FAF9F5]' },
                            { id: 'current', label: '5th Semester', tone: 'bg-[#F5C842] text-[#171717]' },
                            { id: 'expected', label: 'Jul 2028 (exp.)', tone: 'bg-[#DCE8FC] text-[#1E3A8A]' },
                          ].map((node) => {
                            const isSelected = activeMilestone === node.id
                            return (
                              <button
                                key={node.id}
                                type="button"
                                onClick={() => setActiveMilestone(node.id)}
                                aria-pressed={isSelected}
                                className={`relative z-10 cursor-pointer rounded-[2px] border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-all sm:text-[11px] ${
                                  isSelected
                                    ? `${node.tone} border-[#171717] shadow-[2px_2px_0_rgba(23,23,23,0.18)] -translate-y-0.5`
                                    : 'border-[#171717]/20 bg-white text-[#525252] hover:border-[#171717] hover:text-[#171717]'
                                }`}
                              >
                                {node.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {/* Animated GPA Progress Bar */}
                      {gpaInfo && (
                        <div className="mt-4 rounded-[2px] border border-[#1E824C]/20 bg-[#D6F0DF]/45 p-4">
                          <div className="mb-2 flex items-center justify-between font-mono text-xs font-semibold text-[#14532D]">
                            <span>{item.gpa}</span>
                            <span>{gpaInfo.percent}%</span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-[2px] border border-[#14532D]/25 bg-white p-0.5">
                            <div
                              style={{
                                width: inView ? `${gpaInfo.percent}%` : '0%',
                              }}
                              className="h-full rounded-[1px] bg-[#1E824C] transition-[width] duration-700 ease-out"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
