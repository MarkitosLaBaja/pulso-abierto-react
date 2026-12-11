import { Link } from 'react-router-dom'

function NotFoundPage() {
    return (
        <main className="intro-text">
            <section className="intro">
                <p className="eyebrown" >ERROR 404</p>

                <h1>Página no encontrada</h1>

                <p className="intro-text">
                    la diferencia que estás buscando no existe.
                </p>

                <Link to="/" className="intro-text">
                    Volver al inicio
                </Link>
            </section>
        </main>
    )
}

export default NotFoundPage