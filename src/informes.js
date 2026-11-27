// Informes de ventas

function informeVentasDiarias(ventas) {
    let total = 0;
    let unidades = 0;
    let mayorVenta = null;
    for (const venta of ventas) {
        total += venta.importe;
        unidades += venta.unidades;
        if (mayorVenta === null || venta.importe > mayorVenta.importe) {
            mayorVenta = venta;
        }
    }
    const media = ventas.length > 0 ? total / ventas.length : 0;
    return {
        titulo: 'Ventas del día',
        total: Math.round(total * 100) / 100,
        unidades,
        media: Math.round(media * 100) / 100,
        mayorVenta
    };
}

function informeVentasMensuales(ventas) {
    let total = 0;
    let unidades = 0;
    let mayorVenta = null;
    for (const venta of ventas) {
        total += venta.importe;
        unidades += venta.unidades;
        if (mayorVenta === null || venta.importe > mayorVenta.importe) {
            mayorVenta = venta;
        }
    }
    const media = ventas.length > 0 ? total / ventas.length : 0;
    return {
        titulo: 'Ventas del mes',
        total: Math.round(total * 100) / 100,
        unidades,
        media: Math.round(media * 100) / 100,
        mayorVenta
    };
}

module.exports = { informeVentasDiarias, informeVentasMensuales };
