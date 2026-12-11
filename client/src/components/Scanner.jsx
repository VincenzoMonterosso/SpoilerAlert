import { useEffect, useState } from 'react'
import { Html5Qrcode, Html5QrcodeSupportedFormats as Formats } from 'html5-qrcode'

export default function Scanner({ onScan }) {
  const [error, setError] = useState(false)

  useEffect(() => {
    // Grocery barcodes only
    const scanner = new Html5Qrcode('reader', {
      formatsToSupport: [Formats.EAN_13, Formats.EAN_8, Formats.UPC_A, Formats.UPC_E],
      verbose: false,
    })
    let done = false
    let started

    const timer = setTimeout(() => {
      started = scanner
        //scanner started
        .start({ facingMode: 'environment' }, { fps: 10, qrbox: { width: 260, height: 120 } }, (code) => {
          if (done) return // exit
          done = true
          onScan(code)
        }).catch(() => setError(true))
    })
    return () => {
      clearTimeout(timer)
      started?.then(() => scanner.stop()).catch(() => {})
    }
  }, [onScan])

  return (
    <div className="scanner">
      {error && <p className="label">Camera unavailable. Search by name instead.</p>}
      <div id="reader" />
    </div>
  )
}
