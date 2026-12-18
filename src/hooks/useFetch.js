import { useCallback, useEffect, useState } from 'react'

/** Charge des données et ignore les réponses devenues obsolètes. */
export function useFetch(fetcher, deps) {
  const key = JSON.stringify(deps)
  const [state, setState] = useState({ key, data: null, error: '', loading: true })
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let active = true
    // Lors d'un simple rechargement, l'ancienne liste reste affichée.
    setState((s) => {
      const data = s.key === key ? s.data : null
      return { key, data, error: '', loading: data === null }
    })
    fetcher()
      .then((data) => active && setState({ key, data, error: '', loading: false }))
      .catch((e) => active && setState({ key, data: null, error: e.message, loading: false }))
    return () => {
      active = false
    }
  }, [key, version])

  const reload = useCallback(() => setVersion((v) => v + 1), [])
  return { ...state, reload }
}
