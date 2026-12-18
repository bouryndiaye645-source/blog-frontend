import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Alert from './Alert.jsx'
import FormField from './FormField.jsx'

const EMPTY = { title: '', content: '', is_public: false }

export default function ArticleForm({ initialValues = EMPTY, submitLabel, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const navigate = useNavigate()

  const update = (name, value) => setValues((current) => ({ ...current, [name]: value }))

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSending(true)
    try {
      await onSubmit(values)
    } catch (e) {
      setError(e.message)
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <Alert message={error} />
      <FormField label="Titre" name="title" value={values.title} maxLength={150} required
        onChange={(e) => update('title', e.target.value)} />
      <label className="block space-y-1">
        <span className="text-sm font-medium">Contenu</span>
        <textarea className="input min-h-48" name="content" value={values.content} maxLength={20000} required
          onChange={(e) => update('content', e.target.value)} />
      </label>
      <fieldset className="flex flex-wrap gap-4 text-sm">
        <legend className="mb-1 font-medium">Visibilité</legend>
        {[[false, 'Privé (moi seulement)'], [true, 'Public (mes amis)']].map(([value, label]) => (
          <label key={label} className="flex items-center gap-2">
            <input type="radio" name="is_public" checked={values.is_public === value}
              onChange={() => update('is_public', value)} />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="flex gap-2">
        <button type="submit" className="btn-primary" disabled={sending}>{submitLabel}</button>
        <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Annuler</button>
      </div>
    </form>
  )
}
