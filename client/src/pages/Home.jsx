import { Link } from 'react-router'
import ItemCard from '../components/ItemCard.jsx'

export default function Home({ items, onRemove }) {
  const soonest = [...items].sort((a, b) => a.expires.localeCompare(b.expires)).slice(0, 4)

  return (
    <section className="hero">
      <div>
        <p className="label">Online Pantry.</p>
        <h1>Use it <span>Or Lose It.</span></h1>
        <p className="lead">Food Management - Made Easy</p>
        <Link to="/pantry" className="btn">View Pantry</Link>
      </div>
      <div className="preview">
        <div className="preview-head">
          <h2>Pantry</h2>
          <p className="label">{items.length} items</p>
        </div>
        <ul className="grid">
          {soonest.map((item) => (
            <ItemCard key={item.id} item={item} onRemove={onRemove} />
          ))}
        </ul>
        <p className="label">A little clarity before your next meal.</p>
      </div>
    </section>
  )
}
