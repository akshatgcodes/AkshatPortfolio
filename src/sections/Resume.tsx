import { ArrowUpRight } from 'lucide-react'
import { GhostButton, SolidButton } from '../components/Buttons'
import { FadeIn } from '../components/FadeIn'
import { resume } from '../data/profile'

// The one-page resume: key facts on the left, a preview of the page on the right that opens the PDF.
export function Resume() {
  return (
    <section id="resume" className="bg-ink px-5 pb-24 pt-8 sm:px-8 md:px-10 md:pb-32">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-[32px] border border-mist/15 p-5 sm:rounded-[44px] sm:p-8 md:grid-cols-[1fr_minmax(0,380px)] md:items-center md:gap-14 md:p-10">
        <FadeIn>
          <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-mist/60 sm:text-sm">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#B600A8]" />
            Resume · updated {resume.updated}
          </p>
          <h3 className="font-medium uppercase leading-none text-mist" style={{ fontSize: 'clamp(1.6rem, 3.4vw, 3rem)' }}>
            Everything on <span className="text-mist/50">one page</span>
          </h3>

          <ul className="mt-8 divide-y divide-mist/10 border-y border-mist/10">
            {resume.highlights.map((h) => (
              <li key={h.value} className="flex items-baseline justify-between gap-4 py-4">
                <span className="text-base font-medium uppercase text-mist sm:text-lg">{h.value}</span>
                <span className="text-right text-xs uppercase tracking-widest text-mist/50">{h.detail}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <SolidButton href={resume.file} download={resume.downloadName}>
              Download PDF
            </SolidButton>
            <GhostButton href={resume.file}>Open full page</GhostButton>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <a
            href={resume.file}
            target="_blank"
            rel="noreferrer"
            data-cursor="view"
            aria-label="Open Akshat Gupta's resume (PDF)"
            className="group relative block overflow-hidden rounded-2xl border border-mist/15 bg-white shadow-[0_20px_60px_rgba(118,33,176,0.25)]"
          >
            <img
              src={resume.preview}
              alt="First page of Akshat Gupta's resume"
              width={1123}
              height={1570}
              loading="lazy"
              className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-mist opacity-0 transition-opacity group-hover:opacity-100">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </FadeIn>
      </div>
    </section>
  )
}
