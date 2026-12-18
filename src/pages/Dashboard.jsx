import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client.js'
import Alert from '../components/Alert.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import Loader from '../components/Loader.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useFetch } from '../hooks/useFetch.js'

const TABS = [['all', 'Tous'], ['mine', 'Mes articles'], ['friends', 'Articles de mes amis']]

export default function Dashboard() {
  const { user } = useAuth()
  const [scope, setScope] = useState('all')
  const { data, error, loading } = useFetch(() => api.getArticles(scope), [scope])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Bonjour, {user.full_name}</h1>
        <Link to="/articles/nouveau" className="btn-primary">Écrire un article</Link>
      </div>
      <div className="flex flex-wrap gap-2">
        {TABS.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={scope === value} onClick={() => setScope(value)}
            className={scope === value ? 'btn-primary' : 'btn-secondary'}>
            {label}
          </button>
        ))}
      </div>
      <Alert message={error} />
      {loading && <Loader />}
      {data?.length === 0 && <p className="card text-center text-slate-500">Aucun article à afficher.</p>}
      {data?.map((article) => (
        <ArticleCard key={article.id} article={article} isOwner={article.author.id === user.id} />
      ))}
    </div>
  )
}
