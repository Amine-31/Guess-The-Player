import { ChevronRight, PenSquare, RotateCcw, Trophy } from 'lucide-react'

export function RoundSummary({
  playerNames,
  round,
  roundResult,
  matchWinnerId,
  bothPlayersReady,
  scores,
  onNextRound,
  onNewMatch,
  onEditNames,
}) {
  let title = 'Lock both secret players to begin'
  let description =
    'Each player must choose one footballer from the live suggestion list. Reveal buttons activate when both picks are locked.'

  if (roundResult) {
    title = `${playerNames[roundResult.winnerId]} won round ${round}`
    description = `${playerNames[roundResult.revealedById]} revealed first, so ${playerNames[roundResult.winnerId]} takes the point.`
  } else if (bothPlayersReady) {
    title = 'Reveal phase is live'
    description =
      'Both secret players are hidden and ready. The first card revealed will concede the round to the opponent.'
  }

  if (matchWinnerId) {
    title = `${playerNames[matchWinnerId]} wins the match`
    description = `${playerNames[matchWinnerId]} reached 3 points first and takes the premium football duel ${scores.one}-${scores.two}.`
  }

  return (
    <section className="surface-card rounded-[1.85rem] px-5 py-5 sm:px-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-3">
          <span className="eyebrow">
            {matchWinnerId ? (
              <Trophy size={16} className="text-amber-300" />
            ) : (
              <RotateCcw size={16} className="text-strike-400" />
            )}
            Match Control
          </span>

          <div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.05em] text-white">
              {title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/68">{description}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          {roundResult && !matchWinnerId ? (
            <button type="button" className="action-button action-button-primary" onClick={onNextRound}>
              <ChevronRight size={18} />
              Next Round
            </button>
          ) : null}

          <button type="button" className="action-button action-button-secondary" onClick={onNewMatch}>
            <RotateCcw size={18} />
            New Match
          </button>

          <button type="button" className="action-button action-button-ghost" onClick={onEditNames}>
            <PenSquare size={18} />
            Edit Names
          </button>
        </div>
      </div>
    </section>
  )
}
