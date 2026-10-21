import { ArrowDown } from 'lucide-react'
import { GhostButton, PrimaryButton } from '../components/Buttons'
import { FadeIn } from '../components/FadeIn'
import { SoundControls, SoundWaves } from '../components/HeroSound'
import { Magnet } from '../components/Magnet'
import { MenuButton } from '../components/Nav'
import { RollText } from '../components/RollText'
import { Starfield } from '../components/Starfield'
import { navLinks } from '../data/nav'
import { highlights } from '../data/highlights'
import { profile } from '../data/profile'
import { useHeroSound } from '../lib/useHeroSound'

// Reading order: 1. the name (biggest), 2. what Akshat does + the tagline, 3. "View my work".
// Nav and the music controls are deliberately quieter than all three.
export function Hero({ onMenu }: { onMenu: () => void }) {
  const sound = useHeroSound()

  return (
    <section className="relative flex h-[100svh] min-h-[640px] flex-col" style={{ overflowX: 'clip' }}>
      <Starfield />

      <FadeIn as="nav" y={-20} className="relative z-20 flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="hidden text-sm font-medium uppercase tracking-[0.15em] text-mist/70 transition-colors hover:text-mist sm:block md:text-base"
          >
            <RollText text={l.label} />
          </a>
        ))}
        <span className="text-sm font-medium uppercase tracking-[0.15em] text-mist/70 sm:hidden">{profile.fullName}</span>
        {/* Below lg the music lives up here, so the fold keeps room for the pitch and CTA. */}
        <div className="flex items-center gap-3 sm:contents">
          <SoundControls sound={sound} className="!bg-transparent !p-0 lg:hidden [&>div:first-child]:hidden" />
          <MenuButton onClick={onMenu} className="sm:hidden" />
        </div>
      </FadeIn>

      <div className="overflow-hidden">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading mt-4 w-full text-center text-[min(19vw,9svh)] font-black uppercase leading-[0.88] tracking-tight sm:text-[min(15vw,9svh)] lg:-mt-2 lg:whitespace-nowrap lg:text-[min(13vw,24svh)] lg:leading-none"
        >
          <RollText text="Hi, i'm" />
          <br className="lg:hidden" />
          <span className="hidden lg:inline"> </span>
          <RollText text={profile.firstName} />
        </FadeIn>
      </div>

      <SoundWaves sound={sound} />

      {/* Below lg the photo is in the flow and takes whatever height is left between the name and
          the pitch, so it can never sit on the text. From lg it stands at the bottom, centred. */}
      <div className="relative z-10 flex min-h-0 flex-1 justify-center py-2 lg:absolute lg:bottom-0 lg:left-1/2 lg:w-[min(460px,58svh)] lg:flex-none lg:-translate-x-1/2 lg:py-0 xl:w-[min(520px,62svh)]">
        <FadeIn delay={0.6} y={30} className="h-full">
          <Magnet padding={150} strength={5} className="h-full">
            <img
              src={profile.photo}
              alt={profile.fullName}
              width={734}
              height={959}
              fetchPriority="high"
              draggable={false}
              className="h-full w-auto select-none object-contain [mask-image:linear-gradient(to_bottom,black_80%,transparent)] lg:h-auto lg:w-full lg:[mask-image:none]"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Desktop: the music sits on the wave line, away from the CTAs. */}
      <div className="absolute right-6 top-[52%] z-20 hidden -translate-y-1/2 md:right-10 lg:block">
        <FadeIn delay={0.8} y={0}>
          <SoundControls sound={sound} />
        </FadeIn>
      </div>

      {/* Who → what → why (proof) → what next, in that order. */}
      <div className="relative z-20 flex flex-col gap-5 px-6 pb-6 sm:pb-8 md:px-10 md:pb-10 lg:mt-auto lg:flex-row lg:items-end lg:justify-between">
        <FadeIn delay={0.35} y={20} data-wave-avoid className="flex max-w-[min(100%,460px)] flex-col gap-2.5 lg:max-w-[300px] xl:max-w-[400px]">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-mist/75 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B600A8]" aria-hidden="true" />
            {profile.role} · {profile.location}
          </p>
          <p className="font-normal leading-snug text-mist" style={{ fontSize: 'clamp(1.05rem, 1.5vw, 1.35rem)' }}>
            {profile.pitch}
          </p>
          <ul className="mt-1 grid grid-cols-3 gap-x-3 border-t border-mist/15 pt-3">
            {highlights.map((h) => (
              <li key={h.value}>
                <p className="text-[15px] font-medium leading-tight text-mist">{h.value}</p>
                <p className="mt-1 text-[11px] uppercase leading-tight tracking-[0.12em] text-mist/65 sm:text-xs">{h.detail}</p>
              </li>
            ))}
          </ul>
        </FadeIn>
        <FadeIn delay={0.5} y={20} data-wave-avoid className="flex flex-col gap-3 lg:items-end">
          <p className="hidden max-w-[30ch] text-right text-sm leading-snug text-mist/60 xl:block">“{profile.tagline}”</p>
          <div className="grid grid-cols-[1fr_auto] gap-3 sm:flex sm:items-center lg:flex-col lg:items-end xl:flex-row xl:items-center">
            <PrimaryButton href="#projects">
              View my work <ArrowDown className="h-4 w-4" />
            </PrimaryButton>
            <GhostButton href="#contact">Contact</GhostButton>
          </div>
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-mist/60 sm:text-xs">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#28c840]" aria-hidden="true" />
            {profile.availability}
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
