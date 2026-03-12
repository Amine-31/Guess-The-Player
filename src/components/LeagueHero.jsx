import { Shield, Sparkles, Trophy } from 'lucide-react'
import { leagues } from '../data/leagues'

export function LeagueHero({ started, playerNames, round, winningScore }) {
  const matchupReady = started && playerNames.one && playerNames.two

  return (
    <section className="surface-card relative overflow-hidden rounded-[2rem] px-5 py-5 sm:px-6 sm:py-6">
      <div className="pitch-lines absolute inset-0 opacity-35" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/8 to-transparent" />
      <div className="relative flex flex-col gap-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="soft-ring flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.35rem] border border-white/10 bg-white/6 p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:h-[4.5rem] sm:w-[4.5rem]">
                  <img
                    src="/logo.png"
                    alt="Guess The Player app logo"
                    className="h-full w-full object-contain drop-shadow-[0_0_18px_rgba(77,241,210,0.25)]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/42">Official Match App</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h2 className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-white sm:text-3xl">
                      Guess The Player
                    </h2>
                    <span className="status-pill bg-white/7 text-white/72">Football mobile edition</span>
                  </div>
                </div>
              </div>

              <span className="eyebrow self-start sm:self-center">
                <Sparkles size={16} className="text-strike-400" />
                Premium Football Duel
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/75">
                <Shield size={18} className="text-grass-400" />
                <span className="text-sm uppercase tracking-[0.28em] text-white/55">
                  Secret picks. Touch-first rounds. Race to glory.
                </span>
              </div>

              <div className="space-y-2">
                <h1 className="font-display text-4xl font-bold uppercase leading-none tracking-[0.06em] text-white sm:text-5xl">
                  {matchupReady ? `${playerNames.one} vs ${playerNames.two}` : 'Guess The Player'}
                </h1>
                <p className="max-w-xl text-sm leading-6 text-white/72 sm:text-base">
                  Lock in one football star each, keep the identity hidden, and wait for the first
                  reveal. Whoever exposes their player first hands the point to the rival.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:min-w-80 sm:grid-cols-2">
            <div className="soft-ring rounded-[1.5rem] border border-white/8 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-white/45">Current Round</p>
              <p className="mt-2 font-display text-4xl font-bold leading-none text-white">{round}</p>
              <p className="mt-2 text-sm text-white/58">Fresh secrets every round.</p>
            </div>

            <div className="soft-ring rounded-[1.5rem] border border-white/8 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-white/45">Match Target</p>
              <p className="mt-2 flex items-end gap-2 font-display text-4xl font-bold leading-none text-white">
                {winningScore}
                <span className="mb-1 text-base text-amber-300">pts</span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-white/58">
                <Trophy size={14} className="text-amber-300" />
                First player there wins.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {leagues.map((league) => (
            <article
              key={league.name}
              className="group soft-ring relative overflow-hidden rounded-[1.45rem] border border-white/8 bg-white/5 p-3.5 transition duration-200 hover:-translate-y-1 hover:border-white/14 hover:bg-white/7"
            >
              <div className={`absolute inset-0 opacity-80 blur-2xl ${league.glow}`} />
              <div className="relative flex items-center gap-3">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.1rem] border border-white/12 bg-gradient-to-br ${league.accent} p-2 shadow-lg shadow-black/25 transition duration-200 group-hover:scale-[1.03]`}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-[0.85rem] bg-white/94 p-1.5">
                    <img
                      src={league.logo}
                      alt={`${league.name} logo`}
                      className="max-h-full w-full object-contain"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-semibold uppercase tracking-[0.04em] text-white">
                    {league.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.22em] text-white/48">
                    {league.country}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
