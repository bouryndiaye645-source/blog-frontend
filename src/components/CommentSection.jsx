import { useState } from 'react'
import { api } from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { formatDate } from '../utils/format.js'
import Alert from './Alert.jsx'
import CommentForm from './CommentForm.jsx'
import Loader from './Loader.jsx'

export default function CommentSection({ articleId }) {
  const { user } = useAuth()
  const { data, error, loading, reload } = useFetch(() => api.getComments(articleId), [articleId])
  const [actionError, setActionError] = useState('')

  async function run(action) {
    setActionError('')
    try {
      await action()
      reload()
      return true
    } catch (e) {
      setActionError(e.message)
      return false
    }
  }

  function remove(id) {
    if (window.confirm('Supprimer ce commentaire ?')) run(() => api.deleteComment(id))
  }

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Commentaires</h2>
      <Alert message={error || actionError} />
      {loading && <Loader />}
      {data?.length === 0 && <p className="text-sm text-slate-500">Aucun commentaire pour le moment.</p>}
      {data?.map((comment) => (
        <div key={comment.id} className="card py-3">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span><strong>{comment.author.full_name}</strong> · {formatDate(comment.created_at)}</span>
            {comment.author.id === user.id && (
              <button type="button" className="cursor-pointer text-red-600 hover:underline" onClick={() => remove(comment.id)}>
                Supprimer
              </button>
            )}
          </div>
          <p className="mt-1 break-words whitespace-pre-line">{comment.content}</p>
        </div>
      ))}
      <CommentForm onSubmit={(content) => run(() => api.addComment(articleId, content))} />
    </section>
  )
}
