import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { useAuth } from '../auth/AuthContext'
import Layout from '../components/Layout'
import FriesCard from '../components/FriesCard'

export default function MyLogs() {
  const { token } = useAuth()
  const [logs, setLogs] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    setError('')
    api
      .mine(token)
      .then(setLogs)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const onDelete = async (id) => {
    if (!window.confirm('Delete this fries log?')) return
    try {
      await api.remove(id, token)
      setLogs((prev) => prev.filter((l) => l._id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Layout>
      <section className="page-head">
        <div>
          <h1>My logs</h1>
          <p className="lede">Your personal fry trail across Lahore.</p>
        </div>
        <Link to="/new" className="btn btn--primary">
          New log
        </Link>
      </section>

      {loading ? <p className="status">Loading…</p> : null}
      {error ? <p className="status status--error">{error}</p> : null}

      {!loading && logs.length === 0 ? (
        <p className="status">
          Nothing yet. <Link to="/new">Log your first plate</Link>.
        </p>
      ) : null}

      <div className="feed__grid">
        {logs.map((log, i) => (
          <div
            key={log._id}
            className="feed__item"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <FriesCard
              log={log}
              actions={
                <>
                  <Link to={`/edit/${log._id}`} className="btn btn--ghost">
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="btn btn--danger"
                    onClick={() => onDelete(log._id)}
                  >
                    Delete
                  </button>
                </>
              }
            />
          </div>
        ))}
      </div>
    </Layout>
  )
}
