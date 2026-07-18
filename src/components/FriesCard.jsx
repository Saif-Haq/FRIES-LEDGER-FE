import { Link } from 'react-router-dom'
import { mediaUrl } from '../api'

export default function FriesCard({ log, actions }) {
  const author = log.user?.username || 'anon'
  const when = log.createdAt
    ? new Date(log.createdAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      })
    : ''

  return (
    <article className="fry-card">
      <div className="fry-card__media">
        <img src={mediaUrl(log.imageUrl)} alt={`Fries from ${log.spotName}`} />
        <span className="fry-card__rating">{log.rating}/5</span>
      </div>
      <div className="fry-card__body">
        <p className="fry-card__meta">
          <span>{log.area}</span>
          <span aria-hidden="true">·</span>
          <span>@{author}</span>
          {when ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{when}</span>
            </>
          ) : null}
        </p>
        <h3 className="fry-card__title">
          <Link to={`/fries/${log._id}`}>{log.spotName}</Link>
        </h3>
        <p className="fry-card__tags">
          {log.friesType} · {log.spiceLevel.replace('_', ' ')} ·{' '}
          {log.crispiness.replace('_', ' ')}
          {log.pricePkr != null ? ` · Rs ${log.pricePkr}` : ''}
        </p>
        {log.notes ? <p className="fry-card__notes">{log.notes}</p> : null}
        {actions ? <div className="fry-card__actions">{actions}</div> : null}
      </div>
    </article>
  )
}
