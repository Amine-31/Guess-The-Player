import { useState } from 'react'
import { Eye, LockKeyhole, ShieldAlert } from 'lucide-react'

const tone = {
  one: {
    edge: 'border-cyan-400/18',
    glow: 'from-cyan-400/16 via-white/5 to-emerald-400/12',
    badge: 'bg-cyan-400/12 text-cyan-100',
    initials: 'from-cyan-400 to-emerald-400 text-slate-950',
  },
  two: {
    edge: 'border-amber-300/18',
    glow: 'from-amber-300/18 via-white/5 to-rose-400/12',
    badge: 'bg-amber-300/12 text-amber-100',
    initials: 'from-amber-300 to-rose-400 text-slate-950',
  },
}

const getInitials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((token) => token[0]?.toUpperCase())
    .join('')

export function PlayerStateCard({ playerId, playerName, selectedPlayer, isRevealed }) {
  if (!selectedPlayer) {
    return (
      <div
        className={`soft-ring rounded-[1.7rem] border border-dashed border-white/10 bg-white/4 p-5 ${tone[playerId].edge}`}
      >
        <div className="flex items-start gap-4">
          <div className="animate-breathe flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.25rem] bg-white/6">
            <ShieldAlert size={24} className="text-white/62" />
          </div>
          <div className="space-y-2">
            <p className="font-display text-2xl font-bold uppercase tracking-[0.05em] text-white">
              Awaiting Secret Pick
            </p>
            <p className="text-sm leading-6 text-white/65">
              {playerName} needs to search and choose one valid football player from the live
              dropdown before the round can begin.
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (!isRevealed) {
    return (
      <div className={`soft-ring relative overflow-hidden rounded-[1.7rem] border p-5 ${tone[playerId].edge}`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${tone[playerId].glow}`} />
        <div className="absolute inset-x-8 bottom-0 h-24 rounded-full bg-white/8 blur-2xl" />
        <div className="relative flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <span className={`status-pill ${tone[playerId].badge}`}>
              <LockKeyhole size={14} />
              Hidden Pick Locked
            </span>
            <span className="text-xs uppercase tracking-[0.24em] text-white/40">Secret Mode</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-[1.8rem] border border-white/10 bg-black/20">
              <LockKeyhole size={30} className="text-white/74" />
            </div>
            <div className="space-y-2">
              <p className="font-display text-3xl font-bold uppercase tracking-[0.06em] text-white">
                Hidden Player
              </p>
              <p className="max-w-sm text-sm leading-6 text-white/68">
                The footballer is safely concealed. Revealing this card first hands the round to
                the opponent.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`soft-ring relative overflow-hidden rounded-[1.7rem] border p-5 ${tone[playerId].edge}`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${tone[playerId].glow}`} />
      <div className="relative flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <span className={`status-pill ${tone[playerId].badge}`}>
            <Eye size={14} />
            Revealed
          </span>
          <span className="text-xs uppercase tracking-[0.24em] text-white/40">
            {selectedPlayer.nationality}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1.05fr_1fr]">
          <PlayerPortrait key={selectedPlayer.id} playerId={playerId} selectedPlayer={selectedPlayer} />

          <div className="flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-white/45">Footballer</p>
              <h3 className="mt-2 font-display text-4xl font-bold uppercase leading-none tracking-[0.05em] text-white">
                {selectedPlayer.name}
              </h3>
            </div>

            <div className="grid gap-3 sm:grid-cols-1">
              <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-3.5">
                <p className="text-xs uppercase tracking-[0.24em] text-white/42">Club</p>
                <p className="mt-1 text-sm font-medium text-white/84">{selectedPlayer.team}</p>
              </div>
              <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-3.5">
                <p className="text-xs uppercase tracking-[0.24em] text-white/42">Position</p>
                <p className="mt-1 text-sm font-medium text-white/84">{selectedPlayer.position}</p>
              </div>
              <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-3.5">
                <p className="text-xs uppercase tracking-[0.24em] text-white/42">Nationality</p>
                <p className="mt-1 text-sm font-medium text-white/84">{selectedPlayer.nationality}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PlayerPortrait({ playerId, selectedPlayer }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className="relative min-h-64 overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/20">
      {selectedPlayer.image && !imageFailed ? (
        <img
          src={selectedPlayer.image}
          alt={selectedPlayer.name}
          className="h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div
          className={`flex h-full min-h-64 w-full items-center justify-center bg-gradient-to-br ${tone[playerId].initials} font-display text-7xl font-bold tracking-[0.08em]`}
        >
          {getInitials(selectedPlayer.name)}
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 to-transparent" />
    </div>
  )
}
