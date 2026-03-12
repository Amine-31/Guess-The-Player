import { useState } from 'react'
import {
  AlertTriangle,
  Check,
  Eye,
  EyeOff,
  LoaderCircle,
  RefreshCcw,
  Search,
} from 'lucide-react'
import { usePlayerSearch } from '../hooks/usePlayerSearch'
import { PlayerStateCard } from './PlayerStateCard'

const tone = {
  one: {
    edge: 'border-cyan-400/16',
    glow: 'from-cyan-400/12 to-emerald-400/8',
    badge: 'bg-cyan-400/12 text-cyan-100',
    focus: 'text-cyan-100',
  },
  two: {
    edge: 'border-amber-300/16',
    glow: 'from-amber-300/12 to-rose-400/8',
    badge: 'bg-amber-300/12 text-amber-100',
    focus: 'text-amber-100',
  },
}

export function PlayerPanel({
  playerId,
  playerName,
  selectedPlayer,
  isRevealed,
  bothPlayersReady,
  roundResult,
  matchWinnerId,
  onSelectPlayer,
  onRevealPlayer,
  onHidePlayer,
  onResetSelection,
}) {
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const { suggestions, status, errorMessage, minLength } = usePlayerSearch(
    query,
    !selectedPlayer && !matchWinnerId,
  )

  const isSearchLoading = status === 'loading'
  const isTypingShort = query.trim().length > 0 && query.trim().length < minLength
  const canReveal = Boolean(selectedPlayer && bothPlayersReady && !matchWinnerId)
  const canHide = Boolean(selectedPlayer && isRevealed)
  const canReset = Boolean(selectedPlayer && !roundResult && !matchWinnerId)
  const showSuggestions = !selectedPlayer && menuOpen && query.trim().length >= minLength

  const helperText = roundResult
    ? `${playerName}'s reveal state is still available to inspect, but scoring for this round is already locked.`
    : bothPlayersReady
      ? 'Both secret picks are in. The first reveal gives the point away.'
      : 'Search by player name and tap one live suggestion to lock the pick.'

  const handleSuggestionSelect = (player) => {
    setQuery('')
    setMenuOpen(false)
    onSelectPlayer(playerId, player)
  }

  const handleBlur = () => {
    window.setTimeout(() => {
      setMenuOpen(false)
      if (!selectedPlayer) {
        setQuery('')
      }
    }, 120)
  }

  return (
    <section
      className={`surface-card relative overflow-visible rounded-[1.85rem] border px-4 py-4 sm:px-5 sm:py-5 ${tone[playerId].edge}`}
    >
      <div className={`absolute inset-0 rounded-[1.85rem] bg-gradient-to-br ${tone[playerId].glow} opacity-90`} />
      <div className="relative flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">Secret Bench</p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[0.05em] text-white">
              {playerName}
            </h2>
          </div>

          <span className={`status-pill ${tone[playerId].badge}`}>
            {selectedPlayer ? <Check size={14} /> : <Search size={14} />}
            {selectedPlayer ? (isRevealed ? 'Player Revealed' : 'Player Hidden') : 'Selection Open'}
          </span>
        </div>

        {!selectedPlayer ? (
          <div className="relative">
            <label className="mb-2 block text-sm font-medium text-white/72" htmlFor={`${playerId}-search`}>
              Choose a football player from live search
            </label>

            <div className="input-shell flex items-center gap-3 px-4 py-3.5">
              <Search size={18} className="text-white/48" />
              <input
                id={`${playerId}-search`}
                type="text"
                value={query}
                autoComplete="off"
                placeholder="Search players like Mbappe, Kane, Rodri..."
                className="w-full bg-transparent text-sm text-white outline-none"
                onChange={(event) => {
                  setQuery(event.target.value)
                  setMenuOpen(true)
                }}
                onFocus={() => setMenuOpen(true)}
                onBlur={handleBlur}
              />
            </div>

            <div className="mt-3 min-h-6 text-sm">
              {isTypingShort ? (
                <p className="text-white/55">Type at least {minLength} letters to unlock live suggestions.</p>
              ) : null}

              {isSearchLoading ? (
                <p className="flex items-center gap-2 text-white/65">
                  <LoaderCircle size={15} className="animate-spin" />
                  Loading football players...
                </p>
              ) : null}

              {status === 'empty' ? (
                <p className="text-white/55">No football players matched that search. Try another spelling.</p>
              ) : null}

              {status === 'error' ? (
                <p className="flex items-center gap-2 text-rose-200">
                  <AlertTriangle size={15} />
                  {errorMessage}
                </p>
              ) : null}
            </div>

            {showSuggestions ? (
              <div className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-30 max-h-80 overflow-y-auto rounded-[1.4rem] border border-white/10 bg-pitch-900/98 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                {suggestions.map((player) => (
                  <button
                    key={player.id}
                    type="button"
                    className="flex w-full items-center justify-between gap-3 rounded-[1.15rem] border border-transparent px-3 py-3 text-left transition hover:border-white/10 hover:bg-white/6"
                    onPointerDown={(event) => event.preventDefault()}
                    onClick={() => handleSuggestionSelect(player)}
                  >
                    <div className="min-w-0">
                      <p className="truncate font-display text-xl font-semibold uppercase tracking-[0.04em] text-white">
                        {player.name}
                      </p>
                      <p className="truncate text-sm text-white/58">
                        {player.team} • {player.position || 'Football player'}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs uppercase tracking-[0.22em] text-white/42">
                      {player.nationality}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        <PlayerStateCard
          playerId={playerId}
          playerName={playerName}
          selectedPlayer={selectedPlayer}
          isRevealed={isRevealed}
        />

        <div className="grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            className="action-button action-button-primary"
            disabled={!canReveal || isRevealed}
            onClick={() => onRevealPlayer(playerId)}
          >
            <Eye size={18} />
            Show Player
          </button>

          <button
            type="button"
            className="action-button action-button-secondary"
            disabled={!canHide}
            onClick={() => onHidePlayer(playerId)}
          >
            <EyeOff size={18} />
            Hide Player
          </button>

          <button
            type="button"
            className="action-button action-button-ghost"
            disabled={!canReset}
            onClick={() => onResetSelection(playerId)}
          >
            <RefreshCcw size={18} />
            Reset Selection
          </button>
        </div>

        <p className={`text-sm leading-6 ${tone[playerId].focus}`}>{helperText}</p>
      </div>
    </section>
  )
}
