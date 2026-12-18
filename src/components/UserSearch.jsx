import { useState } from 'react'
import { api } from '../api/client.js'
import Alert from './Alert.jsx'
import UserRow from './UserRow.jsx'

export default function UserSearch({ friendIds, onAdd }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      setResults(await api.searchUsers(query.trim()))
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <section className="card space-y-3">
      <h2 className="text-lg font-semibold">Ajouter un ami</h2>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input className="input" value={query} required aria-label="Nom d'utilisateur à rechercher"
          placeholder="Nom d'utilisateur" onChange={(e) => setQuery(e.target.value)} />
        <button type="submit" className="btn-primary">Rechercher</button>
      </form>
      <Alert message={error} />
      {results?.length === 0 && <p className="text-sm text-slate-500">Aucun utilisateur trouvé.</p>}
      {results?.length > 0 && (
        <ul className="divide-y divide-slate-100">
          {results.map((user) => (
            <UserRow key={user.id} user={user}>
              {friendIds.has(user.id) ? (
                <span className="text-sm text-emerald-700">Déjà ami</span>
              ) : (
                <button type="button" className="btn-secondary" onClick={() => onAdd(user.id)}>Ajouter</button>
              )}
            </UserRow>
          ))}
        </ul>
      )}
    </section>
  )
}
