// extraer los elementos, no es necesario extraer botones 1 por 1 pq existe .forEach
const pantalla = document.querySelector('.pantalla');
const botones = document.querySelectorAll('button');

// variables para ir guardando operacion
let operacionPendiente = '';
let numAnterior = '';
let operadorSeleccionado = null;

// eventListeners para TODO
botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const contenido = boton.innerText;

        if (boton.classList.contains('btn_clear')) {
            limpiarPantalla();
            return;
        }

        // = mandar a calcular e imprimir
        if (boton.classList.contains('igual')) {
            calcular();
            return;
        }

        if (['+', '-', 'x', '÷'].includes(contenido)) {
            if (operadorSeleccionado !== null) return; // ignorar si ya hay un operador
            
            operadorSeleccionado = contenido;
            numAnterior = pantalla.innerText;
            pantalla.innerText = pantalla.innerText+ contenido;
            return;
        }

        // si la pantalla esta vacía o hay números, añadirle lo nuevo
        pantalla.innerText = pantalla.innerText + contenido;
    });
});

function limpiarPantalla() { //limpiar todas las vars
    pantalla.innerText = '';
    operadorSeleccionado = null;
    numAnterior = '';
}

function calcular() {
    const pantallaActual = pantalla.innerText;
    
    // separar los dos numeros con el operador "15+5" = ["15", "5"]
    const partes = pantallaActual.split(operadorSeleccionado);
    
    if (partes.length < 2 || partes[1] === '') return;

    const num1 = parseFloat(partes[0]);
    const num2 = parseFloat(partes[1]);
    let resultado = 0;

    switch (operadorSeleccionado) {
        case '+': 
        resultado = num1 + num2; break;
        case '-': 
        resultado = num1 - num2; break;
        case 'x': 
        resultado = num1 * num2; break;
        case '÷': 
            resultado = num2 !== 0 ? num1 / num2 : 'Error'; //no dejar dividir en 0
            break;
    }

    pantalla.innerText = resultado;
    operadorSeleccionado = null; // reset al op para que pueda seleccionar otro nuevo
}