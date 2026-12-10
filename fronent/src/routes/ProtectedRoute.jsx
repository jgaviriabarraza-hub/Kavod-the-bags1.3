// ============================================================
// ProtectedRoute.jsx
// Pertenece a: Clase 04 - Dashboard y rutas protegidas
// ------------------------------------------------------------
// Componente "guardian de ruta". Se usa envolviendo las rutas del
// dashboard en App.jsx. Si el usuario NO ha iniciado sesion, lo
// redirige automaticamente a /login en vez de mostrar el contenido.
// ============================================================

// Navigate redirige a otra ruta; Outlet renderiza la ruta hija activa
import { Navigate, Outlet } from 'react-router-dom';
// Hook para leer el estado de sesion (usuario, cargando, etc)
import { useAuth } from '../context/AuthContext';

// No recibe props: se usa como elemento envolvente en App.jsxa
function ProtectedRoute() {
  // Leemos del contexto si hay sesion activa y si todavia se esta verificando
  const { estaAutenticado, cargando } = useAuth();

  // Mientras se revisa si habia una sesion guardada en localStorage,
  // mostramos un mensaje corto en vez de parpadear hacia /login.
  if (cargando) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  // Si no hay sesion activa, <Navigate> redirige a /login
  if (!estaAutenticado) {
    return <Navigate to="/login" replace />;
  }

  // <Outlet /> renderiza la ruta hija que corresponda
  // (por ejemplo DashboardLayout con sus paginas internas)
  return <Outlet />;
}

// Exportamos el componente para usarlo en App.jsx
export default ProtectedRoute;
