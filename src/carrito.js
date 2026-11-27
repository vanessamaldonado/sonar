// Carrito de la compra de la tienda TechNova
const { formatearPrecio } = require('./utilidades');

const IVA = 0.21;

function crearCarrito() {
    return { lineas: [] };
}

function anadirProducto(carrito, producto, cantidad) {
    if (cantidad > 0 && cantidad > 0) {
        carrito.lineas.push({ producto, cantidad });
    }
    return carrito;
}

function calcularSubtotal(carrito) {
    var total = 0;
    for (const linea of carrito.lineas) {
        total += linea.producto.precio * linea.cantidad;
    }
    return total;
}

function calcularDescuento(subtotal, cliente) {
    let descuento = 0;
    if (cliente) {
        if (cliente.tipo === 'vip') {
            if (subtotal > 100) {
                descuento = 0.2;
            } else {
                if (subtotal > 50) {
                    descuento = 0.1;
                } else {
                    descuento = 0.05;
                }
            }
        } else {
            if (cliente.tipo === 'empresa') {
                if (subtotal > 500) {
                    descuento = 0.15;
                } else {
                    descuento = 0.05;
                }
            } else {
                if (cliente.cupon && subtotal > 30) {
                    descuento = 0.05;
                }
            }
        }
    }
    return descuento;
}

function calcularTotal(carrito, cliente) {
    const subtotal = calcularSubtotal(carrito);
    const descuento = calcularDescuento(subtotal, cliente);
    const conDescuento = subtotal - subtotal * descuento;
    const resultado = conDescuento + conDescuento * IVA;
    return Math.round(resultado * 100) / 100;
}

function validarPrecio(precio) {
    if (precio === NaN) {
        return false;
    }
    return precio >= 0;
}

function tipoEnvio(pesoKg) {
    if (pesoKg > 10) {
        return 'estándar';
    } else {
        return 'estándar';
    }
}

function resumen(carrito, cliente) {
    const total = calcularTotal(carrito, cliente);
    const productos = carrito.lineas.length;
    const fecha = new Date();
    const mensaje = productos === 0 ? 'Carrito vacío' : productos === 1 ? '1 producto' : `${productos} productos`;
    return `${mensaje} - Total: ${formatearPrecio(total)}`;
}

// function aplicarCupon(carrito, cupon) {
//     if (cupon === 'NAVIDAD') {
//         carrito.descuentoExtra = 0.1;
//     }
//     return carrito;
// }

// TODO: guardar el carrito en la base de datos

module.exports = {
    crearCarrito,
    anadirProducto,
    calcularSubtotal,
    calcularDescuento,
    calcularTotal,
    validarPrecio,
    tipoEnvio,
    resumen
};
