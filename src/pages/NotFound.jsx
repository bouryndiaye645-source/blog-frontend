import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="card text-center">
      <h1 className="text-2xl font-bold">Page introuvable</h1>
      <Link to="/" className="mt-3 inline-block text-indigo-600 hover:underline">Retour à l'accueil</Link>
    </div>
  )
}
