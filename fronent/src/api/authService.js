// ============================================================
// authService.js
// Pertenece a: Clase 03 - Login funcional
// ------------------------------------------------------------
// Concentra las llamadas a la API relacionadas con autenticacion.
// Los componentes (por ejemplo LoginPage) no llaman a axios
// directamente: llaman a estas funciones, que son mas faciles
// de leer y de reutilizar.
// ============================================================

// Instancia de Axios ya configurada con la URL del backend y el token
import axiosClient from './axiosClient';

// Envia email y password al backend. Si son correctos, el backend
// responde con { token, usuario }. Si no, axios lanza un error
// que el componente que llama debe capturar con try/catch.
export async function iniciarSesion(email, password) {
  const respuesta = await axiosClient.post('/auth/login', { email, password });
  return respuesta.data; // { token, usuario }
}

// Pide al backend los datos del usuario dueño del token actual.
// Sirve, por ejemplo, para validar la sesion cuando se recarga la pagina.
export async function obtenerPerfil() {
  const respuesta = await axiosClient.get('/auth/perfil');
  return respuesta.data; // { usuario }
}
