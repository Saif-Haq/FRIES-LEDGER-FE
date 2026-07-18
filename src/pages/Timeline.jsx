import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import Layout from '../components/Layout'
import FriesCard from '../components/FriesCard'
import { useAuth } from '../auth/AuthContext'

export default function Timeline() {
  const { isAuthenticated } = useAuth()
  const [page, setPage] = useState(1)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')

    api
      .timeline(page, 12)
      .then((res) => {
        if (!cancelled) setData(res)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [page])

  return (
    <Layout hero>
      <section className="hero">
        <p className="hero__eyebrow">Public ledger</p>
        <h1 className="hero__brand">FryLedger</h1>
        <p className="hero__line">
          The best fries in Lahore, logged with photos by people who actually eat
          them.
        </p>
        <div className="hero__cta">
          {isAuthenticated ? (
            <Link to="/new" className="btn btn--primary">
              Log a plate
            </Link>
          ) : (
            <Link to="/register" className="btn btn--primary">
              Start logging
            </Link>
          )}
          <a href="#feed" className="btn btn--ghost">
            Browse the timeline
          </a>
        </div>
      </section>

      <section id="feed" className="feed">
        <div className="feed__head">
          <h2>City timeline</h2>
          <p>Newest fries first. Everyone can read it.</p>
        </div>

        {loading ? <p className="status">Loading the stall…</p> : null}
        {error ? <p className="status status--error">{error}</p> : null}

        {!loading && !error && data?.data?.length === 0 ? (
          <p className="status">No fries logged yet. Be the first.</p>
        ) : null}

        <div className="feed__grid">
          {data?.data?.map((log, i) => (
            <div
              key={log._id}
              className="feed__item"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <FriesCard log={log} />
            </div>
          ))}
        </div>

        {data && data.totalPages > 1 ? (
          <div className="pager">
            <button
              type="button"
              className="btn btn--ghost"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Prev
            </button>
            <span>
              {page} / {data.totalPages}
            </span>
            <button
              type="button"
              className="btn btn--ghost"
              disabled={page >= data.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        ) : null}
      </section>
    </Layout>
  )
}
