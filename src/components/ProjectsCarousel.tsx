import { useRef, useState } from 'react'

type ProjectSlide = {
  name: string
  image: string
  url: string
}

const slides: ProjectSlide[] = [
  {
    name: 'DAYTONA DROP',
    image: '/daytonadrop.webp',
    url: 'https://daytonadrop.com.ar/',
  },
  {
    name: 'WAVESCLOTHES',
    image: '/wavesclothes.webp',
    url: 'https://wavesclothes.pages.dev/',
  },
  {
    name: 'ATOMPARFUM',
    image: '/atomparfumPORTFOLIO.jpeg',
    url: 'https://atomparfum.pages.dev',
  },
]

function ArrowLeftIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 19 8 12l7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ProjectsCarousel() {
  const [active, setActive] = useState(1)
  const touchStartX = useRef<number | null>(null)
  const touchDeltaX = useRef(0)

  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length)
  const next = () => setActive((i) => (i + 1) % slides.length)

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX
    touchDeltaX.current = 0
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current
  }

  const handleTouchEnd = () => {
    const delta = touchDeltaX.current
    touchStartX.current = null
    touchDeltaX.current = 0
    if (Math.abs(delta) < 40) return
    if (delta < 0) next()
    else prev()
  }

  const getSlot = (index: number) => {
    const total = slides.length
    const rel = (index - active + total) % total
    if (rel === 0) return 'center'
    if (rel === 1) return 'right'
    return 'left'
  }

  const handleCardClick = (index: number) => {
    if (index === active) {
      const url = slides[index].url
      if (url && !url.startsWith('[')) {
        window.open(url, '_blank', 'noopener,noreferrer')
      }
    } else {
      setActive(index)
    }
  }

  return (
    <div className="mt-8 border-t border-electric/15 pt-8 sm:mt-10 sm:pt-10">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.2em] text-electric uppercase">
            Proyectos web
          </p>
          <p className="mt-1 text-[13px] text-ink/55">Algunos trabajos seleccionados</p>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={prev}
            aria-label="Proyecto anterior"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white text-ink/70 transition-all duration-200 hover:border-electric/40 hover:text-electric hover:shadow-[0_6px_16px_rgba(0,85,255,0.10)]"
          >
            <ArrowLeftIcon />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Proyecto siguiente"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white text-ink/70 transition-all duration-200 hover:border-electric/40 hover:text-electric hover:shadow-[0_6px_16px_rgba(0,85,255,0.10)]"
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>

      <div className="relative mx-auto max-w-[860px] px-1 sm:px-8">
        <button
          type="button"
          onClick={prev}
          aria-label="Proyecto anterior"
          className="absolute left-0 top-1/2 z-30 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-white/95 text-ink/70 shadow-sm transition-all duration-200 hover:border-electric/40 hover:text-electric sm:hidden"
        >
          <ArrowLeftIcon />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Proyecto siguiente"
          className="absolute right-0 top-1/2 z-30 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-white/95 text-ink/70 shadow-sm transition-all duration-200 hover:border-electric/40 hover:text-electric sm:hidden"
        >
          <ArrowRightIcon />
        </button>

        <div
          className="relative mx-auto max-w-[760px] overflow-hidden px-4 py-3 touch-pan-y select-none sm:px-10 sm:py-4"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="pointer-events-none invisible mx-auto w-[64%] max-w-[340px] sm:w-[46%]">
            <div className="aspect-[16/10]" />
            <div className="px-3 py-2.5 sm:px-4">
              <span className="block text-[13px]">.</span>
            </div>
          </div>

          {slides.map((slide, index) => {
            const slot = getSlot(index)
            const isActive = slot === 'center'
            const isLeft = slot === 'left'

            return (
              <button
                key={slide.name}
                type="button"
                onClick={() => handleCardClick(index)}
                aria-label={isActive ? `Abrir ${slide.name}` : `Ver ${slide.name}`}
                className={[
                  'group absolute left-1/2 top-1/2 w-[64%] max-w-[340px] -translate-y-1/2 rounded-2xl border bg-white text-left transition-all duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-electric sm:w-[46%]',
                  isActive
                    ? 'z-20 -translate-x-1/2 scale-100 border-electric/25 opacity-100 shadow-[0_18px_40px_rgba(20,30,48,0.16)]'
                    : isLeft
                      ? 'z-10 -translate-x-[90%] scale-[0.74] border-ink/10 opacity-60 blur-[2px] shadow-[0_8px_20px_rgba(20,30,48,0.08)] hover:opacity-75 sm:-translate-x-[102%] sm:scale-[0.8]'
                      : 'z-10 -translate-x-[10%] scale-[0.74] border-ink/10 opacity-60 blur-[2px] shadow-[0_8px_20px_rgba(20,30,48,0.08)] hover:opacity-75 sm:translate-x-[2%] sm:scale-[0.8]',
                ].join(' ')}
              >
                <div className="aspect-[16/10] overflow-hidden rounded-t-2xl bg-[#e9edf5]">
                  <img
                    src={slide.image}
                    alt={`Captura del proyecto ${slide.name}`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 rounded-b-2xl px-3 py-2.5 sm:px-4">
                  <span
                    className={[
                      'block truncate font-semibold tracking-[0.04em]',
                      isActive ? 'text-[13px] text-ink' : 'text-[12px] text-ink/70',
                    ].join(' ')}
                  >
                    {slide.name}
                  </span>
                  <span
                    className={[
                      'flex-none text-[11px] font-mono',
                      isActive ? 'text-electric' : 'text-ink/35',
                    ].join(' ')}
                    aria-hidden="true"
                  >
                    {isActive ? '↗' : '0' + (index + 1)}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        <div className="mt-2 flex items-center justify-center gap-2" aria-label="Posición del carrusel">
          {slides.map((slide, index) => (
            <button
              key={slide.name}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Ir a ${slide.name}`}
              aria-pressed={index === active}
              className={[
                'h-1.5 rounded-full transition-all duration-300',
                index === active ? 'w-6 bg-electric' : 'w-1.5 bg-ink/20 hover:bg-ink/35',
              ].join(' ')}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
