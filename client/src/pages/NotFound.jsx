import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="hero">
      <p className="label">404</p>
      <h1>This page has gone off.</h1>
      <div className="actions">
        <Link to="/" className="btn">Back home</Link>
      </div>
    </section>
  )
}
