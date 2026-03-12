import { ArrowUpRight, Github } from 'lucide-react'

export function AppFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="surface-card mt-auto rounded-[1.75rem] px-4 py-4 sm:px-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1rem] border border-white/10 bg-white/6 p-2 shadow-[0_14px_32px_rgba(0,0,0,0.32)]">
            <img src="/logo.png" alt="Guess The Player logo" className="h-full w-full object-contain" />
          </div>

          <div className="min-w-0">
            <p className="font-display text-xl font-bold uppercase tracking-[0.08em] text-white">
              Guess The Player
            </p>
            <p className="text-sm text-white/54">
              Premium football duel experience. © {currentYear}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <p className="text-xs uppercase tracking-[0.24em] text-white/40">Created by Amine-31</p>
          <a
            href="https://github.com/Amine-31"
            target="_blank"
            rel="noreferrer noopener"
            className="footer-link"
            aria-label="View Amine-31 GitHub profile"
          >
            <Github size={18} />
            View GitHub
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
