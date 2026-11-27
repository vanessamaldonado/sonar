const carrito = require('../src/carrito');
const { formatearPrecio } = require('../src/utilidades');

const teclado = { nombre: 'Teclado', precio: 20 };
const raton = { nombre: 'Ratón', precio: 10 };

describe('carrito', () => {
    test('un carrito nuevo está vacío', () => {
        expect(carrito.crearCarrito().lineas).toHaveLength(0);
    });

    test('añade productos con cantidad positiva', () => {
        const c = carrito.crearCarrito();
        carrito.anadirProducto(c, teclado, 2);
        expect(c.lineas).toHaveLength(1);
    });

    test('no añade productos con cantidad 0', () => {
        const c = carrito.crearCarrito();
        carrito.anadirProducto(c, teclado, 0);
        expect(c.lineas).toHaveLength(0);
    });

    test('calcula el subtotal', () => {
        const c = carrito.crearCarrito();
        carrito.anadirProducto(c, teclado, 2);
        carrito.anadirProducto(c, raton, 1);
        expect(carrito.calcularSubtotal(c)).toBe(50);
    });

    test('calcula el total con IVA sin descuento', () => {
        const c = carrito.crearCarrito();
        carrito.anadirProducto(c, teclado, 5);
        expect(carrito.calcularTotal(c)).toBe(121);
    });
});

describe('formatearPrecio', () => {
    test('usa coma decimal y símbolo de euro', () => {
        expect(formatearPrecio(12.5)).toBe('12,50 €');
    });
});
