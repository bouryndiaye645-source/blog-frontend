export default function VisibilityBadge({ isPublic }) {
  const style = isPublic ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${style}`}>{isPublic ? 'Public' : 'Privé'}</span>
}
