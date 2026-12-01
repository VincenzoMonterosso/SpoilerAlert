import { Link } from 'react-router'

export default function Home() {
  return (
    <section className="hero">
      <p className="label">Online Pantry</p>
      <h1>Use it or lose it</h1>
      <p className="lead">
        Track what's in your fridge
      </p>
      <div className="actions">
        <Link to="/pantry" className="btn">View pantry</Link>
      </div>
    </section>
  )
}
