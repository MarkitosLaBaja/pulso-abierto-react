import { describe, it, expect, vi, afterEach } from 'vitest'
import { fetchCryptos } from './cryptoService'

describe('cryptoService', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('obtiene correctamente las cotizaciones cuando la respuesta HTTP es exitosa', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 65000 },
        ethereum: { usd: 3000 },
        solana: { usd: 150 },
      }),
    })

    vi.stubGlobal('fetch', mockFetch)

    const result = await fetchCryptos('usd')

    expect(result).toHaveLength(3)
    expect(result[0]).toEqual({
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'btc',
      price: 65000,
    })

    expect(mockFetch).toHaveBeenCalledOnce()
  })

  it('genera un error cuando la respuesta HTTP no es exitosa', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    })

    vi.stubGlobal('fetch', mockFetch)

    await expect(fetchCryptos('usd')).rejects.toThrow(
      'Error HTTP 500: no se pudieron obtener las cotizaciones.',
    )

    expect(mockFetch).toHaveBeenCalledOnce()
  })
})
