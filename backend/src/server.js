// ============================================================
// server.js
// Pertenece a: Clase 02 - Base de datos y backend
// ------------------------------------------------------------
// Punto de entrada del backend. Aqui se crea la aplicacion de
// Express, se configuran los middlewares globales (cors, json)
// y se "montan" las rutas. Al final, el servidor queda escuchando
// peticiones en el puerto definido en .env (por defecto 4000).
// ============================================================

// Framework para crear el servidor HTTP y definir rutas
const express = require('express');
// Middleware que habilita CORS (peticiones desde otro origen/puerto)
const cors = require('cors');
// Lee el archivo .env y carga sus valores en process.env
require('dotenv').config();

// Importamos el router con los endpoints de autenticacion (login, perfil)
const authRoutes = require('./routes/auth.routes');

// Creamos la aplicacion de Express
const app = express();

// cors() permite que el frontend (que corre en otro puerto, ej. 5173)
// pueda hacer peticiones a este backend sin que el navegador las bloquee.
app.use(cors());

// express.json() le enseña a Express a leer el "body" de las peticiones
// cuando viene en formato JSON (asi podemos leer req.body.email, etc).
app.use(express.json());

// Ruta de salud simple, util para probar que el servidor esta vivo
app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Inventario React funcionando correctamente' });
});

// Todas las rutas que empiecen con /api/auth se resuelven en auth.routes.js
app.use('/api/auth', authRoutes);

// Middleware para rutas que no existen (404)
app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

// Tomamos el puerto desde .env, o 4000 si no esta definido
const PORT = process.env.PORT || 4000;

// Arranca el servidor: a partir de aqui Express queda escuchando
// peticiones HTTP en el puerto indicado hasta que se detenga el proceso.
app.listen(PORT, () => {
  // Este callback se ejecuta una sola vez, cuando el servidor ya esta listo
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
