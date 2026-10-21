import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/projects'

// One labelled row of project screenshots drifting with the scroll, so each frame says what
// it is instead of reading as background texture.
const frames = projects.map((p) => ({ slug: p.slug, name: p.name, category: p.category, href: p.live }))

export function Marquee() {
  const ref = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY
      setOffset((window.scrollY - top + window.innerHeight) * 0.25)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section ref={ref} className="overflow-hidden bg-ink pb-10 pt-16 sm:pt-20" aria-label="Project screenshots">
      <div className="flex w-max gap-3" style={{ transform: `translateX(${-offset}px)`, willChange: 'transform' }}>
        {[...frames, ...frames].map((f, i) => (
          <a
            key={i}
            href={f.href}
            target="_blank"
            rel="noreferrer"
            tabIndex={i < frames.length ? 0 : -1}
            aria-hidden={i >= frames.length}
            data-cursor="view"
            className="group w-[260px] shrink-0 sm:w-[340px]"
          >
            <img
              src={`/projects/${f.slug}-1.webp`}
              alt={`${f.name} screenshot`}
              loading="lazy"
              decoding="async"
              width={340}
              height={213}
              className="aspect-[16/10] w-full rounded-2xl object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <p className="mt-2.5 flex justify-between px-1 text-xs uppercase tracking-[0.15em]">
              <span className="font-medium text-mist">{f.name}</span>
              <span className="text-mist/55">{f.category}</span>
            </p>
          </a>
        ))}
      </div>
    </section>
  )
}
