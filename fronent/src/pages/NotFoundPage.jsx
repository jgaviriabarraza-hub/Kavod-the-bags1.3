// ============================================================
// NotFoundPage.jsx
// Pertenece a: Clase 04 - Dashboard y rutas protegidas
// ------------------------------------------------------------
// Pagina que se muestra cuando la URL no coincide con ninguna
// ruta definida en App.jsx (ruta comodin "*").
// ============================================================

// Link crea una navegacion interna sin recargar la pagina
import { Link } from 'react-router-dom';

// No recibe props: es el "element" de la ruta comodin "*" en App.jsx
function NotFoundPage() {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 text-center px-3">
      <h1 className="display-4 fw-bold text-primary">404</h1>
      <p className="text-muted mb-4">La pagina que buscas no existe.</p>
      <Link to="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </div>
  );
}

// Exportamos la pagina para usarla en la ruta comodin de App.jsx
export default NotFoundPage;
