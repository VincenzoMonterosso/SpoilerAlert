import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router'
import Scanner from '../components/Scanner.jsx'

export default function AddItem({ onAdd }) {
  const navigate = useNavigate()
  const [mode, setMode] = useState('search')
  const [note, setNote] = useState('')
  const [form, setForm] = useState({ name: '', barcode: '', expiration: '', quantity: 1 })

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const scan = useCallback(async (barcode) => {
    const res = await fetch(`/products/${barcode}`).catch(() => null)
    const name = res?.ok ? (await res.json()).name : ''
    setForm((form) => ({ ...form, barcode, name }))
    setNote(name ? `Found barcode ${barcode}` : `Barcode ${barcode} not found, type the name`)
    setMode('search')
  }, [])

  async function submit(e) {
    e.preventDefault()
    if (await onAdd({ ...form, quantity: Number(form.quantity) })) {
      navigate('/pantry')
    }
  }

  return (
    <section>
      <h1>Add item</h1>
      <form className="form" onSubmit={submit}>
        <div className="tabs">
          <button type="button" className={mode === 'search' ? 'active' : ''} onClick={() => setMode('search')}>
            Search by name
          </button>
          <button type="button" className={mode === 'scan' ? 'active' : ''} onClick={() => setMode('scan')}>
            Scan barcode
          </button>
        </div>
        {mode === 'search' ? (
          <label>
            <span className="label">Item name</span>
            <input name="name" placeholder="e.g. Greek yogurt" value={form.name} onChange={update} required />
            {note && <span className="label">{note}</span>}
          </label>
        ) : (
          <Scanner onScan={scan} />
        )}
        <label>
          <span className="label">Expiration date</span>
          <input type="date" name="expiration" value={form.expiration} onChange={update} required />
        </label>
        <label>
          <span className="label">Quantity</span>
          <input type="number" name="quantity" min="1" value={form.quantity} onChange={update} />
        </label>
        <button className="btn" disabled={!form.name}>Save item</button>
      </form>
    </section>
  )
}
