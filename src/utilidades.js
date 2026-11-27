// Funciones de ayuda de la tienda

function formatearPrecio(precio) {
    return precio.toFixed(2).replace('.', ',') + ' €';
}

function generarCupon() {
    const codigo = Math.random().toString(36).substring(2, 10).toUpperCase();
    return 'TN-' + codigo;
}

function crearProducto(id, nombre, precio, stock, categoria, marca, descripcion, imagen) {
    return { id, nombre, precio, stock, categoria, marca, descripcion, imagen };
}

module.exports = { formatearPrecio, generarCupon, crearProducto };
