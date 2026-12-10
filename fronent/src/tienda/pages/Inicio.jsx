// ============================================================
// HomePage.jsx
// Pagina publica de inicio de Kavod The Bag (ruta "/").
// Migrada desde Index.html (Bootstrap) a React: misma estructura
// (navbar, hero, beneficios, favoritos, estilos, esencia,
// contacto y footer), pero con <Link> en vez de <a href> para
// navegar sin recargar la pagina.
// ============================================================
import { Link } from 'react-router-dom';
import { productosDestacados, estilos } from '../data/productosDestacados';
import '../styles/kavod.css';

const beneficios = [
  { icono: 'bi-gem', titulo: 'Diseño atemporal', texto: 'Estilo más allá de las tendencias' },
  { icono: 'bi-handbag', titulo: 'Detalles especiales', texto: 'Acabados que marcan la diferencia' },
  { icono: 'bi-box-seam', titulo: 'Compra con confianza', texto: 'Te acompañamos en tu elección' },
];

function Wordmark({ className = '' }) {
  return (
    <Link to="/" aria-label="Kavod The Bag, inicio" className={`kavod-wordmark ${className}`}>
      KAVOD
      <span>THE BAG</span>
    </Link>
  );
}

function HomePage() {
  return (
    <div className="kavod-home">
      {/* ---------- NAVBAR ---------- */}
      <nav aria-label="Navegación principal" className="navbar navbar-expand-lg kavod-navbar sticky-top">
        <div className="container nav-inner">
          <Wordmark className="navbar-brand" />

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavigation"
            aria-controls="mainNavigation"
            aria-expanded="false"
            aria-label="Abrir menú"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavigation">
            <ul className="navbar-nav mx-auto align-items-lg-center">
              <li className="nav-item"><Link className="nav-link active" aria-current="page" to="/">Inicio</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/catalogo">Catálogo</Link></li>
              <li className="nav-item"><a className="nav-link" href="#nosotros">Nosotros</a></li>
              <li className="nav-item"><a className="nav-link" href="#contacto">Contacto</a></li>
            </ul>

            <div className="nav-actions">
              <Link className="nav-account" to="/login">
                <i className="bi bi-person" aria-hidden="true"></i>
                <span>Mi cuenta</span>
              </Link>
              <Link className="nav-bag" to="/catalogo" aria-label="Explorar bolsos">
                <i className="bi bi-bag" aria-hidden="true"></i>
              </Link>
              <Link className="nav-cta" to="/catalogo">
                Comprar ahora <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* ---------- HERO ---------- */}
        <section className="home-hero" aria-labelledby="heroTitle">
          <div className="hero-image" role="img" aria-label="Bolso negro elegante de la colección Kavod"></div>
          <div className="hero-vignette"></div>

          <div className="container hero-content">
            <span className="eyebrow"><span></span>ESTILO QUE PERDURA</span>
            <h1 id="heroTitle">
              Elegancia que<br />
              <em>habla por ti.</em>
            </h1>
            <p>Diseños atemporales, detalles cuidadosamente elegidos y bolsos que acompañan cada versión de ti.</p>

            <div className="hero-actions">
              <Link className="btn-gold" to="/catalogo">
                Descubrir colección <i className="bi bi-arrow-right"></i>
              </Link>
              <a className="hero-link" href="#destacados">
                Conoce Kavod <i className="bi bi-arrow-down"></i>
              </a>
            </div>

            <div className="hero-note">
              <span className="hero-note-line"></span>
              <span>PIEZAS PARA TODOS TUS MOMENTOS</span>
            </div>
          </div>

          <div className="hero-index"><span>01</span> / 03</div>
        </section>

        {/* ---------- BENEFICIOS ---------- */}
        <section className="benefit-strip" aria-label="Beneficios de Kavod">
          <div className="container benefit-grid">
            {beneficios.map((b) => (
              <div className="benefit-item" key={b.titulo}>
                <i className={`bi ${b.icono}`} aria-hidden="true"></i>
                <div>
                  <strong>{b.titulo}</strong>
                  <span>{b.texto}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- FAVORITOS ---------- */}
        <section className="section-space featured-section" id="destacados">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow dark-eyebrow"><span></span>SELECCIÓN KAVOD</span>
                <h2>Favoritos de la colección</h2>
                <p>Diseños versátiles para elevar tus looks de todos los días.</p>
              </div>
              <Link className="text-link" to="/catalogo">
                Ver todo el catálogo <i className="bi bi-arrow-up-right"></i>
              </Link>
            </div>

            <div className="featured-grid">
              {productosDestacados.map((p) => (
                <article key={p.id} className={`featured-card ${p.grande ? 'featured-card-large' : ''}`}>
                  <Link className="featured-photo" to="/catalogo">
                    <img src={p.imagen} alt={p.alt} loading="lazy" />
                    {p.etiqueta && <span className="product-label">{p.etiqueta}</span>}
                    <span className="photo-arrow"><i className="bi bi-arrow-up-right"></i></span>
                  </Link>
                  <div className="featured-meta">
                    <div>
                      <h3>{p.nombre}</h3>
                      <p>{p.descripcion}</p>
                    </div>
                    <span className="product-price">{p.precio}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="center-action">
              <Link className="btn-outline-gold" to="/catalogo">
                Explorar todos los bolsos <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- ENCUENTRA TU ESTILO ---------- */}
        <section className="style-finder" aria-labelledby="styleFinderTitle">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow dark-eyebrow"><span></span>ENCUENTRA TU ESTILO</span>
                <h2 id="styleFinderTitle">Un bolso para cada momento</h2>
                <p>Elige la silueta que va contigo y descubre tu próximo favorito.</p>
              </div>
              <Link className="text-link" to="/catalogo">
                Explorar colección <i className="bi bi-arrow-up-right"></i>
              </Link>
            </div>

            <div className="style-finder-grid">
              {estilos.map((e) => (
                <Link className="style-tile" to="/catalogo" key={e.id}>
                  <img src={e.imagen} alt={e.alt} loading="lazy" />
                  <span>
                    <small>{e.etiqueta}</small>
                    <strong>{e.titulo}</strong>
                    <i className="bi bi-arrow-up-right"></i>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- NUESTRA ESENCIA ---------- */}
        <section className="editorial-section" id="nosotros">
          <div className="editorial-image">
            <img src="/imagenes/IMGLogin.jpg" alt="Ambiente elegante de la marca Kavod" loading="lazy" />
          </div>
          <div className="editorial-copy">
            <span className="eyebrow"><span></span>NUESTRA ESENCIA</span>
            <h2>
              Menos prisa.<br />
              <em>Más estilo propio.</em>
            </h2>
            <p>
              En Kavod creemos que los accesorios cuentan historias. Por eso reunimos diseños que combinan
              funcionalidad, elegancia y pequeños detalles que se sienten especiales.
            </p>
            <Link className="btn-gold" to="/catalogo">
              Encuentra tu favorito <i className="bi bi-arrow-right"></i>
            </Link>
            <div className="editorial-signature">KAVOD <span>THE BAG</span></div>
          </div>
        </section>

        {/* ---------- CONTACTO ---------- */}
        <section className="newsletter-section" id="contacto">
          <div className="container newsletter-inner">
            <div>
              <span className="eyebrow dark-eyebrow"><span></span>HABLEMOS DE ESTILO</span>
              <h2>Un detalle especial<br />en tu bandeja de entrada.</h2>
              <p>Escríbenos para resolver tus dudas y descubrir novedades de la colección.</p>
            </div>
            <div className="newsletter-contact">
              <a href="mailto:kavodthebag@gmail.com">
                <i className="bi bi-envelope"></i> kavodthebag@gmail.com
              </a>
              <Link className="btn-gold" to="/catalogo">
                Visitar catálogo <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="site-footer">
        <div className="container footer-main">
          <Wordmark className="footer-wordmark" />
          <p>Elegancia para acompañarte, todos los días.</p>
          <div className="footer-socials" aria-label="Redes sociales">
            <a href="#contacto" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
            <a href="#contacto" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
            <a href="#contacto" aria-label="TikTok"><i className="bi bi-tiktok"></i></a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Kavod The Bag. Todos los derechos reservados.</span>
          <div>
            <a href="#contacto">Ayuda</a>
            <a href="#contacto">Privacidad</a>
            <a href="#contacto">Términos de uso</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
