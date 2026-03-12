import { useRef, useState } from 'react'
import { AppFooter } from './components/AppFooter'
import { LeagueHero } from './components/LeagueHero'
import { PlayerPanel } from './components/PlayerPanel'
import { RoundSummary } from './components/RoundSummary'
import { Scoreboard } from './components/Scoreboard'
import { StartScreen } from './components/StartScreen'

const EMPTY_NAMES = { one: '', two: '' }
const EMPTY_SELECTIONS = { one: null, two: null }
const EMPTY_REVEALS = { one: false, two: false }
const WINNING_SCORE = 3

const getOpponentId = (playerId) => (playerId === 'one' ? 'two' : 'one')

function App() {
  const roundScoredRef = useRef(false)
  const [nameForm, setNameForm] = useState(EMPTY_NAMES)
  const [playerNames, setPlayerNames] = useState(EMPTY_NAMES)
  const [gameStarted, setGameStarted] = useState(false)
  const [scores, setScores] = useState({ one: 0, two: 0 })
  const [round, setRound] = useState(1)
  const [selections, setSelections] = useState(EMPTY_SELECTIONS)
  const [revealed, setRevealed] = useState(EMPTY_REVEALS)
  const [roundResult, setRoundResult] = useState(null)

  const bothPlayersReady = Boolean(selections.one && selections.two)
  const matchWinnerId =
    scores.one >= WINNING_SCORE ? 'one' : scores.two >= WINNING_SCORE ? 'two' : null

  const resetRoundState = () => {
    roundScoredRef.current = false
    setSelections(EMPTY_SELECTIONS)
    setRevealed(EMPTY_REVEALS)
    setRoundResult(null)
  }

  const handleNameChange = (field, value) => {
    setNameForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleStartMatch = (event) => {
    event.preventDefault()

    const trimmedNames = {
      one: nameForm.one.trim(),
      two: nameForm.two.trim(),
    }

    if (!trimmedNames.one || !trimmedNames.two) {
      return
    }

    setPlayerNames(trimmedNames)
    setNameForm(trimmedNames)
    setGameStarted(true)
    setScores({ one: 0, two: 0 })
    setRound(1)
    resetRoundState()
  }

  const handleSelectPlayer = (playerId, player) => {
    if (matchWinnerId) {
      return
    }

    setSelections((current) => ({
      ...current,
      [playerId]: player,
    }))
    setRevealed((current) => ({
      ...current,
      [playerId]: false,
    }))
  }

  const handleRevealPlayer = (playerId) => {
    if (matchWinnerId || !bothPlayersReady) {
      return
    }

    setRevealed((current) => ({
      ...current,
      [playerId]: true,
    }))

    if (roundScoredRef.current || roundResult) {
      return
    }

    roundScoredRef.current = true
    const winnerId = getOpponentId(playerId)

    setScores((current) => ({
      ...current,
      [winnerId]: current[winnerId] + 1,
    }))

    setRoundResult({
      winnerId,
      revealedById: playerId,
    })
  }

  const handleHidePlayer = (playerId) => {
    setRevealed((current) => ({
      ...current,
      [playerId]: false,
    }))
  }

  const handleResetSelection = (playerId) => {
    if (roundResult || matchWinnerId) {
      return
    }

    setSelections((current) => ({
      ...current,
      [playerId]: null,
    }))
    setRevealed((current) => ({
      ...current,
      [playerId]: false,
    }))
  }

  const handleNextRound = () => {
    if (!roundResult || matchWinnerId) {
      return
    }

    resetRoundState()
    setRound((current) => current + 1)
  }

  const handleNewMatch = () => {
    setScores({ one: 0, two: 0 })
    setRound(1)
    resetRoundState()
  }

  const handleEditNames = () => {
    setGameStarted(false)
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-breathe absolute -left-20 top-14 h-56 w-56 rounded-full bg-strike-400/12 blur-3xl" />
        <div className="animate-float absolute right-0 top-32 h-64 w-64 rounded-full bg-grass-400/12 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-amber-300/8 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-5 px-4 py-4 sm:px-6 sm:py-6 lg:gap-6 lg:px-8">
        <LeagueHero
          started={gameStarted}
          playerNames={playerNames}
          round={gameStarted ? round : 1}
          winningScore={WINNING_SCORE}
        />

        {gameStarted ? (
          <>
            <Scoreboard
              playerNames={playerNames}
              scores={scores}
              round={round}
              roundResult={roundResult}
              matchWinnerId={matchWinnerId}
              bothPlayersReady={bothPlayersReady}
              winningScore={WINNING_SCORE}
            />

            <section className="grid gap-4 lg:grid-cols-2 lg:gap-5">
              <PlayerPanel
                playerId="one"
                playerName={playerNames.one}
                selectedPlayer={selections.one}
                isRevealed={revealed.one}
                bothPlayersReady={bothPlayersReady}
                roundResult={roundResult}
                matchWinnerId={matchWinnerId}
                onSelectPlayer={handleSelectPlayer}
                onRevealPlayer={handleRevealPlayer}
                onHidePlayer={handleHidePlayer}
                onResetSelection={handleResetSelection}
              />

              <PlayerPanel
                playerId="two"
                playerName={playerNames.two}
                selectedPlayer={selections.two}
                isRevealed={revealed.two}
                bothPlayersReady={bothPlayersReady}
                roundResult={roundResult}
                matchWinnerId={matchWinnerId}
                onSelectPlayer={handleSelectPlayer}
                onRevealPlayer={handleRevealPlayer}
                onHidePlayer={handleHidePlayer}
                onResetSelection={handleResetSelection}
              />
            </section>

            <RoundSummary
              playerNames={playerNames}
              round={round}
              roundResult={roundResult}
              matchWinnerId={matchWinnerId}
              bothPlayersReady={bothPlayersReady}
              scores={scores}
              onNextRound={handleNextRound}
              onNewMatch={handleNewMatch}
              onEditNames={handleEditNames}
            />
          </>
        ) : (
          <StartScreen names={nameForm} onNameChange={handleNameChange} onStart={handleStartMatch} />
        )}

        <AppFooter />
      </main>
    </div>
  )
}

export default App
