import { education, projects, skills, stack, profile } from '../data'

function ArrowIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.9-1.33 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function SectionTitle({ children }: { children: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-white sm:text-[24px]">
        {children}
      </h2>
      <div className="mt-2 h-[2px] w-8 rounded-full bg-white/70" />
    </div>
  )
}

export function MainPanel() {
  return (
    <section className="grid lg:grid-cols-2">
      <div className="relative overflow-hidden bg-electric px-6 py-7 text-white sm:px-8 sm:py-8">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-16 -right-12 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute top-1/3 -left-16 h-52 w-52 rounded-full bg-[#003ec7]/55 blur-2xl" />
          <svg className="absolute -bottom-10 left-0 w-[140%] text-white/10" viewBox="0 0 900 260" fill="none">
            <path d="M0 190C120 150 170 70 290 95C410 120 430 220 560 205C690 190 730 100 900 130" stroke="currentColor" strokeWidth="2" />
            <path d="M0 230C130 200 180 120 300 145C420 170 450 255 580 235C700 215 760 140 900 165" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>

        <div className="relative">
          <div className="mb-7 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">
              <span className="h-px w-4 bg-white/45" />
              01 / Info
            </span>
          </div>

          <div className="mb-8">
            <SectionTitle>Proyectos destacados</SectionTitle>
            <div className="space-y-5">
              {projects.map((item) => (
                <article key={item.title} className="grid grid-cols-[84px_1fr] gap-3 sm:grid-cols-[96px_1fr]">
                  <p className="pt-0.5 font-mono text-[11px] italic tracking-wide text-white/65">
                    {item.period}
                  </p>
                  <div>
                    <h3 className="text-[16px] font-bold leading-tight text-white">{item.title}</h3>
                    <p className="mt-1 max-w-[34ch] text-[13px] leading-6 text-white/76">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <SectionTitle>Education</SectionTitle>
            <div className="space-y-4">
              {education.map((item) => (
                <article key={item.degree} className="grid grid-cols-[84px_1fr] gap-3 sm:grid-cols-[96px_1fr]">
                  <p className="pt-0.5 font-mono text-[11px] italic tracking-wide text-white/65">
                    {item.period}
                  </p>
                  <div>
                    <h3 className="text-[15px] font-bold leading-tight text-white">{item.degree}</h3>
                    <p className="mt-1 text-[13px] text-white/76">{item.place}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-navy px-6 py-7 text-white sm:px-8 sm:py-8">
        <div className="mb-8">
          <SectionTitle>Stack / Software</SectionTitle>
          <div className="grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-6">
            {stack.map((item) => (
              <div key={item.name} className="group flex flex-col items-center gap-2">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[12px] font-extrabold tracking-wide transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-white/25 group-hover:bg-white/[0.09]"
                  style={{ color: item.color }}
                  title={item.name}
                >
                  {item.abbr}
                </div>
                <span className="text-center text-[10px] font-medium leading-tight text-white/62 transition-colors duration-200 group-hover:text-white/90">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <SectionTitle>Technical Skills</SectionTitle>
          <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {skills.map((skill) => (
              <li key={skill} className="flex items-start gap-2.5 text-[13px] text-white/80">
                <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-[#5b8dff]" aria-hidden="true" />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionTitle>Portfolio / Links</SectionTitle>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group flex w-full max-w-[420px] items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0055FF] hover:bg-[#0055FF]/10 hover:shadow-[0_8px_24px_rgba(0,85,255,0.12)]"
          >
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-white/8 text-white/85 transition-colors duration-200 group-hover:bg-[#0055FF]/20 group-hover:text-white">
              <GitHubIcon />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-semibold text-white">GitHub</span>
              <span className="block truncate text-[12px] text-white/55">
                @joacomendiola · Ver repositorios y proyectos
              </span>
            </span>
            <span className="ml-auto flex-none text-white/45 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#66a3ff]">
              <ArrowIcon />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
