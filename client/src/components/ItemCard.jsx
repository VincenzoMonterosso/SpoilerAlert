import { daysLeft, status } from '../data.js'

function badgeText(days) {
  if (days < 0) return `Expired ${-days}d ago`
  if (days === 0) return 'Expires today'
  return `${days} days left`
}

export default function ItemCard({ item, onRemove }) {
  const days = daysLeft(item.expiration)
  return (
    <li className="card">
      <span className={`badge ${status(days)}`}>{badgeText(days)}</span>
      <h2>{item.name}</h2>
      <p className="label">Qty {item.quantity} · {item.expiration.slice(0, 10)}</p>
      {onRemove && (
        <button className="btn btn-ghost btn-small" onClick={() => onRemove(item.id)}>
          Remove
        </button>
      )}
    </li>
  )
}
