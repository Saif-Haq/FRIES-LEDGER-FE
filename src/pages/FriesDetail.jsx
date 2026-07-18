import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, mediaUrl } from '../api'
import { useAuth } from '../auth/AuthContext'
import Layout from '../components/Layout'

export default function FriesDetail() {
  const { id } = useParams()
  const { user, isAuthenticated } = useAuth()
  const [log, setLog] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    api
      .getOne(id)
      .then((res) => {
        if (!cancelled) setLog(res)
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
  }, [id])

  const isOwner =
    isAuthenticated &&
    log?.user &&
    (log.user._id === user?.id || log.user === user?.id)

  return (
    <Layout>
      {loading ? <p className="status">Loading…</p> : null}
      {error ? <p className="status status--error">{error}</p> : null}
      {log ? (
        <article className="detail">
          <div className="detail__media">
            <img src={mediaUrl(log.imageUrl)} alt={log.spotName} />
          </div>
          <div className="detail__body">
            <p className="fry-card__meta">
              {log.area} · @{log.user?.username || 'anon'} · {log.rating}/5
            </p>
            <h1>{log.spotName}</h1>
            <p className="fry-card__tags">
              {log.friesType} · {log.spiceLevel.replace('_', ' ')} ·{' '}
              {log.crispiness.replace('_', ' ')}
              {log.pricePkr != null ? ` · Rs ${log.pricePkr}` : ''}
              {log.sauce ? ` · ${log.sauce}` : ''}
            </p>
            {log.notes ? <p className="detail__notes">{log.notes}</p> : null}
            {isOwner ? (
              <Link to={`/edit/${log._id}`} className="btn btn--ghost">
                Edit this log
              </Link>
            ) : null}
          </div>
        </article>
      ) : null}
    </Layout>
  )
}
