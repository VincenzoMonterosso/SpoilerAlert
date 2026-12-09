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

  useEffect(() => {
    if (isSignedIn) {
      fetch('/items').then((res) => res.json()).then(setItems)
    }
  }, [isSignedIn])

  async function addItem(item) {
    const res = await fetch('/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    setItems([...items, await res.json()])
  }

  async function removeItem(id) {
    await fetch(`/items/${id}`, { method: 'DELETE' })
    setItems(items.filter((item) => item.id !== id))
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
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pantry" element={<Protected><Pantry items={items} onRemove={removeItem} /></Protected>} />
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
