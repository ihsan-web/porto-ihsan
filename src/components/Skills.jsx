import { useState } from 'react'
import { Reveal } from './Reveal'

const GROUP_STYLES = {
  amber: {
    headerDot: 'bg-[#F5C842]',
    tag: 'bg-[#F5C842] text-[#171717] border-[#171717]/15',
    tabActive: 'bg-[#F5C842] text-[#171717] border-[#171717]',
  },
  cobalt: {
    headerDot: 'bg-[#2956CC]',
    tag: 'bg-[#2956CC] text-white border-[#2956CC]',
    tabActive: 'bg-[#2956CC] text-white border-[#2956CC]',
  },
  emerald: {
    headerDot: 'bg-[#1E824C]',
    tag: 'bg-[#1E824C] text-white border-[#1E824C]',
    tabActive: 'bg-[#1E824C] text-white border-[#1E824C]',
  },
  rose: {
    headerDot: 'bg-[#C82E6B]',
    tag: 'bg-[#C82E6B] text-white border-[#C82E6B]',
    tabActive: 'bg-[#C82E6B] text-white border-[#C82E6B]',
  },
}

export function Skills({ data }) {
  const [selectedGroup, setSelectedGroup] = useState('all')

  const visibleGroups =
    selectedGroup === 'all'
      ? data.groups
      : data.groups.filter((group) => group.id === selectedGroup)

  return (
    <section
      id="skills"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-[240px_1fr] md:items-start md:gap-10 lg:grid-cols-[260px_1fr]">
            <div>
              <h2 className="font-display text-4xl font-black uppercase leading-none tracking-tight text-[#171717] sm:text-5xl">
                {data.heading}
              </h2>

              {/* Interactive Category Filter Pills */}
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="mt-5 flex flex-wrap gap-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedGroup === 'all'}
                  onClick={() => setSelectedGroup('all')}
                  className={`cursor-pointer rounded-[2px] border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                    selectedGroup === 'all'
                      ? 'border-[#171717] bg-[#171717] text-[#FAF9F5]'
                      : 'border-[#171717]/20 bg-white text-[#525252] hover:border-[#171717] hover:text-[#171717]'
                  }`}
                >
                  All
                </button>
                {data.groups.map((group) => {
                  const style = GROUP_STYLES[group.color] || GROUP_STYLES.amber
                  const isActive = selectedGroup === group.id
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedGroup(group.id)}
                      className={`cursor-pointer rounded-[2px] border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                        isActive
                          ? style.tabActive
                          : 'border-[#171717]/20 bg-white text-[#525252] hover:border-[#171717] hover:text-[#171717]'
                      }`}
                    >
                      {group.name}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-6">
              {visibleGroups.map((group) => {
                const style = GROUP_STYLES[group.color] || GROUP_STYLES.amber
                return (
                  <div
                    key={group.id}
                    className="animate-[fadeIn_240ms_ease-out] rounded-sm border border-[#171717]/12 bg-white/90 p-5 shadow-[0_4px_16px_rgba(23,23,23,0.04)]"
                  >
                    <div className="mb-3.5 flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 rounded-[2px] ${style.headerDot}`}
                      />
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#262626]">
                        {group.name}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {group.tags.map((tag, idx) => (
                        <span
                          key={tag}
                          className={`sticker-card inline-flex items-center rounded-[3px] border px-3.5 py-2 text-sm font-semibold shadow-[0_2px_0_rgba(23,23,23,0.12)] ${
                            idx % 2 === 0
                              ? 'hover:-rotate-1'
                              : 'hover:rotate-1'
                          } ${style.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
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
