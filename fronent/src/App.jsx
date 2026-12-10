import { Routes, Route } from 'react-router-dom';
// Tienda (migrada tal cual desde el proyecto HTML + Bootstrap)
import Inicio from './tienda/pages/Inicio';
import Catalogo from './tienda/pages/Catalogo';
import Login from './tienda/pages/Login';
import Registro from './tienda/pages/Registro';
// Paginas que ya existian en este proyecto
import LoginPage from './pages/LoginPage';
import DashboardHome from './pages/DashboardHome';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/catalogo" element={<Catalogo />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />

      {/* Lo que ya tenias: login conectado al backend y dashboard */}
      <Route path="/login-admin" element={<LoginPage />} />
      <Route path="/dashboard" element={<DashboardHome />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
