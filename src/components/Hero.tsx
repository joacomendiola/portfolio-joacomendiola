import photo from '../assets/joaco.webp'
import { profile } from '../data'
import { ProjectsCarousel } from './ProjectsCarousel'

function SmileSticker() {
  return (
    <svg
      className="h-8 w-8 text-electric"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="20" r="1.6" fill="currentColor" />
      <circle cx="30" cy="20" r="1.6" fill="currentColor" />
      <path
        d="M17 29c2.2 2.8 5 4.2 7 4.2s4.8-1.4 7-4.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Hero() {
  return (
    <section className="bg-paper px-6 py-5 text-ink sm:px-8 sm:py-5 lg:px-10 lg:py-6">
      <div className="grid items-center gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
        <div className="mx-auto flex w-full max-w-[220px] items-center justify-center">
          <div className="aspect-[4/4.6] w-full overflow-hidden rounded-3xl">
            <img
              src={photo}
              alt={`Foto de ${profile.name}`}
              className="h-full w-full object-cover object-[center_18%]"
            />
          </div>
        </div>

        <div className="max-w-2xl">
          <div className="mb-2 flex items-center gap-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-ink/70 uppercase">
              <span className="h-4 w-[3px] rounded-full bg-electric" aria-hidden="true" />
              <span>About me</span>
              <span className="h-4 w-[3px] rounded-full bg-electric" aria-hidden="true" />
            </div>
            <SmileSticker />
          </div>

          <p className="mb-1.5 text-[11px] font-semibold tracking-[0.22em] text-electric uppercase">
            Portfolio / 2026
          </p>
          <h1 className="max-w-[720px] text-[34px] font-extrabold leading-[0.95] tracking-[-0.04em] text-ink sm:text-[44px] lg:text-[52px]">
            {profile.name}
            <span className="text-electric">.</span>
          </h1>

          <div className="mt-3 mb-3">
            <span className="inline-block -rotate-2 rounded-sm bg-electric px-3 py-1 text-[12px] font-bold tracking-[0.06em] text-white shadow-[0_8px_18px_rgba(0,85,255,0.24)] transition-transform duration-200 hover:rotate-0 hover:scale-[1.03]">
              {profile.role}
            </span>
          </div>

          <p className="max-w-[600px] text-[14px] leading-6 text-[#3f4652] sm:text-[15px]">
            {profile.tagline}
          </p>

          <div className="mt-4 flex items-center gap-3">
            <span className="h-px flex-1 bg-electric" aria-hidden="true" />
            <span className="h-2 w-2 rotate-45 bg-electric" aria-hidden="true" />
          </div>
        </div>
      </div>

      <ProjectsCarousel />
    </section>
  )
}
