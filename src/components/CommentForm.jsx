import { useState } from 'react'

export default function CommentForm({ onSubmit }) {
  const [content, setContent] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!content.trim()) return
    setSending(true)
    const ok = await onSubmit(content)
    if (ok) setContent('')
    setSending(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea className="input" rows={3} maxLength={2000} value={content} aria-label="Votre commentaire"
        placeholder="Écrire un commentaire…" onChange={(e) => setContent(e.target.value)} />
      <button type="submit" className="btn-primary" disabled={sending || !content.trim()}>Commenter</button>
    </form>
  )
}
