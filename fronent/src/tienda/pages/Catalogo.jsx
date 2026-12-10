// ============================================================
// CatalogoPage.jsx  (ruta "/catalogo")
// Migrado de catalogo.html + catalogo.js: filtros, busqueda,
// orden, favoritos, carrito (guardado en localStorage) y un
// checkout de demostracion. Todo el comportamiento que antes
// manipulaba el DOM ahora vive en estado de React.
// ============================================================
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { productos, categorias, colores } from '../data/productos';
import '../styles/catalogo.css';

const PRECIO_MAX = 1000000;
const dinero = (n) => '$ ' + Number(n).toLocaleString('es-CO');

function leerCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem('kavodCart') || '[]');
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
}

function CatalogoPage() {
  // ---- filtros ----
  const [busqueda, setBusqueda] = useState('');
  const [catsSel, setCatsSel] = useState([]);
  const [coloresSel, setColoresSel] = useState([]);
  const [precioMax, setPrecioMax] = useState(PRECIO_MAX);
  const [orden, setOrden] = useState('recent');
  const [limite, setLimite] = useState(12);
  const [vistaLista, setVistaLista] = useState(false);

  // ---- favoritos / carrito / modales ----
  const [favoritos, setFavoritos] = useState([]);
  const [carrito, setCarrito] = useState(leerCarrito);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [pagoAbierto, setPagoAbierto] = useState(false);
  const [pedido, setPedido] = useState(null); // { codigo, nombre, total } al confirmar
  const [agregadoId, setAgregadoId] = useState(null);

  // Guarda el carrito cada vez que cambia
  useEffect(() => {
    try { localStorage.setItem('kavodCart', JSON.stringify(carrito)); } catch { /* sin almacenamiento */ }
  }, [carrito]);

  // Bloquea el scroll de la pagina con el carrito abierto
  useEffect(() => {
    document.body.style.overflow = carritoAbierto ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [carritoAbierto]);

  // Escape cierra carrito y pago
  useEffect(() => {
    const alTeclear = (e) => {
      if (e.key === 'Escape') { setCarritoAbierto(false); setPagoAbierto(false); }
    };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, []);

  // ---- conteos para los filtros (calculados desde los datos) ----
  const conteoCat = useMemo(
    () => Object.fromEntries(categorias.map((c) => [c.valor, productos.filter((p) => p.categorias.includes(c.valor)).length])),
    []
  );
  const conteoColor = useMemo(
    () => Object.fromEntries(colores.map((c) => [c.valor, productos.filter((p) => p.color === c.valor).length])),
    []
  );

  // ---- lista filtrada + ordenada ----
  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLocaleLowerCase('es');
    const lista = productos.filter((p) =>
      (!q || p.buscar.includes(q)) &&
      (!catsSel.length || catsSel.some((c) => p.categorias.includes(c))) &&
      (!coloresSel.length || coloresSel.includes(p.color)) &&
      p.precio <= precioMax
    );
    if (orden === 'price-low') lista.sort((a, b) => a.precio - b.precio);
    if (orden === 'price-high') lista.sort((a, b) => b.precio - a.precio);
    if (orden === 'name') lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    return lista;
  }, [busqueda, catsSel, coloresSel, precioMax, orden]);

  const visibles = filtrados.slice(0, limite);

  const alternar = (lista, setLista, valor) =>
    setLista(lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor]);

  function limpiarFiltros() {
    setBusqueda('');
    setCatsSel([]);
    setColoresSel([]);
    setPrecioMax(PRECIO_MAX);
    setOrden('recent');
  }

  // ---- carrito ----
  const cantidadTotal = carrito.reduce((s, i) => s + i.qty, 0);
  const total = carrito.reduce((s, i) => s + i.precio * i.qty, 0);

  function agregar(p) {
    setCarrito((c) => {
      const existe = c.find((i) => i.id === p.id);
      if (existe) return c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { id: p.id, nombre: p.nombre, precio: p.precio, imagen: p.imagen, color: p.color, qty: 1 }];
    });
    setAgregadoId(p.id);
    setTimeout(() => setAgregadoId((actual) => (actual === p.id ? null : actual)), 1000);
  }

  function cambiarCantidad(id, delta) {
    setCarrito((c) =>
      c.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  }

  const quitar = (id) => setCarrito((c) => c.filter((i) => i.id !== id));

  function abrirPago() {
    if (!carrito.length) return;
    setPedido(null);
    setPagoAbierto(true);
  }

  function confirmarPedido(e) {
    e.preventDefault();
    if (!carrito.length) return;
    const datos = new FormData(e.currentTarget);
    const codigo = 'KAV-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    setPedido({ codigo, nombre: datos.get('name'), total });
    setCarrito([]);
  }

  function terminarPedido() {
    setPagoAbierto(false);
    setCarritoAbierto(false);
  }

  return (
    <div className={`kavod-catalogo ${carritoAbierto ? 'drawer-open' : ''}`}>
      {/* ---------- NAVBAR ---------- */}
      <nav className="navbar navbar-expand-lg navbar-dark kavod-nav sticky-top">
        <div className="container nav-container">
          <Link className="navbar-brand kavod-logo" to="/">KAVOD<span>THE BAG</span></Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#catalogMenu"
            aria-controls="catalogMenu"
            aria-expanded="false"
            aria-label="Abrir menú"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="catalogMenu">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
              <li className="nav-item"><Link className="nav-link active" to="/catalogo">Catálogo</Link></li>
              <li className="nav-item"><a className="nav-link" href="/#nosotros">Nosotros</a></li>
              <li className="nav-item"><a className="nav-link" href="/#contacto">Contacto</a></li>
            </ul>

            <label className="nav-search">
              <i className="bi bi-search"></i>
              <input
                id="productSearch"
                type="search"
                placeholder="Buscar bolsos..."
                autoComplete="off"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </label>

            <div className="nav-icons">
              <Link to="/login" aria-label="Mi cuenta"><i className="bi bi-person"></i></Link>
              <a href="#favoritos" aria-label="Favoritos" onClick={(e) => e.preventDefault()}>
                <i className="bi bi-heart"></i><sup id="favoriteCount">{favoritos.length}</sup>
              </a>
              <a href="#carrito" id="cartOpen" aria-label="Abrir carrito" onClick={(e) => { e.preventDefault(); setCarritoAbierto(true); }}>
                <i className="bi bi-bag"></i><sup id="cartCount">{cantidadTotal}</sup>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* ---------- HERO ---------- */}
      <header className="catalog-hero">
        <div className="container hero-content">
          <span className="eyebrow">NUESTRO CATÁLOGO</span>
          <h1>Bolsos que inspiran</h1>
          <p>
            Descubre nuestra colección de bolsos, diseñados para cada estilo<br className="desktop-break" />
            y cada momento. Calidad, elegancia y funcionalidad en un solo lugar.
          </p>
        </div>
      </header>

      {/* ---------- FILTROS + RESULTADOS ---------- */}
      <main className="catalog-shell" id="productos">
        <aside className="filters">
          <div className="filter-heading">
            <strong><i className="bi bi-funnel"></i> Filtros</strong>
            <button id="clearFilters" type="button" onClick={limpiarFiltros}>Limpiar filtros</button>
          </div>

          <section className="filter-section">
            <h2>Categoría</h2>
            <label>
              <input type="checkbox" className="category-filter" value="todos"
                checked={catsSel.length === 0} onChange={() => setCatsSel([])} />
              Todos <small>({productos.length})</small>
            </label>
            {categorias.map((c) => (
              <label key={c.valor}>
                <input type="checkbox" className="category-filter" value={c.valor}
                  checked={catsSel.includes(c.valor)} onChange={() => alternar(catsSel, setCatsSel, c.valor)} />
                {c.etiqueta} <small>({conteoCat[c.valor]})</small>
              </label>
            ))}
          </section>

          <section className="filter-section">
            <h2>Color</h2>
            {colores.map((c) => (
              <label key={c.valor}>
                <input type="checkbox" className="color-filter" value={c.valor}
                  checked={coloresSel.includes(c.valor)} onChange={() => alternar(coloresSel, setColoresSel, c.valor)} />
                <i className={`color-dot ${c.clase}`}></i> {c.etiqueta} <small>({conteoColor[c.valor]})</small>
              </label>
            ))}
          </section>

          <section className="filter-section">
            <h2>Precio</h2>
            <input id="priceRange" type="range" min="0" max={PRECIO_MAX} step="10000"
              value={precioMax} onChange={(e) => setPrecioMax(Number(e.target.value))} />
            <div className="price-label"><span>$ 0</span><span id="priceMax">{dinero(precioMax)}</span></div>
          </section>

          <section className="filter-section">
            <h2>Ordenar por</h2>
            <select id="sortProducts" aria-label="Ordenar productos" value={orden} onChange={(e) => setOrden(e.target.value)}>
              <option value="recent">Más recientes</option>
              <option value="price-low">Menor precio</option>
              <option value="price-high">Mayor precio</option>
              <option value="name">Nombre</option>
            </select>
          </section>
        </aside>

        <section className="catalog-results">
          <div className="results-toolbar">
            <span id="resultsCount" aria-live="polite">
              {filtrados.length} {filtrados.length === 1 ? 'producto' : 'productos'}
            </span>
            <div className="view-controls">
              <button type="button" className={`view-btn ${!vistaLista ? 'active' : ''}`} aria-label="Vista en cuadrícula" onClick={() => setVistaLista(false)}>
                <i className="bi bi-grid-3x3-gap"></i>
              </button>
              <button type="button" className={`view-btn ${vistaLista ? 'active' : ''}`} id="listView" aria-label="Vista compacta" onClick={() => setVistaLista(true)}>
                <i className="bi bi-view-list"></i>
              </button>
              <select id="pageSize" aria-label="Productos por página" value={limite} onChange={(e) => setLimite(Number(e.target.value))}>
                <option value="12">Mostrar 12 por página</option>
                <option value="18">Mostrar 18 por página</option>
                <option value="24">Mostrar 24 por página</option>
              </select>
            </div>
          </div>

          <section className={`product-grid ${vistaLista ? 'list-view' : ''}`} id="productGrid" aria-label="Productos del catálogo">
            {visibles.map((p) => {
              const esFavorito = favoritos.includes(p.id);
              const llenas = Math.floor(p.rating);
              return (
                <article className="product-card" key={p.id}>
                  <div className="product-image">
                    {p.etiqueta && <span className="product-tag">{p.etiqueta}</span>}
                    <button
                      type="button"
                      className="heart-btn"
                      aria-pressed={esFavorito}
                      aria-label={`Añadir ${p.nombre} a favoritos`}
                      onClick={() => alternar(favoritos, setFavoritos, p.id)}
                    >
                      <i className="bi bi-heart"></i>
                    </button>
                    <img src={p.imagen} alt={`${p.nombre}: ${p.descripcion}`} loading="lazy" />
                  </div>
                  <div className="product-info">
                    <h3>{p.nombre}</h3>
                    <p className="product-desc">{p.descripcion}</p>
                    <p className="product-price">{dinero(p.precio)}</p>
                    <div className="rating" aria-label={`Calificación de ${p.rating} de 5`}>
                      {'★'.repeat(llenas)} <span>{'★'.repeat(5 - llenas)}</span> <small>({p.resenas})</small>
                    </div>
                    <button type="button" className="add-cart" onClick={() => agregar(p)}>
                      {agregadoId === p.id
                        ? <><i className="bi bi-check2"></i> Agregado</>
                        : <><i className="bi bi-cart"></i> Agregar al carrito</>}
                    </button>
                  </div>
                </article>
              );
            })}
          </section>

          {filtrados.length === 0 && (
            <div className="empty-state" id="emptyState">
              <i className="bi bi-bag"></i>
              <h3>No encontramos productos</h3>
              <p>Prueba con otra búsqueda o cambia los filtros.</p>
            </div>
          )}
        </section>
      </main>

      {/* ---------- CARRITO ---------- */}
      <div className={`cart-backdrop ${carritoAbierto ? 'visible' : ''}`} id="cartBackdrop" onClick={() => setCarritoAbierto(false)}></div>
      <aside className={`cart-drawer ${carritoAbierto ? 'open' : ''}`} id="cartDrawer" aria-label="Carrito de compras" aria-hidden={!carritoAbierto}>
        <div className="cart-header">
          <div>
            <i className="bi bi-bag gold-icon"></i>
            <strong> Mi carrito </strong>
            <span id="cartItemsLabel">({cantidadTotal})</span>
          </div>
          <button type="button" className="icon-close" id="cartClose" aria-label="Cerrar carrito" onClick={() => setCarritoAbierto(false)}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className="cart-items" id="cartItems">
          {carrito.length === 0 && (
            <div className="cart-empty">
              <i className="bi bi-bag"></i>
              <h3>Tu carrito está vacío</h3>
              <p>Encuentra tu próximo bolso favorito.</p>
            </div>
          )}
          {carrito.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.imagen} alt={item.nombre} />
              <div className="cart-item-details">
                <strong>{item.nombre}</strong>
                <small>Color: {item.color}</small>
                <b>{dinero(item.precio)}</b>
                <div className="quantity-controls">
                  <button type="button" aria-label="Disminuir cantidad" onClick={() => cambiarCantidad(item.id, -1)}>−</button>
                  <span>{item.qty}</span>
                  <button type="button" aria-label="Aumentar cantidad" onClick={() => cambiarCantidad(item.id, 1)}>+</button>
                </div>
              </div>
              <button type="button" className="remove-item" aria-label={`Eliminar ${item.nombre}`} onClick={() => quitar(item.id)}>
                <i className="bi bi-trash3"></i>
              </button>
            </article>
          ))}
        </div>

        <div className="cart-summary">
          <div><span>Subtotal</span><strong id="cartSubtotal">{dinero(total)}</strong></div>
          <div><span>Envío</span><strong id="cartShipping">{total >= 250000 || !total ? 'Gratis' : 'Se calcula al finalizar'}</strong></div>
          <div className="cart-total"><span>Total estimado</span><strong id="cartTotal">{dinero(total)}</strong></div>
          <button type="button" className="checkout-btn" id="checkoutOpen" disabled={!carrito.length} onClick={abrirPago}>
            <i className="bi bi-lock-fill"></i> Finalizar compra
          </button>
          <button type="button" className="continue-btn" id="continueShopping" onClick={() => setCarritoAbierto(false)}>Seguir comprando</button>
          <div className="trust-note">
            <i className="bi bi-shield-check"></i>
            <span><b>Compra segura</b><small>Tus datos se usan solo para gestionar el pedido.</small></span>
          </div>
        </div>
      </aside>

      {/* ---------- CHECKOUT (demostracion) ---------- */}
      <div
        className={`checkout-overlay ${pagoAbierto ? 'visible' : ''}`}
        id="checkoutOverlay"
        aria-hidden={!pagoAbierto}
        onClick={(e) => { if (e.target === e.currentTarget) setPagoAbierto(false); }}
      >
        <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkoutTitle">
          <button type="button" className="icon-close checkout-x" id="checkoutClose" aria-label="Cerrar pago" onClick={() => setPagoAbierto(false)}>
            <i className="bi bi-x-lg"></i>
          </button>
          <span className="eyebrow">KAVOD THE BAG</span>
          <h2 id="checkoutTitle">Finaliza tu compra</h2>
          <p className="checkout-intro">Completa tus datos de envío y elige cómo quieres pagar.</p>

          {!pedido ? (
            <form id="checkoutForm" onSubmit={confirmarPedido}>
              <div className="checkout-fields">
                <label>Nombre completo <input name="name" placeholder="Tu nombre y apellido" autoComplete="name" required /></label>
                <label>Correo electrónico <input name="email" type="email" placeholder="tu@correo.com" autoComplete="email" required /></label>
                <label>Teléfono <input name="phone" type="tel" placeholder="300 000 0000" autoComplete="tel" required /></label>
                <label>Dirección de entrega <input name="address" placeholder="Calle, carrera, número" autoComplete="street-address" required /></label>
                <label>
                  Ciudad
                  <select name="city" required defaultValue="">
                    <option value="">Selecciona tu ciudad</option>
                    <option>Bogotá</option><option>Medellín</option><option>Cali</option>
                    <option>Barranquilla</option><option>Bucaramanga</option><option>Otra ciudad</option>
                  </select>
                </label>
                <label>
                  Método de pago
                  <select name="payment" required defaultValue="">
                    <option value="">Selecciona un método</option>
                    <option value="contraentrega">Pago contra entrega</option>
                    <option value="transferencia">Transferencia bancaria</option>
                    <option value="online">Pago en línea (demostración)</option>
                  </select>
                </label>
              </div>
              <div className="checkout-total-line"><span>Total del pedido</span><strong id="checkoutTotal">{dinero(total)}</strong></div>
              <p className="demo-note"><i className="bi bi-info-circle"></i> Prototipo de tienda: no se realiza ningún cobro real ni se solicitan datos de tarjeta.</p>
              <button type="submit" className="checkout-btn">Confirmar pedido <i className="bi bi-arrow-right"></i></button>
            </form>
          ) : (
            <div className="order-success" id="orderSuccess">
              <i className="bi bi-check-circle"></i>
              <h3>¡Gracias por tu compra!</h3>
              <p id="orderSuccessText">
                Pedido {pedido.codigo} registrado para {pedido.nombre}. Total: {dinero(pedido.total)}.
                Este es un flujo de demostración; no se realizó ningún cobro.
              </p>
              <button type="button" className="checkout-btn" id="finishOrder" onClick={terminarPedido}>Volver al catálogo</button>
            </div>
          )}
        </section>
      </div>

      {/* ---------- PROMESA + FOOTER ---------- */}
      <section className="catalog-promise" aria-label="Beneficios de compra">
        <div><i className="bi bi-truck"></i><span><strong>Envíos nacionales</strong><small>Consulta cobertura y tiempos</small></span></div>
        <div><i className="bi bi-shield-check"></i><span><strong>Compra con confianza</strong><small>Te acompañamos en tu pedido</small></span></div>
        <div><i className="bi bi-gem"></i><span><strong>Detalles que enamoran</strong><small>Diseños para cada ocasión</small></span></div>
      </section>

      <footer className="catalog-footer">
        <div className="footer-inner">
          <Link className="footer-logo" to="/">KAVOD <span>THE BAG</span></Link>
          <div className="footer-links">
            <a href="#terminos" onClick={(e) => e.preventDefault()}>Términos de uso</a>
            <a href="#privacidad" onClick={(e) => e.preventDefault()}>Política de privacidad</a>
            <a href="/#contacto">Ayuda</a>
          </div>
          <small>© {new Date().getFullYear()} Kavod The Bag. Todos los derechos reservados.</small>
          <div className="socials">
            <i className="bi bi-instagram"></i><i className="bi bi-facebook"></i>
            <i className="bi bi-tiktok"></i><i className="bi bi-youtube"></i>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default CatalogoPage;
