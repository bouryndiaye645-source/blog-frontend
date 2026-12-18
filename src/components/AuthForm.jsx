import { useState } from 'react'
import Alert from './Alert.jsx'
import FormField from './FormField.jsx'

/** Formulaire commun à la connexion et à l'inscription. */
export default function AuthForm({ title, fields, submitLabel, onSubmit, footer }) {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map((f) => [f.name, ''])))
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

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
    <div className="card mx-auto max-w-sm">
      <h1 className="mb-4 text-2xl font-bold">{title}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Alert message={error} />
        {fields.map((field) => (
          <FormField
            key={field.name}
            {...field}
            value={values[field.name]}
            onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
            required
          />
        ))}
        <button type="submit" className="btn-primary w-full" disabled={sending}>{submitLabel}</button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-600">{footer}</p>
    </div>
  )
}
