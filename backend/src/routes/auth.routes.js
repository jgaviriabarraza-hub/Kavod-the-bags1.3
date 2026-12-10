// ============================================================
// auth.routes.js
// Pertenece a: Clase 02 - Base de datos y backend
// ------------------------------------------------------------
// Define las URLs (endpoints) relacionadas con autenticacion y
// las conecta con su funcion controladora correspondiente.
// ============================================================

// Framework del servidor
const express = require('express');
// Router: un "mini servidor" de rutas que despues se monta en server.js
// con app.use('/api/auth', authRoutes)
const router = express.Router();

// Funciones controladoras con la logica real de cada endpoint
const { login, perfil } = require('../controllers/auth.controller');
// Middleware que protege rutas exigiendo un token JWT valido
const verificarToken = require('../middlewares/verificarToken');

// POST /api/auth/login -> inicia sesion (ruta publica)
router.post('/login', login);

// GET /api/auth/perfil -> devuelve los datos del usuario logueado
// (ruta protegida: pasa primero por verificarToken)
router.get('/perfil', verificarToken, perfil);

// Exportamos el router ya configurado para que server.js lo monte
module.exports = router;
