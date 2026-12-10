// ============================================================
// DashboardLayout.jsx
// Pertenece a: Clase 04 - Dashboard y rutas protegidas
// ------------------------------------------------------------
// "Esqueleto" visual que comparten TODAS las paginas del panel
// (inicio, usuarios, categorias, subcategorias, productos):
// Sidebar a la izquierda + Topbar arriba + el contenido de la
// pagina actual en el medio (a traves de <Outlet />).
// ============================================================

// Outlet marca el punto donde se pinta la ruta hija activa
import { Outlet } from 'react-router-dom';
// Menu lateral de navegacion
import Sidebar from '../components/common/Sidebar';
// Barra superior con usuario y boton de salir
import Topbar from '../components/common/Topbar';

// No recibe props: se usa como "element" de la ruta /dashboard en App.jsx
function DashboardLayout() {
  return (
    <div className="d-flex">
      <Sidebar />

      {/* flex-grow-1 hace que esta columna ocupe todo el espacio
          restante despues del ancho fijo del Sidebar */}
      <div className="flex-grow-1 d-flex flex-column" style={{ minHeight: '100vh', backgroundColor: '#f4f6f9' }}>
        <Topbar />

        <main className="p-4">
          {/* Outlet renderiza la ruta hija activa: DashboardHome,
              UsuariosPage, CategoriasPage, etc. segun la URL */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// Exportamos el layout para usarlo en la ruta /dashboard de App.jsx
export default DashboardLayout;
