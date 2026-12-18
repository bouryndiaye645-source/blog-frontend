import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api/client.js'
import Alert from '../components/Alert.jsx'
import CommentSection from '../components/CommentSection.jsx'
import Loader from '../components/Loader.jsx'
import VisibilityBadge from '../components/VisibilityBadge.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { formatDate } from '../utils/format.js'

export default function ArticleDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const { data: article, error, loading } = useFetch(() => api.getArticle(id), [id])
  const [deleteError, setDeleteError] = useState('')

  async function handleDelete() {
    if (!window.confirm('Supprimer définitivement cet article ?')) return
    try {
      await api.deleteArticle(id)
      navigate('/')
    } catch (e) {
      setDeleteError(e.message)
    }
  }

  if (loading) return <Loader />
  if (error) return <Alert message={error} />
  if (!article) return null

  return (
    <div className="space-y-6">
      <Link to="/" className="text-sm text-indigo-600 hover:underline">← Tableau de bord</Link>
      <article className="card">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-2xl font-bold break-words">{article.title}</h1>
          <VisibilityBadge isPublic={article.is_public} />
        </div>
        <p className="mt-1 text-sm text-slate-500">
          {article.author.full_name} · {formatDate(article.created_at)}
          {article.updated_at !== article.created_at && ` (modifié le ${formatDate(article.updated_at)})`}
        </p>
        <p className="mt-4 break-words whitespace-pre-line">{article.content}</p>
        {article.author.id === user.id && (
          <div className="mt-6 flex gap-2">
            <Link to={`/articles/${article.id}/modifier`} className="btn-secondary">Modifier</Link>
            <button type="button" className="btn-danger" onClick={handleDelete}>Supprimer</button>
          </div>
        )}
      </article>
      <Alert message={deleteError} />
      <CommentSection articleId={article.id} />
    </div>
  )
}
