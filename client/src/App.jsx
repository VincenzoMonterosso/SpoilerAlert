import { useState } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router'
import { Show, SignInButton, UserButton } from '@clerk/react'
import { mockItems } from './data.js'
import Home from './pages/Home.jsx'
import Pantry from './pages/Pantry.jsx'
import AddItem from './pages/AddItem.jsx'
import NotFound from './pages/NotFound.jsx'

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
          <NavLink to="/pantry">Pantry</NavLink>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="user">Sign in</button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>
        </nav>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home items={items} onRemove={removeItem} />} />
          <Route path="/pantry" element={<Pantry items={items} onRemove={removeItem} />} />
          <Route path="/add" element={<AddItem onAdd={addItem} />} />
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
