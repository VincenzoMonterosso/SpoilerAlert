import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Scanner from './Scanner.jsx'

const { start } = vi.hoisted(() => ({ start: vi.fn() }))

vi.mock('html5-qrcode', () => ({
  Html5Qrcode: class {
    start = start
    stop = vi.fn().mockResolvedValue()
  },
  Html5QrcodeSupportedFormats: {},
}))

describe('Scanner', () => {
  it('reports a barcode only once even if the camera reads it repeatedly', async () => {
    start.mockImplementation((camera, config, onSuccess) => {
      onSuccess('3017624010701')
      onSuccess('3017624010701')
      return Promise.resolve()
    })
    const onScan = vi.fn()
    render(<Scanner onScan={onScan} />)
    await waitFor(() => expect(onScan).toHaveBeenCalledWith('3017624010701'))
    expect(onScan).toHaveBeenCalledTimes(1)
  })

  it('shows a message when the camera is unavailable', async () => {
    start.mockRejectedValue(new Error('Permission denied'))
    render(<Scanner onScan={vi.fn()} />)
    expect(await screen.findByText(/Camera unavailable/)).toBeTruthy()
  })
})
