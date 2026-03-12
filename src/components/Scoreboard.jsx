const playerTone = {
  one: {
    border: 'border-cyan-400/18',
    badge: 'bg-cyan-400/12 text-cyan-100',
    progress: 'from-cyan-400 to-emerald-400',
  },
  two: {
    border: 'border-amber-300/18',
    badge: 'bg-amber-300/12 text-amber-100',
    progress: 'from-amber-300 to-rose-400',
  },
}

export function Scoreboard({
  playerNames,
  scores,
  round,
  roundResult,
  matchWinnerId,
  bothPlayersReady,
  winningScore,
}) {
  const statusLabel = matchWinnerId
    ? `${playerNames[matchWinnerId]} sealed the match`
    : roundResult
      ? `${playerNames[roundResult.winnerId]} took the last point`
      : bothPlayersReady
        ? 'Reveal phase unlocked'
        : 'Waiting for both secret picks'

  return (
    <section className="surface-card sticky top-4 z-20 rounded-[1.85rem] px-4 py-4 sm:px-5">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow">Match Scoreboard</span>
          <span className="status-pill">{statusLabel}</span>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr]">
          {['one', 'two'].map((playerId) => (
            <article
              key={playerId}
              className={`rounded-[1.6rem] border bg-white/5 p-4 ${playerTone[playerId].border}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-white/42">Competitor</p>
                  <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.05em] text-white">
                    {playerNames[playerId]}
                  </h2>
                </div>
                <span className={`status-pill ${playerTone[playerId].badge}`}>
                  {scores[playerId]} {scores[playerId] === 1 ? 'point' : 'points'}
                </span>
              </div>

              <div className="mt-5 flex items-end justify-between gap-4">
                <p className="font-display text-6xl font-bold leading-none text-white">
                  {scores[playerId]}
                </p>
                <div className="flex gap-2">
                  {Array.from({ length: winningScore }).map((_, index) => {
                    const earnedPoint = index < scores[playerId]

                    return (
                      <span
                        key={`${playerId}-${index + 1}`}
                        className={`h-3 w-9 rounded-full ${
                          earnedPoint
                            ? `bg-gradient-to-r ${playerTone[playerId].progress}`
                            : 'bg-white/10'
                        }`}
                      />
                    )
                  })}
                </div>
              </div>
            </article>
          ))}

          <article className="soft-ring rounded-[1.6rem] border border-white/8 bg-white/5 px-5 py-4 text-center lg:min-w-52">
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">Round Tracker</p>
            <p className="mt-3 font-display text-5xl font-bold leading-none text-white">{round}</p>
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-grass-400" />
              <p className="text-sm text-white/65">First reveal gives away the point</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
