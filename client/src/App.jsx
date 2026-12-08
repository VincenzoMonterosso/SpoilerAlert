import { useState } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router'
import { Show, SignInButton, UserButton, RedirectToSignIn } from '@clerk/react'
import { mockItems } from './data.js'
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
  const [items, setItems] = useState(mockItems)

  function addItem(item) {
    setItems([...items, { ...item, id: Date.now() }])
  }

  function removeItem(id) {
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
          <Route path="/" element={<Home items={items} onRemove={removeItem} />} />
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
