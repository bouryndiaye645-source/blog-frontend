import { Link } from 'react-router-dom'
import { formatDate } from '../utils/format.js'
import VisibilityBadge from './VisibilityBadge.jsx'

export default function ArticleCard({ article, isOwner }) {
  return (
    <article className="card">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold break-words">
          <Link to={`/articles/${article.id}`} className="hover:text-indigo-700">{article.title}</Link>
        </h2>
        <VisibilityBadge isPublic={article.is_public} />
      </div>
      <p className="mt-1 text-xs text-slate-500">
        {isOwner ? 'Moi' : article.author.full_name} · {formatDate(article.created_at)}
      </p>
      <p className="mt-3 line-clamp-3 break-words whitespace-pre-line text-slate-700">{article.content}</p>
      <p className="mt-3 text-sm">
        <Link to={`/articles/${article.id}`} className="text-indigo-600 hover:underline">
          Lire · {article.comment_count} commentaire{article.comment_count > 1 ? 's' : ''}
        </Link>
      </p>
    </article>
  )
}
