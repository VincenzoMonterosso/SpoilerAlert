import { Link } from 'react-router'
import ItemCard from '../components/ItemCard.jsx'
import { sampleItems } from '../data.js'

export default function Home() {
  const sorted = [...sampleItems].sort((a, b) => a.expiration.localeCompare(b.expiration))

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
          <p className="label">{sampleItems.length} items</p>
        </div>
        <ul className="grid">
          {sorted.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </ul>
        <p className="label">A little clarity before your next meal.</p>
      </div>
    </section>
  )
}
