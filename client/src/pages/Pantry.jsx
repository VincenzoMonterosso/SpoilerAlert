import { Link } from 'react-router'
import ItemCard from '../components/ItemCard.jsx'

export default function Pantry({ items, onEdit, onRemove }) {
  const sorted = [...items].sort((a, b) => a.expiration.localeCompare(b.expiration))

  return (
    <section>
      <h1>Pantry</h1>
      <ul className="grid">
        {sorted.map((item) => (
          <ItemCard key={item.id} item={item} onEdit={onEdit} onRemove={onRemove} />
        ))}
        <li>
          <Link to="/add" className="add-card" aria-label="Add item">+</Link>
        </li>
      </ul>
    </section>
  )
}
