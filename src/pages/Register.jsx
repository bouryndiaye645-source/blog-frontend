import { Link } from 'react-router-dom'
import AuthForm from '../components/AuthForm.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const FIELDS = [
  { name: 'full_name', label: 'Nom complet', autoComplete: 'name', minLength: 2, maxLength: 80 },
  { name: 'username', label: "Nom d'utilisateur", autoComplete: 'username', minLength: 3, maxLength: 30 },
  { name: 'password', label: 'Mot de passe (6 caractères minimum)', type: 'password', autoComplete: 'new-password', minLength: 6 },
]

export default function Register() {
  const { register } = useAuth()
  return (
    <AuthForm title="Inscription" fields={FIELDS} submitLabel="Créer mon compte" onSubmit={register}
      footer={<>Déjà inscrit ? <Link to="/connexion" className="text-indigo-600 hover:underline">Se connecter</Link></>} />
  )
}
