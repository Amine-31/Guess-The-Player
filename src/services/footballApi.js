const API_KEY = import.meta.env.VITE_THESPORTSDB_API_KEY || '123'
const API_BASE_URL = `https://www.thesportsdb.com/api/v1/json/${API_KEY}`

const normalizePlayer = (player) => ({
  id: player.idPlayer,
  name: player.strPlayer,
  team: player.strTeam || 'Unknown club',
  nationality: player.strNationality || 'Nationality unavailable',
  position: player.strPosition || 'Position unavailable',
  image: player.strCutout || player.strThumb || '',
  born: player.dateBorn || '',
  relevance: Number(player.relevance || 0),
})

export async function searchFootballPlayers(query, signal) {
  const trimmedQuery = query.trim()

  if (trimmedQuery.length < 2) {
    return []
  }

  const response = await fetch(
    `${API_BASE_URL}/searchplayers.php?p=${encodeURIComponent(trimmedQuery)}`,
    { signal },
  )

  if (!response.ok) {
    throw new Error('Unable to search players right now.')
  }

  const payload = await response.json()
  const players = Array.isArray(payload.player) ? payload.player : []
  const seen = new Set()

  return players
    .filter((player) => player?.strSport === 'Soccer' && player?.idPlayer && player?.strPlayer)
    .map(normalizePlayer)
    .sort((left, right) => right.relevance - left.relevance)
    .filter((player) => {
      if (seen.has(player.id)) {
        return false
      }

      seen.add(player.id)
      return true
    })
    .slice(0, 8)
}
