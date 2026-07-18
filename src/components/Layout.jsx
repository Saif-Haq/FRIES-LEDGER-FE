import { NavLink, Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Layout({ children, hero = false }) {
  const { user, isAuthenticated, logout } = useAuth()

  return (
    <div className="shell">
      <div className="atmosphere" aria-hidden="true" />
      <header className={`topbar ${hero ? 'topbar--hero' : ''}`}>
        <Link to="/" className="brand">
          <span className="brand__mark">FryLedger</span>
          <span className="brand__sub">Lahore</span>
        </Link>
        <nav className="nav">
          <NavLink to="/" end>
            Timeline
          </NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/mine">My logs</NavLink>
              <NavLink to="/new" className="nav__cta">
                Log fries
              </NavLink>
              <button type="button" className="nav__ghost" onClick={logout}>
                Out · {user?.username}
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Sign in</NavLink>
              <NavLink to="/register" className="nav__cta">
                Join
              </NavLink>
            </>
          )}
        </nav>
      </header>
      <main className="main">{children}</main>
      <footer className="foot">
        <p>Street-stall truth, ranked by the city.</p>
      </footer>
    </div>
  )
}
