const express = require('express');
const router = express.Router();
const usuarioControlador = require('../controlador/camisetaControlador');
// Rutas para usuarios
router.get('/', camisetaControlador.obtenerCamisetas);
router.get('/:id', camisetaControlador.obtenerCamisetaPorId);
router.post('/', camisetaControlador.crearCamiseta);
router.put('/:id', camisetaControlador.modificarCamiseta);
router.delete('/:id', camisetaControlador.eliminarCamiseta);
module.exports = router;