const Producto = require('../models/Producto');

// CREAR
exports.crearProducto = async (req, res) => {
    try {
        const producto = new Producto(req.body);
        await producto.save();
        res.status(201).json(producto);
    } catch (error) {
        res.status(500).json({ msg: "Error al crear producto" });
    }
};

// LISTAR
exports.obtenerProductos = async (req, res) => {
    const productos = await Producto.find();
    res.json(productos);
};

// OBTENER UNO
exports.obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);
        if (!producto) return res.status(404).json({ msg: "No encontrado" });
        res.json(producto);
    } catch {
        res.status(400).json({ msg: "ID inválido" });
    }
};

// ACTUALIZAR
exports.actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(producto);
    } catch {
        res.status(500).json({ msg: "Error al actualizar" });
    }
};

// ELIMINAR
exports.eliminarProducto = async (req, res) => {
    try {
        await Producto.findByIdAndDelete(req.params.id);
        res.json({ msg: "Eliminado" });
    } catch {
        res.status(500).json({ msg: "Error al eliminar" });
    }
};