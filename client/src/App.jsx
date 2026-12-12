import { useState, useEffect } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router'
import { Show, SignInButton, UserButton, RedirectToSignIn, useAuth } from '@clerk/react'
import Home from './pages/Home.jsx'
import Pantry from './pages/Pantry.jsx'
import AddItem from './pages/AddItem.jsx'
import NotFound from './pages/NotFound.jsx'

function Protected({ children }) {
  return (
    <Show when="signed-in" fallback={<RedirectToSignIn />}>
      {children}
    </Show>
  )
}

export default function App() {
  const { isSignedIn } = useAuth()
  const [items, setItems] = useState([])
  const [error, setError] = useState('')

  async function request(message, path, options) {
    try {
      const res = await fetch(path, options)
      if (!res.ok) throw new Error()
      setError('')
      return res.status === 204 || res.json()
    } catch {
      setError(message)
    }
  }

  useEffect(() => {
    if (isSignedIn) {
      fetch('/items')
        .then((res) => (res.ok ? res.json() : Promise.reject()))
        .then(setItems)
        .catch(() => setError("Couldn't load your pantry."))
    }
  }, [isSignedIn])

  async function addItem(item) {
    const saved = await request("Couldn't save the item.", '/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    if (saved) setItems([...items, saved])
    return saved
  }

  async function editItem(id, changes) {
    const ok = await request("Couldn't update the item.", `/items/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(changes),
    })
    if (ok) setItems(items.map((item) => (item.id === id ? { ...item, ...changes } : item)))
    return ok
  }

  async function removeItem(id) {
    if (await request("Couldn't remove the item.", `/items/${id}`, { method: 'DELETE' })) {
      setItems(items.filter((item) => item.id !== id))
    }
  }

  return (
    <>
      <header className="header">
        <Link to="/" className="logo">Spoiler <span>Alert</span></Link>
        <nav className="nav">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="user">Sign in</button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <NavLink to="/pantry">Pantry</NavLink>
            <UserButton />
          </Show>
        </nav>
      </header>
      <main className="main">
        {error && <p className="error">{error} Please try again.</p>}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pantry" element={<Protected><Pantry items={items} onEdit={editItem} onRemove={removeItem} /></Protected>} />
          <Route path="/add" element={<Protected><AddItem onAdd={addItem} /></Protected>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        <Link to="/" className="logo">Spoiler <span>Alert</span></Link>
        <div className="footer-row label">
          <p>© 2026 Spoiler Alert</p>
          <p>Made for everyday kitchens.</p>
        </div>
      </footer>
    </>
  )
}
