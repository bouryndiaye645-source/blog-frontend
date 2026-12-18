import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api/client.js'
import Alert from '../components/Alert.jsx'
import ArticleForm from '../components/ArticleForm.jsx'
import Loader from '../components/Loader.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useFetch } from '../hooks/useFetch.js'

export default function ArticleEdit() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const { data: article, error, loading } = useFetch(() => api.getArticle(id), [id])

  if (loading) return <Loader />
  if (error) return <Alert message={error} />
  if (!article) return null
  if (article.author.id !== user.id) return <Navigate to={`/articles/${id}`} replace />

  async function save({ title, content, is_public }) {
    await api.updateArticle(id, { title, content, is_public })
    navigate(`/articles/${id}`)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Modifier l'article</h1>
      <ArticleForm initialValues={article} submitLabel="Enregistrer" onSubmit={save} />
    </div>
  )
}
