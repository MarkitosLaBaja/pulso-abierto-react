import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import HomePage from './HomePage'
import { fetchCryptos } from '../services/cryptoService'
import { useFavoriteStore } from '../store/favoriteStore'
import type { Crypto } from '../types/crypto'

vi.mock('../services/cryptoService', () => ({
  fetchCryptos: vi.fn(),
}))

vi.mock('../components/QueryControls', () => ({
  default: () => null,
}))

vi.mock('../components/CryptoList', () => ({
  default: ({ cryptos }: { cryptos: Crypto[] }) => (
    <ul>
      {cryptos.map((crypto) => (
        <li key={crypto.id}>{crypto.name}</li>
      ))}
    </ul>
  ),
}))

const mockCryptos: Crypto[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'btc',
    price: 65000,
  },
]

describe('HomePage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
    useFavoriteStore.setState({ favorites: [] })
  })

  it('muestra las criptomonedas cuando la consulta es exitosa', async () => {
    vi.mocked(fetchCryptos).mockResolvedValueOnce(mockCryptos)

    render(<HomePage />)

    expect(
      await screen.findByText('Bitcoin')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Se encontraron 1 criptomonedas.')
    ).toBeInTheDocument()
  })

  it('muestra un mensaje cuando no hay cotizaciones disponibles', async () => {
    vi.mocked(fetchCryptos).mockResolvedValueOnce([])

    render(<HomePage />)

    expect(
      await screen.findByText(
        'No hay cotizaciones disponibles en este momento.'
      )
    ).toBeInTheDocument()
  })

  it('muestra un error y permite reintentar la consulta', async () => {
    const user = userEvent.setup()

    vi.mocked(fetchCryptos)
      .mockRejectedValueOnce(new Error('Error de conexión'))
      .mockResolvedValueOnce(mockCryptos)

    render(<HomePage />)

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent('Error de conexión')

    await user.click(
      screen.getByRole('button', { name: 'Reintentar' })
    )

    expect(
      await screen.findByText('Bitcoin')
    ).toBeInTheDocument()

    await waitFor(() => {
      expect(fetchCryptos).toHaveBeenCalledTimes(2)
    })
  })
})