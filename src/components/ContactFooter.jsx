import { useState } from 'react'
import { ArrowUp, Check, Copy, ExternalLink, Mail } from 'lucide-react'
import { Reveal } from './Reveal'

export function ContactFooter({ data, ownerName }) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: open mail client if clipboard is unavailable
      window.location.href = `mailto:${data.email}`
    }
  }

  return (
    <footer id="contact" className="pt-16 pb-10 sm:pt-24 sm:pb-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            {/* Reference-inspired selection bounding box around CONTACT */}
            <div className="selection-frame mb-8">
              <span
                className="selection-handle -left-1 -top-1"
                aria-hidden="true"
              />
              <span
                className="selection-handle -right-1 -top-1"
                aria-hidden="true"
              />
              <span
                className="selection-handle -bottom-1 -left-1"
                aria-hidden="true"
              />
              <span
                className="selection-handle -bottom-1 -right-1"
                aria-hidden="true"
              />
              <h2 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight text-[#171717] sm:text-6xl">
                {data.heading}
              </h2>
            </div>

            {/* Reference-inspired Warm Sticky-Note Card */}
            <div className="relative w-full max-w-lg rounded-[2px] border border-[#171717]/15 bg-[#F6E2A5] p-6 text-left shadow-[0_12px_28px_rgba(23,23,23,0.1)] sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 -rotate-1 bg-white/70 shadow-xs"
              />

              <div className="space-y-4">
                <div>
                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]/65">
                    Email
                  </span>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${data.email}`}
                      className="break-all text-base font-bold text-[#171717] underline decoration-[#171717]/30 underline-offset-4 transition-colors hover:decoration-[#171717] sm:text-lg"
                    >
                      {data.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#171717]/20 bg-white/75 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:bg-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#2DA86A]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[#171717]/15 pt-5">
                  <a
                    href={`mailto:${data.email}`}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#171717] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAF9F5] transition-transform hover:-translate-y-0.5"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send Email
                  </a>

                  <a
                    href={data.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#171717] bg-white px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#171717] transition-transform hover:-translate-y-0.5"
                  >
                    {data.linkedin.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Footer Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#171717]/12 pt-6 font-mono text-xs text-[#525252] sm:flex-row">
          <p>{ownerName}</p>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${data.email}`}
              className="transition-colors hover:text-[#171717]"
            >
              Email
            </a>
            <a
              href={data.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#171717]"
            >
              {data.linkedin.label}
            </a>
            <a
              href="#hero"
              className="inline-flex items-center gap-1 text-[#171717] transition-opacity hover:opacity-70"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
