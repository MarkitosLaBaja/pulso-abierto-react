
import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { fetchCryptos } from '../services/cryptoService'
import type { Crypto } from '../types/crypto'
import type { Currency } from '../types/api'
import { useFavoriteStore } from '../store/favoriteStore'

function CryptoDetailPage() {
  const { id } = useParams()
  const location = useLocation()

  // Estado global de favoritos
  const favorites = useFavoriteStore((state) => state.favorites)
  const toggleFavorite = useFavoriteStore(
    (state) => state.toggleFavorite
  )

  const isFavorite = id ? favorites.includes(id) : false

  // Moneda recibida desde la página principal
  const navigationState = location.state as {
    currency?: Currency
  } | null

  const currency: Currency =
    navigationState?.currency === 'eur' ||
    navigationState?.currency === 'ars'
      ? navigationState.currency
      : 'usd'

  // Estados locales
  const [crypto, setCrypto] = useState<Crypto | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [requestKey, setRequestKey] = useState(0)

  // Consulta de la criptomoneda
  useEffect(() => {
    const controller = new AbortController()

    async function loadCrypto() {
      setLoading(true)
      setError('')

      try {
        const cryptos = await fetchCryptos(
          currency,
          controller.signal
        )

        const result = cryptos.find((item) => item.id === id)

        if (!result) {
          setCrypto(null)
          return
        }

        setCrypto(result)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setError(
          error instanceof Error
            ? error.message
            : 'No se pudo cargar la cotización.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadCrypto()

    return () => {
      controller.abort()
    }
  }, [id, currency, requestKey])

  // Estado de carga
  if (loading) {
    return (
      <main className="container main-content">
        <p role="status">Cargando información...</p>
      </main>
    )
  }

  // Estado de error con posibilidad de reintentar
  if (error) {
    return (
      <main className="container main-content">
        <p role="alert">{error}</p>

        <button
          type="button"
          onClick={() =>
            setRequestKey((previous) => previous + 1)
          }
        >
          Reintentar
        </button>

        <Link to="/" className="secondary-button">
          Volver a cotizaciones
        </Link>
      </main>
    )
  }

  // Criptomoneda no encontrada
  if (!crypto) {
    return (
      <main className="container main-content">
        <h2>Criptomoneda no encontrada</h2>

        <Link to="/" className="secondary-button">
          Volver a cotizaciones
        </Link>
      </main>
    )
  }

  // Detalle de la criptomoneda
  return (
    <main className="container main-content">
      <section className="detail-card">
        <h1>{crypto.name}</h1>

        <p>
          Símbolo: {crypto.symbol.toUpperCase()}
        </p>

        <p>Precio actual:</p>

        <h2>
          {new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: currency.toUpperCase(),
          }).format(crypto.price)}
        </h2>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
            marginTop: '20px',
          }}
        >
          <button
            type="button"
            onClick={() => {
              if (id) {
                toggleFavorite(id)
              }
            }}
            style={{
              backgroundColor: isFavorite ? '#d94848' : '#00a889',
              color: 'white',
              padding: '12px 20px',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '16px',
              width: 'auto',
            }}
          >
            {isFavorite
              ? '♥ Quitar de favoritos'
              : '♡ Agregar a favoritos'}
          </button>

          <Link
            to="/"
            className="secondary-button"
            style={{
              width: 'auto',
              display: 'inline-block',
              textDecoration: 'none',
            }}
          >
            Volver a cotizaciones
          </Link>
        </div>
      </section>
    </main>
  )
}

export default CryptoDetailPage
