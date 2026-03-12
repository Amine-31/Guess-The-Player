# Guess The Player

A premium mobile-first React + Vite + Tailwind CSS football game for two players.

## Features

- Start screen with custom player names used across the full app
- Debounced autocomplete powered by TheSportsDB player search API
- Selection-only flow: players must choose from valid live suggestions
- Hidden player cards with reveal and hide controls
- Scoreboard with multi-round flow and first-to-3 match win condition
- Round winner messaging, `Next Round`, `New Match`, and per-player reset actions
- Premium dark football-inspired UI with responsive cards and league hero header

## Tech

- React 19
- Vite 7
- Tailwind CSS 4 via `@tailwindcss/vite`
- Local component state with `useState` and `useEffect`

## Folder Structure

```text
.
|-- .env.example
|-- index.html
|-- package.json
|-- src
|   |-- App.jsx
|   |-- components
|   |   |-- LeagueHero.jsx
|   |   |-- PlayerPanel.jsx
|   |   |-- PlayerStateCard.jsx
|   |   |-- RoundSummary.jsx
|   |   |-- Scoreboard.jsx
|   |   `-- StartScreen.jsx
|   |-- data
|   |   `-- leagues.js
|   |-- hooks
|   |   `-- usePlayerSearch.js
|   |-- index.css
|   |-- main.jsx
|   `-- services
|       `-- footballApi.js
`-- vite.config.js
```

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
```

## API Notes

- The app uses TheSportsDB search endpoint.
- The default public key is `123`.
- You can override it by creating a `.env` file:

```bash
VITE_THESPORTSDB_API_KEY=123
```
