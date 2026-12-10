// ============================================================
// Login.jsx  (ruta "/login")
// Migrado tal cual de login.html + login.js (version de demostracion:
// valida los campos y muestra el mismo aviso del original).
// ============================================================
import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/login.css';

function LoginPage() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [recordar, setRecordar] = useState(false);
  const [verPassword, setVerPassword] = useState(false);
  const [invalidos, setInvalidos] = useState({ correo: false, password: false });
  const [mensaje, setMensaje] = useState('');

  const correoValido = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  function manejarEnvio(e) {
    e.preventDefault();
    setMensaje('');

    const nuevos = { correo: !correoValido(correo), password: !password.trim() };
    setInvalidos(nuevos);
    if (nuevos.correo || nuevos.password) {
      setMensaje('Revisa los campos señalados para continuar.');
      return;
    }

    setMensaje('La interfaz está lista, pero el inicio de sesión aún necesita conectarse a un servicio de autenticación.');
  }

  function olvidePassword(e) {
    e.preventDefault();
    if (!correoValido(correo)) {
      setInvalidos((i) => ({ ...i, correo: true }));
      setMensaje('Escribe primero tu correo válido para solicitar la recuperación de contraseña.');
      return;
    }
    setMensaje('La recuperación de contraseña debe conectarse al servicio de correo de la tienda.');
  }

  return (
    <div className="kavod-login">
      <main className="login-page">
        {/* ---------- Panel de marca ---------- */}
        <section className="login-brand-panel" aria-label="Presentación de Kavod The Bag">
          <Link className="login-logo" to="/" aria-label="Volver al inicio">KAVOD<span>THE BAG</span></Link>
          <div className="login-overlay" aria-hidden="true"></div>
          <div className="login-brand-content">
            <span className="login-eyebrow"><span></span> UNA FORMA DE EXPRESARTE</span>
            <div className="login-brand-text">
              <h1>Tu estilo.<br /><em>Tu historia.</em></h1>
              <p>Entra a tu espacio Kavod y mantén tus favoritos, pedidos y detalles de compra siempre a mano.</p>
              <div className="benefits">
                <span><i className="bi bi-box-seam"></i> ENVÍOS CON SEGUIMIENTO</span>
                <span><i className="bi bi-shield-check"></i> COMPRA CON CONFIANZA</span>
              </div>
            </div>
            <Link className="login-back-link" to="/"><i className="bi bi-arrow-left"></i> Volver a la tienda</Link>
          </div>
        </section>

        {/* ---------- Formulario ---------- */}
        <section className="login-form-panel" aria-labelledby="loginTitle">
          <div className="login-wrapper">
            <div className="login-mobile-logo"><Link className="login-logo" to="/">KAVOD<span>THE BAG</span></Link></div>

            <header className="login-header">
              <span className="login-form-eyebrow">BIENVENIDA DE NUEVO</span>
              <h2 id="loginTitle">Iniciar sesión</h2>
              <p>Ingresa tus datos para continuar con tu experiencia Kavod.</p>
            </header>

            <form id="loginForm" noValidate onSubmit={manejarEnvio}>
              <div className="login-field">
                <label htmlFor="loginCorreo" className="form-label">CORREO ELECTRÓNICO</label>
                <div className="login-input-wrap">
                  <i className="bi bi-envelope" aria-hidden="true"></i>
                  <input
                    type="email" id="loginCorreo" name="correo"
                    className={`form-control ${invalidos.correo ? 'is-invalid' : ''}`}
                    placeholder="tu@correo.com" autoComplete="email" required
                    value={correo}
                    onChange={(e) => { setCorreo(e.target.value); setInvalidos((i) => ({ ...i, correo: false })); setMensaje(''); }}
                  />
                </div>
                <div className="invalid-feedback">Escribe un correo electrónico válido.</div>
              </div>

              <div className="login-field">
                <div className="password-title">
                  <label htmlFor="loginPassword" className="form-label">CONTRASEÑA</label>
                  <a href="#" id="forgotPassword" onClick={olvidePassword}>¿Olvidaste tu contraseña?</a>
                </div>
                <div className="login-input-wrap password-box">
                  <i className="bi bi-lock" aria-hidden="true"></i>
                  <input
                    type={verPassword ? 'text' : 'password'} id="loginPassword" name="contrasena"
                    className={`form-control ${invalidos.password ? 'is-invalid' : ''}`}
                    placeholder="Tu contraseña" autoComplete="current-password" required
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setInvalidos((i) => ({ ...i, password: false })); setMensaje(''); }}
                  />
                  <button
                    type="button" className="password-toggle" id="showLoginPassword"
                    aria-label={verPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    onClick={() => setVerPassword((v) => !v)}
                  >
                    <i className={`bi ${verPassword ? 'bi-eye-slash' : 'bi-eye'}`} aria-hidden="true"></i>
                  </button>
                </div>
                <div className="invalid-feedback">Ingresa tu contraseña.</div>
              </div>

              <div className="form-check login-check">
                <input className="form-check-input" type="checkbox" id="recordar" name="recordar"
                  checked={recordar} onChange={(e) => setRecordar(e.target.checked)} />
                <label className="form-check-label" htmlFor="recordar">Mantener sesión iniciada</label>
              </div>

              <button type="submit" className="login-button">
                <span>ENTRAR A MI CUENTA</span>
                <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </button>

              <div id="loginError" className={`login-message ${mensaje ? '' : 'd-none'}`} role="status" aria-live="polite">
                <i className="bi bi-info-circle" aria-hidden="true"></i><span>{mensaje}</span>
              </div>

              <p className="login-text">¿Todavía no tienes cuenta? <Link to="/registro">Regístrate gratis</Link></p>
              <p className="legal">
                Al continuar aceptas nuestros <a href="#terminos">Términos de uso</a> y <a href="#privacidad">Política de privacidad</a>.
              </p>
            </form>

            <div className="login-footer-note"><span></span> KAVOD THE BAG · DETALLES QUE PERDURAN <span></span></div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default LoginPage;
