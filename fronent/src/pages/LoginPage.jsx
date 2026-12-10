
// ------------------------------------------------------------
// Pantalla publica de inicio de sesion. Es la UNICA parte de la
// app que habla con la base de datos MySQL real (a traves del
// backend Node/Express). Si las credenciales son correctas,
// redirige al usuario al dashboard.
// ============================================================

// Hook de estado local (para los campos del formulario)
import { useState } from 'react';
// Hook para redirigir por codigo despues de iniciar sesion
import { useNavigate } from 'react-router-dom';
// Hook para llamar a login() del contexto global de sesion
import { useAuth } from '../context/AuthContext';

// No recibe props: es el "element" de la ruta publica /login en App.jsx
function LoginPage() {
  // Traemos solo la funcion login() del contexto (no necesitamos mas aqui)
  const { login } = useAuth();
  // Funcion para cambiar de URL una vez el login sea exitoso
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  const [error, setError] = useState('');

  // Estado para deshabilitar el boton mientras se espera la respuesta
  // del servidor, y evitar que el usuario haga doble clic.
  const [enviando, setEnviando] = useState(false);

  // Se ejecuta cuando el usuario envia el formulario (boton o Enter)
  async function manejarEnvio(evento) {
    evento.preventDefault(); // evita que el navegador recargue la pagina
    setError(''); // limpia cualquier error de un intento anterior
    setEnviando(true); // deshabilita el boton mientras esperamos la respuesta

    try {
      // login() esta definido en AuthContext: llama al backend,
      // guarda el token/usuario y actualiza el estado global.
      await login(email, password);

      // Si no lanzo error, las credenciales fueron correctas
      navigate('/dashboard', { replace: true });
    } catch (err) {
      // Si el backend respondio con un mensaje de error (401, 403, etc),
      // axios lo deja disponible en err.response.data.mensaje
      const mensajeBackend = err?.response?.data?.mensaje;
      setError(mensajeBackend || 'No se pudo conectar con el servidor. Verifica que el backend este corriendo.');
    } finally {
      // finally se ejecuta SIEMPRE (haya exito o error): reactivamos el boton
      setEnviando(false);
    }
  }

  return (
    <div className="login-wrapper">
      <div className="card shadow-lg border-0" style={{ width: '100%', maxWidth: 400 }}>
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <i className="bi bi-boxes text-primary" style={{ fontSize: '2.5rem' }}></i>
            <h1 className="h4 mt-2 mb-0">Inventario React</h1>
            <p className="text-muted small">Ingresa con tu cuenta registrada</p>
          </div>

          {/* Solo se muestra si "error" tiene contenido */}
          {error && <div className="alert alert-danger py-2">{error}</div>}

          <form onSubmit={manejarEnvio}>
            <div className="mb-3">
              <label className="form-label">Correo electronico</label>
              <input
                type="email"
                className="form-control"
                placeholder="admin@inventario.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100" disabled={enviando}>
              {enviando ? 'Ingresando...' : 'Iniciar sesion'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Exportamos la pagina para usarla en la ruta /login de App.jsx
export default LoginPage;
