import type { Crypto } from '../types/crypto'
import CryptoCard from './CryptoCard'
import type { Currency } from '../types/api'
import { useFavoriteStore } from '../store/favoriteStore'

interface CryptoListProps {
  cryptos: Crypto[]
  currency: Currency
}

function CryptoList({
  cryptos,
  currency,
}: CryptoListProps) {
  const toggleFavorite = useFavoriteStore(
    (state) => state.toggleFavorite
  )
  console.log('TOGGLE FAVORITE:', toggleFavorite)
  
  console.log('MONEDA EN CRYPTOLIST:', currency)
  if (cryptos.length === 0) {
    return (
      <p className="empty-message">
        No hay criptomonedas disponibles.
      </p>
    )
  }

  return (
    <div className="crypto-grid">
      {cryptos.map((crypto) => (
        <CryptoCard
          key={crypto.id}
          crypto={crypto}
          currency={currency}
          onToggleFavorite={toggleFavorite}        />
      ))}
    </div>
  )
}

export default CryptoList
