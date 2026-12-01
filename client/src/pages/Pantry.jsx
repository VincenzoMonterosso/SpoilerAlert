import { Link } from 'react-router'
import { daysLeft, status } from '../data.js'

function badgeText(days) {
  if (days < 0) return `Expired ${-days}d ago`
  if (days === 0) return 'Expires today'
  return `${days} days left`
}

export default function Pantry({ items, onRemove }) {
  const sorted = [...items].sort((a, b) => a.expires.localeCompare(b.expires))

  return (
    <section>
      <h1>Pantry</h1>
      <ul className="grid">
        {sorted.map((item) => {
          const days = daysLeft(item.expires)
          return (
            <li key={item.id} className="card">
              <span className={`badge ${status(days)}`}>{badgeText(days)}</span>
              <h2>{item.name}</h2>
              <p className="label">Qty {item.quantity} · {item.expires}</p>
              <button className="btn btn-ghost btn-small" onClick={() => onRemove(item.id)}>
                Remove
              </button>
            </li>
          )
        })}
        <li>
          <Link to="/add" className="add-card" aria-label="Add item">+</Link>
        </li>
      </ul>
    </section>
  )
}
