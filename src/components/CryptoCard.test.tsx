import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import CryptoCard from './CryptoCard'
import { useFavoriteStore } from '../store/favoriteStore'
import type { Crypto } from '../types/crypto'

const crypto: Crypto = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'btc',
  price: 65000,
}  

describe('CryptoCard - favoritos', () => {
  beforeEach(() => {
    localStorage.clear()
    useFavoriteStore.setState({ favorites: [] })
  })

  it('permite agregar y quitar una criptomoneda de favoritos', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <CryptoCard
          crypto={crypto}
          currency="usd"
          onToggleFavorite={(id) =>
            useFavoriteStore.getState().toggleFavorite(id)
          }
        />
      </MemoryRouter>
    )

    const addButton = screen.getByRole('button', {
      name: 'Agregar Bitcoin a favoritas',
    })

    expect(addButton).toHaveAttribute('aria-pressed', 'false')

    await user.click(addButton)

    const removeButton = screen.getByRole('button', {
      name: 'Quitar Bitcoin de favoritas',
    })

    expect(removeButton).toHaveAttribute('aria-pressed', 'true')

    await user.click(removeButton)

    const finalButton = screen.getByRole('button', {
      name: 'Agregar Bitcoin a favoritas',
    })

    expect(finalButton).toHaveAttribute('aria-pressed', 'false')
  })
})