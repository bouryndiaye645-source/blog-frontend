import { useNavigate } from 'react-router-dom'
import { api } from '../api/client.js'
import ArticleForm from '../components/ArticleForm.jsx'

export default function ArticleNew() {
  const navigate = useNavigate()

  async function create(values) {
    const article = await api.createArticle(values)
    navigate(`/articles/${article.id}`)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Nouvel article</h1>
      <ArticleForm submitLabel="Publier" onSubmit={create} />
    </div>
  )
}
