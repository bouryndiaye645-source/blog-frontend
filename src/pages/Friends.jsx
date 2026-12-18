import { useState } from 'react'
import { api } from '../api/client.js'
import Alert from '../components/Alert.jsx'
import Loader from '../components/Loader.jsx'
import UserRow from '../components/UserRow.jsx'
import UserSearch from '../components/UserSearch.jsx'
import { useFetch } from '../hooks/useFetch.js'

export default function Friends() {
  const { data: friends, error, loading, reload } = useFetch(api.getFriends, [])
  const [actionError, setActionError] = useState('')
  const friendIds = new Set(friends?.map((f) => f.id))

  async function run(action) {
    setActionError('')
    try {
      await action()
      reload()
    } catch (e) {
      setActionError(e.message)
    }
  }

  function remove(friend) {
    if (window.confirm(`Retirer ${friend.full_name} de vos amis ?`)) run(() => api.removeFriend(friend.id))
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Mes amis</h1>
      <Alert message={error || actionError} />
      <UserSearch friendIds={friendIds} onAdd={(id) => run(() => api.addFriend(id))} />
      <section className="card">
        <h2 className="text-lg font-semibold">Mon cercle {friends && `(${friends.length})`}</h2>
        {loading && <Loader />}
        {friends?.length === 0 && <p className="mt-2 text-sm text-slate-500">Vous n'avez pas encore d'amis.</p>}
        <ul className="divide-y divide-slate-100">
          {friends?.map((friend) => (
            <UserRow key={friend.id} user={friend}>
              <button type="button" className="btn-danger" onClick={() => remove(friend)}>Retirer</button>
            </UserRow>
          ))}
        </ul>
      </section>
    </div>
  )
}
