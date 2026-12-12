import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ItemCard from './ItemCard.jsx'

const milk = { id: 1, name: 'Milk', quantity: 1, expiration: '2026-12-12' }

describe('ItemCard', () => {
  it('saves edits and returns to the normal card', async () => {
    const onEdit = vi.fn().mockResolvedValue(true)
    render(<ItemCard item={milk} onEdit={onEdit} onRemove={vi.fn()} />)
    fireEvent.click(screen.getByText('Edit'))
    fireEvent.change(screen.getByLabelText('Quantity'), { target: { value: '3' } })
    fireEvent.click(screen.getByText('Save'))
    await waitFor(() => expect(screen.queryByText('Save')).toBeNull())
    expect(onEdit).toHaveBeenCalledWith(1, { name: 'Milk', quantity: 3, expiration: '2026-12-12' })
  })
})
