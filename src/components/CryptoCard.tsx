
import { Link } from 'react-router-dom'
import type { Crypto } from '../types/crypto'
import type { Currency } from '../types/api'
import { useFavoriteStore } from '../store/favoriteStore'

interface CryptoCardProps {
  crypto: Crypto
  onToggleFavorite: (id: string) => void
  currency: Currency
}

function CryptoCard({
  crypto,
  onToggleFavorite,
  currency,
}: CryptoCardProps) {
  const favorites = useFavoriteStore(
    (state) => state.favorites
  )

  const isFavorite = favorites.includes(crypto.id)

  console.log('CRIPTO RECIBIDA:', crypto)
  console.log('MONEDA RECIBIDA:', currency)
  return (
    <article className="crypto-card">
      <div className="crypto-card-header">
        <span className="header-bitcoin-icon" aria-hidden="true">
  ₿
</span>
        <div>
          <h3 className="crypto-name">{crypto.name}</h3>

          <span className="crypto-ticker">
            {crypto.symbol?.toUpperCase() ?? 'N/A'}
          </span>
        </div>

        <button
          type="button"
          className="favorite-button"
         onClick={() => {
          console.log('CLICK EN FAVORITO:', crypto.id)
          onToggleFavorite(crypto.id)
         }} 

          aria-label={
            isFavorite
              ? `Quitar ${crypto.name} de favoritas`
              : `Agregar ${crypto.name} a favoritas`
          }
          aria-pressed={isFavorite}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <p className="crypto-price-label">Precio actual</p>

      <p className="crypto-price">
        {new Intl.NumberFormat('es-AR', {
          style: 'currency',
          currency: currency.toUpperCase(),
        }).format(crypto.price)}
      </p>

    <Link
  to={`/criptomonedas/${crypto.id}`}
  state={{
    currency: currency,
    isFavorite: isFavorite,
  }}
  className="secondary-button"
>
  Ver detalles
</Link>
    </article>
  )
}

export default CryptoCard
