// ============================================================
// axiosClient.js
// Pertenece a: Clase 03 - Login funcional
// ------------------------------------------------------------
// Crea una instancia configurada de Axios para hablar con el
// backend (Node/Express). En vez de escribir la URL completa en
// cada peticion, la dejamos configurada una sola vez aqui.
// ============================================================

// Libreria para hacer peticiones HTTP (GET, POST, etc)
import axios from 'axios';

// URL base del backend. En un proyecto real esto vendria de una
// variable de entorno de Vite (import.meta.env.VITE_API_URL),
// pero para el curso la dejamos fija apuntando al backend local.
const API_URL = 'http://localhost:4000/api';

// axios.create genera una instancia propia (distinta del axios "global")
// con configuracion ya lista para usar en toda la app.
const axiosClient = axios.create({
  baseURL: API_URL, // se antepone automaticamente a cada ruta relativa, ej: '/auth/login'
  headers: {
    'Content-Type': 'application/json', // le avisamos al backend que mandamos JSON
  },
});

// "Interceptor" de peticiones: se ejecuta ANTES de enviar cada
// peticion. Aqui aprovechamos para agregar automaticamente el
// token JWT guardado en localStorage (si existe) al header
// Authorization, para no tener que repetirlo en cada llamada.
axiosClient.interceptors.request.use((config) => {
  // Revisamos si hay un token guardado de una sesion iniciada
  const token = localStorage.getItem('token');
  if (token) {
    // Lo agregamos al header en el formato que espera el backend:
    // Authorization: Bearer <token>
    config.headers.Authorization = `Bearer ${token}`;
  }
  // Siempre hay que devolver "config"; si no, la peticion nunca se envia.
  return config;
});

// Exportamos la instancia ya configurada para usarla en toda la app
export default axiosClient;