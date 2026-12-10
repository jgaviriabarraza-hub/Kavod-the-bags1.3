// ============================================================
// RegistroPage.jsx  (ruta "/registro")
// Migrado de registro.html + script.js. La creacion de cuenta sigue
// siendo una simulacion en el navegador (guarda en localStorage);
// para registrar clientes de verdad hace falta un endpoint en el
// backend (por ejemplo POST /api/auth/registro).
// ============================================================
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/registro.css';

function CampoPassword({ id, etiqueta, placeholder, valor, onChange, feedback, estado }) {
  const [ver, setVer] = useState(false);
  return (
    <div className="col-12">
      <label htmlFor={id} className="form-label">{etiqueta}</label>
      <div className="password-box">
        <input
          type={ver ? 'text' : 'password'} id={id} className={`form-control ${estado}`}
          placeholder={placeholder} minLength={8} required value={valor} onChange={onChange}
        />
        <button
          type="button" className="password-toggle"
          aria-label={ver ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          onClick={() => setVer((v) => !v)}
        >
          <i className={`bi ${ver ? 'bi-eye-slash' : 'bi-eye'}`}></i>
        </button>
      </div>
      <div className="invalid-feedback d-block">{feedback}</div>
    </div>
  );
}

function RegistroPage() {
  const formRef = useRef(null);
  const [datos, setDatos] = useState({ nombre: '', apellido: '', correo: '', contrasena: '', confirmar: '', novedades: false });
  const [validado, setValidado] = useState(false);
  const [tocado, setTocado] = useState({ contrasena: false, confirmar: false });
  const [exito, setExito] = useState(false);

  const cambiar = (campo) => (e) =>
    setDatos((d) => ({ ...d, [campo]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const passOk = datos.contrasena.length >= 8;
  const confirmOk = datos.confirmar !== '' && datos.confirmar === datos.contrasena;
  const estadoPass = tocado.contrasena ? (passOk ? 'is-valid' : 'is-invalid') : '';
  const estadoConfirm = tocado.confirmar ? (confirmOk ? 'is-valid' : 'is-invalid') : '';

  function manejarEnvio(e) {
    e.preventDefault();
    setValidado(true);
    setTocado({ contrasena: true, confirmar: true });

    if (!formRef.current.checkValidity() || !passOk || !confirmOk) return;

    // Simulacion de registro local
    try {
      localStorage.setItem('kavodUser', JSON.stringify({
        nombre: datos.nombre, apellido: datos.apellido, correo: datos.correo, novedades: datos.novedades,
      }));
    } catch { /* sin almacenamiento */ }
    setExito(true);
  }

  return (
    <div className="kavod-registro">
      <main className="register-page">
        {/* ---------- Panel de marca ---------- */}
        <section className="brand-panel">
          <div className="brand-overlay"></div>
          <div className="brand-content">
            <div className="brand-name">Kavod the</div>
            <div className="brand-message">
              <h1>El arte de llevar lo que<br />perdura.</h1>
              <p>Piezas de piel artesanal, concebidas para acompañarte décadas enteras.</p>
              <div className="benefits">
                <span>PIEL ITALIANA</span>
                <span>ENVÍO GRATUITO</span>
                <span>DEVOLUCIÓN 30 DÍAS</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Formulario ---------- */}
        <section className="form-panel">
          <div className="form-wrapper">
            <header className="mb-4">
              <h2>Crear cuenta</h2>
              <p>Únete y accede a colecciones exclusivas y beneficios de cliente.</p>
            </header>

            <form id="registerForm" ref={formRef} noValidate className={validado ? 'was-validated' : ''} onSubmit={manejarEnvio}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="nombre" className="form-label">NOMBRE</label>
                  <input type="text" className="form-control" id="nombre" placeholder="Sofía" required
                    value={datos.nombre} onChange={cambiar('nombre')} />
                  <div className="invalid-feedback">Escribe tu nombre.</div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="apellido" className="form-label">APELLIDO</label>
                  <input type="text" className="form-control" id="apellido" placeholder="Ruiz" required
                    value={datos.apellido} onChange={cambiar('apellido')} />
                  <div className="invalid-feedback">Escribe tu apellido.</div>
                </div>

                <div className="col-12">
                  <label htmlFor="correo" className="form-label">CORREO ELECTRÓNICO</label>
                  <input type="email" className="form-control" id="correo" placeholder="sofia@ejemplo.com" required
                    value={datos.correo} onChange={cambiar('correo')} />
                  <div className="invalid-feedback">Introduce un correo válido.</div>
                </div>

                <CampoPassword
                  id="contrasena" etiqueta="CONTRASEÑA" placeholder="Mínimo 8 caracteres"
                  valor={datos.contrasena}
                  onChange={(e) => { cambiar('contrasena')(e); setTocado((t) => ({ ...t, contrasena: true })); }}
                  estado={estadoPass}
                  feedback={tocado.contrasena && !passOk ? 'La contraseña debe tener mínimo 8 caracteres.' : ''}
                />

                <CampoPassword
                  id="confirmar" etiqueta="CONFIRMAR CONTRASEÑA" placeholder="Repite tu contraseña"
                  valor={datos.confirmar}
                  onChange={(e) => { cambiar('confirmar')(e); setTocado((t) => ({ ...t, confirmar: true })); }}
                  estado={estadoConfirm}
                  feedback={tocado.confirmar && !confirmOk ? 'Las contraseñas deben coincidir.' : ''}
                />
              </div>

              <div className="form-check newsletter">
                <input className="form-check-input" type="checkbox" id="novedades"
                  checked={datos.novedades} onChange={cambiar('novedades')} />
                <label className="form-check-label" htmlFor="novedades">
                  Quiero recibir novedades, lanzamientos exclusivos y ofertas de Kavod.
                </label>
              </div>

              <button type="submit" className="btn-create">
                <span>CREAR MI CUENTA</span>
                <i className="bi bi-arrow-right"></i>
              </button>

              <div className="separator"><span>o</span></div>

              <p className="login-text">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
              <p className="legal">
                Al registrarte aceptas nuestros <a href="#terminos">Términos de uso</a> y <a href="#privacidad">Política de privacidad</a>.
              </p>

              {exito && (
                <div id="successMessage" className="alert success-alert" role="alert">
                  <i className="bi bi-check-circle"></i>
                  <span>¡Cuenta creada correctamente! Bienvenido/a a Kavod 1.3 Aurel.</span>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default RegistroPage;
