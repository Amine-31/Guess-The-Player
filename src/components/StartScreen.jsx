import { Play, SearchCheck, ShieldCheck, Users } from 'lucide-react'

export function StartScreen({ names, onNameChange, onStart }) {
  return (
    <section className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
      <article className="surface-card rounded-[1.85rem] px-5 py-5 sm:px-6 sm:py-6">
        <div className="space-y-5">
          <div className="soft-ring flex items-center gap-4 rounded-[1.45rem] border border-white/10 bg-white/5 p-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.25rem] border border-white/10 bg-white/6 p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
              <img
                src="/logo.png"
                alt="Guess The Player app logo"
                className="h-full w-full object-contain drop-shadow-[0_0_18px_rgba(77,241,210,0.22)]"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.28em] text-white/42">Official App Identity</p>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.08em] text-white">
                Guess The Player
              </h3>
              <p className="mt-1 text-sm text-white/60">Powered by your custom football brand mark.</p>
            </div>
          </div>

          <span className="eyebrow">
            <Users size={16} className="text-grass-400" />
            Two-Player Match Setup
          </span>

          <div className="space-y-3">
            <h2 className="font-display text-4xl font-bold uppercase leading-none tracking-[0.06em] text-white">
              Build the perfect football mind game
            </h2>
            <p className="max-w-xl text-sm leading-6 text-white/68 sm:text-base">
              Enter both player names, pull real footballers from live search, and keep each choice
              hidden until someone cracks first.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="soft-ring rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
              <SearchCheck size={18} className="text-strike-400" />
              <p className="mt-3 font-display text-xl font-bold uppercase tracking-[0.04em] text-white">
                Live Search
              </p>
              <p className="mt-2 text-sm text-white/58">
                Only valid football API suggestions can be selected.
              </p>
            </div>

            <div className="soft-ring rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
              <ShieldCheck size={18} className="text-grass-400" />
              <p className="mt-3 font-display text-xl font-bold uppercase tracking-[0.04em] text-white">
                Hidden Picks
              </p>
              <p className="mt-2 text-sm text-white/58">
                Every chosen player is concealed automatically after selection.
              </p>
            </div>

            <div className="soft-ring rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
              <Play size={18} className="text-amber-300" />
              <p className="mt-3 font-display text-xl font-bold uppercase tracking-[0.04em] text-white">
                Race To 3
              </p>
              <p className="mt-2 text-sm text-white/58">
                First rival to earn three points wins the full match.
              </p>
            </div>
          </div>
        </div>
      </article>

      <form className="surface-card rounded-[1.85rem] px-5 py-5 sm:px-6 sm:py-6" onSubmit={onStart}>
        <div className="space-y-5">
          <div className="flex items-center gap-3 rounded-[1.25rem] border border-white/8 bg-white/4 p-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1rem] bg-white/7 p-2">
              <img src="/logo.png" alt="Guess The Player brand logo" className="h-full w-full object-contain" />
            </div>
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.26em] text-white/42">Before kickoff</p>
              <p className="font-display text-xl font-bold uppercase tracking-[0.06em] text-white">
                Guess The Player
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.28em] text-white/42">Before kickoff</p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.05em] text-white">
              Name Both Players
            </h2>
          </div>

          <div className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-white/72">Player 1 name</span>
              <div className="input-shell px-4 py-3.5">
                <input
                  type="text"
                  value={names.one}
                  placeholder="Enter Player 1 name"
                  className="w-full bg-transparent text-sm text-white outline-none"
                  onChange={(event) => onNameChange('one', event.target.value)}
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-white/72">Player 2 name</span>
              <div className="input-shell px-4 py-3.5">
                <input
                  type="text"
                  value={names.two}
                  placeholder="Enter Player 2 name"
                  className="w-full bg-transparent text-sm text-white outline-none"
                  onChange={(event) => onNameChange('two', event.target.value)}
                />
              </div>
            </label>
          </div>

          <div className="rounded-[1.35rem] border border-white/10 bg-white/4 p-4 text-sm leading-6 text-white/62">
            Names are used across the scoreboard, player benches, and round results so the whole
            match feels personal from the first tap.
          </div>

          <button
            type="submit"
            className="action-button action-button-primary w-full"
            disabled={!names.one.trim() || !names.two.trim()}
          >
            <Play size={18} />
            Start Match
          </button>
        </div>
      </form>
    </section>
  )
}
