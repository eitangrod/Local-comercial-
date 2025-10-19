function calcularPromocion() {
    const fundaSelect = document.getElementById('funda-select');
    const accesorioSelect = document.getElementById('accesorio-select');
    
    let subtotal = 0;
    let totalProductos = 0;
    let tieneFunda = false;
    let tieneAccesorio = false;
    
    const fundasSeleccionadas = Array.from(fundaSelect.selectedOptions);
    fundasSeleccionadas.forEach(option => {
        const precio = parseFloat(option.value);
        if (precio > 0) {
            subtotal += precio;
            totalProductos++;
            tieneFunda = true;
        }
    });

    const accesoriosSeleccionados = Array.from(accesorioSelect.selectedOptions);
    accesoriosSeleccionados.forEach(option => {
        const precio = parseFloat(option.value);
        if (precio > 0) {
            subtotal += precio;
            totalProductos++;
            tieneAccesorio = true;
        }
    });
    
    let descuentoPorcentaje = 0;
    let nombreDescuento = "";

    if (totalProductos >= 3) {
        descuentoPorcentaje = 10;
        nombreDescuento = "10% por volumen";
    }

    if (tieneFunda && tieneAccesorio) {
        if (descuentoPorcentaje === 10) {
            descuentoPorcentaje = 15;
            nombreDescuento = "15% (Volumen + Combo)";
        } else {
            descuentoPorcentaje = 5;
            nombreDescuento = "5% por combo (Funda + Accesorio)";
        }
    }
    
    const factorDescuento = descuentoPorcentaje / 100;
    const montoDescuento = subtotal * factorDescuento;
    const totalPagar = subtotal - montoDescuento;
    
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    
    document.getElementById('descuento').textContent = 
        descuentoPorcentaje > 0 ? `${descuentoPorcentaje}% (${nombreDescuento})` : `0% (No aplica)`;
        
    document.getElementById('ahorro-total').textContent = `$${montoDescuento.toFixed(2)}`;
    
    document.getElementById('total-pagar').textContent = `$${totalPagar.toFixed(2)}`;
}

document.addEventListener('DOMContentLoaded', calcularPromocion);