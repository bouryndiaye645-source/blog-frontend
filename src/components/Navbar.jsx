import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'}`

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link to="/" className="text-lg font-bold text-indigo-700">Mon Blog</Link>
        <div className="flex flex-wrap items-center gap-1">
          {user ? (
            <>
              <NavLink to="/" end className={linkClass}>Tableau de bord</NavLink>
              <NavLink to="/articles/nouveau" className={linkClass}>Nouvel article</NavLink>
              <NavLink to="/amis" className={linkClass}>Mes amis</NavLink>
              <button type="button" onClick={logout} className="btn-secondary ml-2">Déconnexion</button>
            </>
          ) : (
            <>
              <NavLink to="/connexion" className={linkClass}>Connexion</NavLink>
              <NavLink to="/inscription" className={linkClass}>Inscription</NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
