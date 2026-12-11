
import type { AppStatus } from '../types/app'

interface StatusMessageProps {
  status: AppStatus
  errorMessage: string
  resultCount: number
  onRetry: () => void
}

function StatusMessage({
  status,
  errorMessage,
  resultCount,
  onRetry,
}: StatusMessageProps) {

  if (status === 'initial') {
    return (
      <p className="status-message" role="status">
        Ingresá una búsqueda para consultar las cotizaciones.
      </p>
    )
  }

  if (status === 'loading') {
    return (
      <p className="status-message" role="status" aria-live="polite">
        Consultando cotizaciones...
      </p>
    )
  }

  if (status === 'error') {
    return (
      <div role="alert" className="status-message">
        <p>
          {errorMessage ||
            'No se pudieron cargar las cotizaciones.'}
        </p>

        <button type="button" onClick={onRetry}>
          Reintentar
        </button>
      </div>
    )
  }

  if (status === 'empty') {
    return (
      <p className="status-message" role="status">
        No hay cotizaciones disponibles en este momento.
      </p>
    )
  }

  if (status === 'success' && resultCount === 0) {
    return (
      <p className="status-message" role="status">
        No se encontraron criptomonedas con esos criterios.
      </p>
    )
  }

  if (status === 'success') {
    return (
      <p className="status-message" role="status">
        Se encontraron {resultCount} criptomonedas.
      </p>
    )
  }

  return null
}

export default StatusMessage
