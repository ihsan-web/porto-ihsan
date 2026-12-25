import { useState } from 'react'
import { Reveal } from './Reveal'

const LENSES = [
  {
    id: 'background',
    label: 'Background',
    tabActive: 'bg-[#F5C842] text-[#171717] border-[#171717] translate-x-1',
    dot: 'bg-[#F5C842]',
    highlight: 'bg-[#FCECC2] text-[#171717]',
  },
  {
    id: 'experience',
    label: 'Strengths',
    tabActive: 'bg-[#2956CC] text-white border-[#2956CC] translate-x-1',
    dot: 'bg-[#2956CC]',
    highlight: 'bg-[#DCE8FC] text-[#171717]',
  },
  {
    id: 'goal',
    label: 'Career Focus',
    tabActive: 'bg-[#1E824C] text-white border-[#1E824C] translate-x-1',
    dot: 'bg-[#1E824C]',
    highlight: 'bg-[#D6F0DF] text-[#14532D]',
  },
]

const PILLARS = [
  { label: 'Leading Teams', lens: 'experience', tone: 'bg-[#DCE8FC] text-[#1E3A8A]' },
  { label: 'Coordinating Projects', lens: 'experience', tone: 'bg-[#FCECC2] text-[#78490A]' },
  { label: 'Monitoring Progress', lens: 'experience', tone: 'bg-[#FADCE6] text-[#831843]' },
  { label: 'Product Management', lens: 'goal', tone: 'bg-[#D6F0DF] text-[#14532D]' },
]

export function About({ data }) {
  const [activeLens, setActiveLens] = useState('background')

  // Split the exact bio cleanly to highlight matching phrases interactively without altering any words
  const body = data.body
  const partBackground =
    'Fifth-semester Information Systems student at UIN Syarif Hidayatullah Jakarta and Vice Chairman of HIMSI.'
  const partStrengths =
    'leading teams, coordinating projects, and monitoring program progress'
  const partGoal = 'building a career in Product Management'

  const canHighlight =
    body.includes(partBackground) &&
    body.includes(partStrengths) &&
    body.includes(partGoal)

  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-[240px_1fr] md:items-start md:gap-10 lg:grid-cols-[260px_1fr]">
            {/* Left Column: Heading + Stacked Reference-Style Interactive Index Tabs */}
            <div>
              <h2 className="font-display text-4xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-5xl">
                {data.heading}
              </h2>
              <span className="mt-3 inline-block -rotate-1 rounded-[2px] bg-[#F5C842] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                Profile
              </span>

              {/* Interactive Highlighter Lens Tabs */}
              <div
                role="tablist"
                aria-label="Highlight sections of About profile"
                className="mt-6 flex flex-wrap gap-2 md:flex-col"
              >
                {LENSES.map((lens) => {
                  const isActive = activeLens === lens.id
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveLens(lens.id)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-[2px] border px-3 py-2 text-left font-mono text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 ${
                        isActive
                          ? `${lens.tabActive} shadow-[2px_2px_0_rgba(23,23,23,0.16)]`
                          : 'border-[#171717]/15 bg-white/90 text-[#525252] hover:border-[#171717]/40 hover:text-[#171717]'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isActive ? 'bg-current' : lens.dot
                        }`}
                      />
                      {lens.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right Column: Layered Paper Stack Bio Card */}
            <div className="relative">
              {/* Tilted pastel paper backing layer for physical depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-[0.9deg] rounded-sm border border-[#171717]/10 bg-[#FCECC2]/55"
              />

              <div className="relative rounded-sm border border-[#171717]/15 bg-white p-6 shadow-[0_10px_28px_rgba(23,23,23,0.07)] sm:p-8">
                {/* Corner washi tapes */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 right-6 h-4 w-16 rotate-2 bg-[#B8D0F8]/80 shadow-xs"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 left-8 h-4 w-14 -rotate-2 bg-[#BCE4CA]/80 shadow-xs"
                />

                <div className="border-l-[3px] border-[#E84C88] pl-5 sm:pl-6">
                  {canHighlight ? (
                    <p className="text-base leading-[1.9] text-[#1F1F1F] sm:text-lg sm:leading-[1.95]">
                      <span
                        onClick={() => setActiveLens('background')}
                        className={`cursor-pointer rounded-[2px] px-0.5 py-0.5 transition-colors duration-300 ${
                          activeLens === 'background'
                            ? 'bg-[#FCECC2] font-medium text-[#171717]'
                            : 'hover:bg-[#FCECC2]/40'
                        }`}
                      >
                        {partBackground}
                      </span>{' '}
                      Experienced in{' '}
                      <span
                        onClick={() => setActiveLens('experience')}
                        className={`cursor-pointer rounded-[2px] px-0.5 py-0.5 transition-colors duration-300 ${
                          activeLens === 'experience'
                            ? 'bg-[#DCE8FC] font-medium text-[#171717]'
                            : 'hover:bg-[#DCE8FC]/40'
                        }`}
                      >
                        {partStrengths}
                      </span>
                      , with an interest in{' '}
                      <span
                        onClick={() => setActiveLens('goal')}
                        className={`cursor-pointer rounded-[2px] px-0.5 py-0.5 transition-colors duration-300 ${
                          activeLens === 'goal'
                            ? 'bg-[#D6F0DF] font-medium text-[#14532D]'
                            : 'hover:bg-[#D6F0DF]/40'
                        }`}
                      >
                        {partGoal}
                      </span>
                      .
                    </p>
                  ) : (
                    <p className="text-base leading-[1.85] text-[#1F1F1F] sm:text-lg">
                      {body}
                    </p>
                  )}
                </div>

                {/* Interactive Sticker Pillar Chips derived directly from the bio */}
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#171717]/10 pt-5">
                  {PILLARS.map((pillar) => {
                    const isHighlighted = activeLens === pillar.lens
                    return (
                      <button
                        key={pillar.label}
                        type="button"
                        onClick={() => setActiveLens(pillar.lens)}
                        className={`sticker-card cursor-pointer rounded-[2px] border px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
                          isHighlighted
                            ? `${pillar.tone} border-[#171717]/30 shadow-[2px_2px_0_rgba(23,23,23,0.14)] -translate-y-0.5`
                            : 'border-[#171717]/12 bg-[#FAF9F5] text-[#525252] hover:border-[#171717]/30 hover:text-[#171717]'
                        }`}
                      >
                        {pillar.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
