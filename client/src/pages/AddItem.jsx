import { useState } from 'react'
import { useNavigate } from 'react-router'
import Scanner from '../components/Scanner.jsx'

export default function AddItem({ onAdd }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', barcode: '', expires: '', quantity: 1 })
  const [scanning, setScanning] = useState(false)

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function submit(e) {
    e.preventDefault()
    onAdd({ ...form, quantity: Number(form.quantity) })
    navigate('/pantry')
  }

  return (
    <section>
      <h1>Add item</h1>
      <form className="form" onSubmit={submit}>
        <label>
          <span className="label">Name</span>
          <input name="name" value={form.name} onChange={update} required />
        </label>
        <label>
          <span className="label">Barcode</span>
          <div className="row">
            <input name="barcode" value={form.barcode} onChange={update} />
            <button type="button" className="btn btn-ghost" onClick={() => setScanning(true)}>
              Scan
            </button>
          </div>
        </label>
        {scanning && (
          <Scanner
            onScan={(code) => setForm({ ...form, barcode: code })}
            onClose={() => setScanning(false)}
          />
        )}
        <label>
          <span className="label">Expiration date</span>
          <input type="date" name="expires" value={form.expires} onChange={update} required />
        </label>
        <label>
          <span className="label">Quantity</span>
          <input type="number" name="quantity" min="1" value={form.quantity} onChange={update} />
        </label>
        <button className="btn">Save item</button>
      </form>
    </section>
  )
}
