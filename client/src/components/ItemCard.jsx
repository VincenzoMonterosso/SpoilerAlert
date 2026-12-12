import { useState } from 'react'
import { daysLeft, status } from '../data.js'

function badgeText(days) {
  if (days < 0) return `Expired ${-days}d ago`
  if (days === 0) return 'Expires today'
  return `${days} days left`
}

export default function ItemCard({ item, onEdit, onRemove }) {
  const [editing, setEditing] = useState(false)
  const days = daysLeft(item.expiration)

  async function save(e) {
    e.preventDefault()
    const changes = Object.fromEntries(new FormData(e.target))
    if (await onEdit(item.id, { ...changes, quantity: Number(changes.quantity) })) {
      setEditing(false)
    }
  }

  if (editing) {
    return (
      <li className="card">
        <form className="form" onSubmit={save}>
          <input name="name" aria-label="Name" defaultValue={item.name} required />
          <input type="number" name="quantity" aria-label="Quantity" min="1" defaultValue={item.quantity} />
          <input type="date" name="expiration" aria-label="Expiration" defaultValue={item.expiration.slice(0, 10)} required />
          <div className="actions">
            <button className="btn btn-small">Save</button>
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </div>
        </form>
      </li>
    )
  }

  return (
    <li className="card">
      <span className={`badge ${status(days)}`}>{badgeText(days)}</span>
      <h2>{item.name}</h2>
      <p className="label">Qty {item.quantity} · {item.expiration.slice(0, 10)}</p>
      {onRemove && (
        <div className="actions">
          <button className="btn btn-ghost btn-small" onClick={() => setEditing(true)}>
            Edit
          </button>
          <button className="btn btn-ghost btn-small" onClick={() => onRemove(item.id)}>
            Remove
          </button>
        </div>
      )}
    </li>
  )
}
