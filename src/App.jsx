import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import GuestRoute from './components/GuestRoute.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ArticleDetail from './pages/ArticleDetail.jsx'
import ArticleNew from './pages/ArticleNew.jsx'
import ArticleEdit from './pages/ArticleEdit.jsx'
import Friends from './pages/Friends.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route element={<GuestRoute />}>
          <Route path="/connexion" element={<Login />} />
          <Route path="/inscription" element={<Register />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/articles/nouveau" element={<ArticleNew />} />
          <Route path="/articles/:id" element={<ArticleDetail />} />
          <Route path="/articles/:id/modifier" element={<ArticleEdit />} />
          <Route path="/amis" element={<Friends />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
