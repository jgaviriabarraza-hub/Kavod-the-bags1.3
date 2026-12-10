// ============================================================
// AuthContext.jsx
// Pertenece a: Clase 03 - Login funcional
// ------------------------------------------------------------
// Contexto global de autenticacion. Permite que CUALQUIER
// componente de la app (Sidebar, Navbar, paginas protegidas...)
// sepa si hay un usuario logueado, quien es, y pueda cerrar sesion,
// sin tener que pasar esa informacion "a mano" de componente en
// componente (eso se llama "prop drilling" y el Context lo evita).
// ============================================================

import { createContext, useContext, useState } from 'react';
// Funcion que llama al backend para validar email/password
import { iniciarSesion } from '../api/authService';

// 1) Creamos el contexto (una especie de "caja" compartida)
const AuthContext = createContext(null);

// Lee la sesion guardada en localStorage (si existe).
// Se usa como "inicializador perezoso" de useState: React la ejecuta
// UNA sola vez, en el primer render, y usa lo que devuelva como
// valor inicial del estado. Asi no necesitamos un useEffect.
function leerUsuarioGuardado() {
  try {
    const usuarioGuardado = localStorage.getItem('usuario');
    const tokenGuardado = localStorage.getItem('token');

    // Si en localStorage hay usuario y token de una sesion anterior,
    // restauramos esa sesion sin obligar a volver a hacer login.
    if (usuarioGuardado && tokenGuardado) {
      return JSON.parse(usuarioGuardado);
    }
  } catch {
    // Si el JSON esta corrupto, limpiamos para no dejar una sesion rota
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }
  return null;
}

// 2) Componente proveedor: envuelve la app y le da a todos sus
//    hijos acceso al valor de autenticacion actual.
export function AuthProvider({ children }) {
  // usuario: datos publicos del usuario logueado (o null si no hay sesion).
  // Pasamos la FUNCION (sin parentesis) para que solo se ejecute una vez.
  const [usuario, setUsuario] = useState(leerUsuarioGuardado);

  // Funcion de login: la llama LoginPage cuando el usuario envia el formulario.
  async function login(email, password) {
    // Puede lanzar un error (por ejemplo credenciales invalidas);
    // dejamos que LoginPage lo capture con try/catch para mostrar el mensaje.
    const { token, usuario: usuarioRecibido } = await iniciarSesion(email, password);

    // Guardamos la sesion en localStorage para que sobreviva a un F5
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuarioRecibido));

    // Actualizamos el estado en memoria para que la UI reaccione al instante
    setUsuario(usuarioRecibido);
  }

  // Funcion de logout: borra la sesion tanto de localStorage como del estado
  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUsuario(null);
  }

  // Valor que va a estar disponible para cualquier componente que use useAuth()
  const value = {
    usuario,
    // Ya leemos localStorage de forma sincrona en el primer render, asi que
    // nunca hay una "fase de carga". Lo dejamos en false por compatibilidad
    // con componentes que ya leen "cargando" (ej: rutas protegidas).
    cargando: false,
    estaAutenticado: !!usuario, // convierte usuario (objeto o null) en true/false
    login,
    logout,
  };

  // Todo lo que este dentro de <AuthProvider>...</AuthProvider> (osea,
  // "children", toda la app) puede leer "value" con useAuth().
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 3) Hook personalizado para consumir el contexto mas facil:
//    en vez de useContext(AuthContext), los componentes hacen useAuth().
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  // Lee el valor actual del contexto (usuario, cargando, login, logout...)
  const contexto = useContext(AuthContext);
  // Si alguien usa useAuth() fuera de <AuthProvider>, contexto seria null:
  // avisamos con un error claro en vez de fallar mas adelante de forma confusa.
  if (!contexto) {
    throw new Error('useAuth debe usarse dentro de un <AuthProvider>');
  }
  return contexto;
}