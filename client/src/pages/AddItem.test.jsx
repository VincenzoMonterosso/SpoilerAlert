import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, it, expect, vi } from 'vitest'
import AddItem from './AddItem.jsx'

vi.mock('../components/Scanner.jsx', () => ({
  default: ({ onScan }) => <button onClick={() => onScan('3017624010701')}>Fake scan</button>,
}))

function scan() {
  render(<MemoryRouter><AddItem onAdd={vi.fn()} /></MemoryRouter>)
  fireEvent.click(screen.getByText('Scan barcode'))
  fireEvent.click(screen.getByText('Fake scan'))
}

describe('AddItem barcode scan', () => {
  it('fills in the name of a product that was found', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ name: 'Nutella' }) }))
    scan()
    expect(await screen.findByDisplayValue('Nutella')).toBeTruthy()
    expect(screen.getByText('Found barcode 3017624010701')).toBeTruthy()
  })

  it('asks for the name when the product is not found', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    scan()
    expect(await screen.findByText('Barcode 3017624010701 not found, type the name')).toBeTruthy()
  })

  it('asks for the name when the server is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    scan()
    expect(await screen.findByText('Barcode 3017624010701 not found, type the name')).toBeTruthy()
  })
})
