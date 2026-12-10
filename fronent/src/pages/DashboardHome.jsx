// ============================================================
// DashboardHome.jsx
// Pertenece a: Clase 04 - Dashboard y rutas protegidas
// ------------------------------------------------------------
// Pagina de bienvenida del dashboard (ruta "/dashboard"). Muestra
// un resumen rapido con tarjetas de Bootstrap usando la cantidad
// de registros activos de cada modulo simulado.
// ============================================================

// Hook para leer el usuario logueado (mostrar su nombre en el saludo)
import { useAuth } from '../context/AuthContext';
// Hook generico de CRUD simulado (aqui solo usamos "lista")
// import useCrudSimulado from '../hooks/useCrudSimulado';
// Datos iniciales de cada modulo (por si localStorage aun esta vacio)
// import mockUsuarios from '../data/mockUsuarios';
// import mockCategorias from '../data/mockCategorias';
// import mockSubcategorias from '../data/mockSubcategorias';
//import mockProductos from '../data/mockProductos';

// Tarjeta reutilizable para mostrar un numero grande con su etiqueta.
// Recibe: icono (clase de bootstrap-icons), titulo, total (numero) y color.
function TarjetaResumen({ icono, titulo, total, color }) {
  return (
    <div className="col-sm-6 col-lg-3">
      <div className={`card border-0 shadow-sm border-start border-4 border-${color}`}>
        <div className="card-body d-flex align-items-center gap-3">
          <i className={`bi ${icono} fs-1 text-${color}`}></i>
          <div>
            <div className="fs-3 fw-bold">{total}</div>
            <div className="text-muted small">{titulo}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// No recibe props: es el "element" de la ruta index de /dashboard en App.jsx
function DashboardHome() {
  // Solo necesitamos el usuario logueado para mostrar su nombre
  const { usuario } = useAuth();

  // Reutilizamos el mismo hook que usan las paginas de gestion para
  // leer la cantidad de registros guardados (o los datos iniciales
  // si todavia no se ha guardado nada en localStorage).
//   const { lista: usuarios } = useCrudSimulado('usuarios', mockUsuarios);
//   const { lista: categorias } = useCrudSimulado('categorias', mockCategorias);
//   const { lista: subcategorias } = useCrudSimulado('subcategorias', mockSubcategorias);
//   const { lista: productos } = useCrudSimulado('productos', mockProductos);

  return (
    <div>
      <h2 className="h4 mb-1">Hola, {usuario?.nombre} </h2>
      <p className="text-muted mb-4">Este es el resumen general del sistema de inventario.</p>

      <div className="row g-3">
        <TarjetaResumen
          icono="bi-cart-check-fill"          titulo="Productos Disponibles"
          //total={usuarios.filter((u) => u.activo).length}
          color="primary"
        />
        <TarjetaResumen
          icono="bi-bag-fill"
          titulo="Catalogo"
          //total={categorias.filter((c) => c.activo).length}
          color="success"
        />
        <TarjetaResumen
          icono="bi-diagram-3"
          titulo="Subcategorias activas"
          //total={subcategorias.filter((s) => s.activo).length}
          color="warning"
        />
        <TarjetaResumen
          icono="bi-box-seam"
          titulo="Productos activos"
          //total={productos.filter((p) => p.activo).length}
          color="danger"
        />
      </div>

      <div className="alert alert-info mt-4 mb-0">
        <i className="bi bi-info-circle me-2"></i>
        Los datos de usuarios, categorias, subcategorias y productos de este panel son
        <strong> simulados con JavaScript</strong> (se guardan en el localStorage del navegador).
        Solo el inicio de sesion esta conectado a la base de datos real <code>inventario_react</code>.
      </div>
    </div>
  );
}

// Exportamos la pagina para usarla en la ruta index de /dashboard
export default DashboardHome;
