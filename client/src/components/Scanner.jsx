export default function Scanner({ onClose }) {
  return (
    <div className="scanner">
      <p className="label">Barcode scanner stubbed</p>
      <button type="button" className="btn btn-ghost btn-small" onClick={onClose}>
        Close
      </button>
    </div>
  )
}
