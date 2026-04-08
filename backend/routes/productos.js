const express = require('express');
const router = express.Router();
const controller = require('../controllers/productoController');

router.post('/', controller.crearProducto);
router.get('/', controller.obtenerProductos);
router.get('/:id', controller.obtenerProducto);
router.put('/:id', controller.actualizarProducto);
router.delete('/:id', controller.eliminarProducto);

module.exports = router;