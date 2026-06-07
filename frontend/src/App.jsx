import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

// Pages publiques
import Home          from './pages/Home'
import Annonces      from './pages/Annonces'
import DetailAnnonce from './pages/DetailAnnonce'
import Recherche     from './pages/Recherche'
import Contact       from './pages/Contact'
import Login         from './pages/Login'
import Register      from './pages/Register'

// Pages client
import ClientFavoris  from './pages/client/Favoris'
import ClientProfil   from './pages/client/Profil'
import ClientVisites  from './pages/client/Visites'
import ClientMessages from './pages/client/Messages'

// Pages agent
import AgentDashboard  from './pages/agent/Dashboard'
import AgentAnnonces   from './pages/agent/GererAnnonces'
import AgentVisites    from './pages/agent/GererVisites'
import AgentMessages   from './pages/agent/Messages'
import AgentNewAnnonce from './pages/agent/NouvelleAnnonce'

// Pages admin
import AdminDashboard  from './pages/admin/Dashboard'
import AdminUsers      from './pages/admin/Users'
import AdminAnnonces   from './pages/admin/Annonces'
import AdminStats      from './pages/admin/Stats'

function PrivateRoute({ children, roles }) {
  const { user, isAuth } = useAuth()
  if (!isAuth) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user?.role)) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Publiques */}
          <Route path="/"              element={<Home />} />
          <Route path="/annonces"      element={<Annonces />} />
          <Route path="/annonces/:id"  element={<DetailAnnonce />} />
          <Route path="/recherche"     element={<Recherche />} />
          <Route path="/contact"       element={<Contact />} />
          <Route path="/login"         element={<Login />} />
          <Route path="/register"      element={<Register />} />

          {/* Client */}
          <Route path="/client/favoris"   element={<PrivateRoute roles={['client','agent','admin']}><ClientFavoris /></PrivateRoute>} />
          <Route path="/client/profil"    element={<PrivateRoute roles={['client','agent','admin']}><ClientProfil /></PrivateRoute>} />
          <Route path="/client/visites"   element={<PrivateRoute roles={['client']}><ClientVisites /></PrivateRoute>} />
          <Route path="/client/messages"  element={<PrivateRoute roles={['client']}><ClientMessages /></PrivateRoute>} />

          {/* Agent */}
          <Route path="/agent/dashboard"  element={<PrivateRoute roles={['agent','admin']}><AgentDashboard /></PrivateRoute>} />
          <Route path="/agent/annonces"   element={<PrivateRoute roles={['agent','admin']}><AgentAnnonces /></PrivateRoute>} />
          <Route path="/agent/annonces/new" element={<PrivateRoute roles={['agent','admin']}><AgentNewAnnonce /></PrivateRoute>} />
          <Route path="/agent/visites"    element={<PrivateRoute roles={['agent','admin']}><AgentVisites /></PrivateRoute>} />
          <Route path="/agent/messages"   element={<PrivateRoute roles={['agent','admin']}><AgentMessages /></PrivateRoute>} />

          {/* Admin */}
          <Route path="/admin/dashboard"  element={<PrivateRoute roles={['admin']}><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/users"      element={<PrivateRoute roles={['admin']}><AdminUsers /></PrivateRoute>} />
          <Route path="/admin/annonces"   element={<PrivateRoute roles={['admin']}><AdminAnnonces /></PrivateRoute>} />
          <Route path="/admin/stats"      element={<PrivateRoute roles={['admin']}><AdminStats /></PrivateRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
