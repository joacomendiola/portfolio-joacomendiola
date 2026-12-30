import { profile } from '../data'

function MailIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 6h16v12H4V6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m4 7 8 7 8-7" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#1E1E1E] px-6 py-5 text-white sm:px-8">
      <div className="border-t border-white/10 pt-4">
        <p className="mb-3 text-[22px] font-extrabold tracking-[-0.02em]">Contact me:</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/72">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 transition-colors duration-200 hover:text-white"
          >
            <span className="text-[#66a3ff] transition-transform duration-200 group-hover:-translate-y-0.5">
              <MailIcon />
            </span>
            <span className="border-b border-white/20 pb-0.5 group-hover:border-[#66a3ff]">{profile.email}</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
