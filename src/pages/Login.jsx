import { Link } from 'react-router-dom'
import AuthForm from '../components/AuthForm.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const FIELDS = [
  { name: 'username', label: "Nom d'utilisateur", autoComplete: 'username' },
  { name: 'password', label: 'Mot de passe', type: 'password', autoComplete: 'current-password' },
]

export default function Login() {
  const { login } = useAuth()
  return (
    <AuthForm title="Connexion" fields={FIELDS} submitLabel="Se connecter" onSubmit={login}
      footer={<>Pas encore de compte ? <Link to="/inscription" className="text-indigo-600 hover:underline">S'inscrire</Link></>} />
  )
}
