import { useEffect, useState } from 'react'
import { searchFootballPlayers } from '../services/footballApi'

const SEARCH_DEBOUNCE_MS = 420
const MIN_SEARCH_LENGTH = 2

export function usePlayerSearch(query, enabled = true) {
  const [requestState, setRequestState] = useState({
    query: '',
    suggestions: [],
    status: 'idle',
    errorMessage: '',
  })

  useEffect(() => {
    const trimmedQuery = query.trim()

    if (!enabled || trimmedQuery.length < MIN_SEARCH_LENGTH) {
      return undefined
    }

    const controller = new AbortController()
    const debounceTimer = window.setTimeout(async () => {
      try {
        setRequestState({
          query: trimmedQuery,
          suggestions: [],
          status: 'loading',
          errorMessage: '',
        })

        const players = await searchFootballPlayers(trimmedQuery, controller.signal)

        setRequestState({
          query: trimmedQuery,
          suggestions: players,
          status: players.length > 0 ? 'success' : 'empty',
          errorMessage: '',
        })
      } catch (error) {
        if (error.name === 'AbortError') {
          return
        }

        setRequestState({
          query: trimmedQuery,
          suggestions: [],
          status: 'error',
          errorMessage: error.message || 'Search failed.',
        })
      }
    }, SEARCH_DEBOUNCE_MS)

    return () => {
      controller.abort()
      window.clearTimeout(debounceTimer)
    }
  }, [enabled, query])

  const trimmedQuery = query.trim()

  if (!enabled || trimmedQuery.length === 0) {
    return {
      suggestions: [],
      status: 'idle',
      errorMessage: '',
      minLength: MIN_SEARCH_LENGTH,
    }
  }

  if (trimmedQuery.length < MIN_SEARCH_LENGTH) {
    return {
      suggestions: [],
      status: 'typing',
      errorMessage: '',
      minLength: MIN_SEARCH_LENGTH,
    }
  }

  if (requestState.query !== trimmedQuery) {
    return {
      suggestions: [],
      status: 'loading',
      errorMessage: '',
      minLength: MIN_SEARCH_LENGTH,
    }
  }

  return {
    suggestions: requestState.suggestions,
    status: requestState.status,
    errorMessage: requestState.errorMessage,
    minLength: MIN_SEARCH_LENGTH,
  }
}
