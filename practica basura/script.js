/**
 * Calculadora Web Inteligente
 * Integra cálculos de áreas, volúmenes y conversión de divisas
 * Incluye validación, manejo de errores y almacenamiento en localStorage
 */

// ==================== INICIALIZACIÓN ====================

// Agregar event listeners a los botones del selector
document.addEventListener('DOMContentLoaded', function() {
    const botonesSelector = document.querySelectorAll('.btn-selector');
    
    botonesSelector.forEach(boton => {
        boton.addEventListener('click', function() {
            const tipo = this.dataset.type;
            cambiarFormulario(tipo);
        });
    });

    // Cargar último cálculo del localStorage
    cargarHistorial();
});

// ==================== FUNCIONES DE NAVEGACIÓN ====================

/**
 * Cambia el formulario visible según el tipo de cálculo seleccionado
 * @param {string} tipo - Tipo de cálculo: 'triangulo', 'esfera', o 'divisas'
 */
function cambiarFormulario(tipo) {
    // Remover sección activa anterior
    const seccionesActivas = document.querySelectorAll('.formulario-seccion.activa');
    seccionesActivas.forEach(seccion => seccion.classList.remove('activa'));

    // Remover botón selector activo anterior
    const botonesActivos = document.querySelectorAll('.btn-selector.activo');
    botonesActivos.forEach(boton => boton.classList.remove('activo'));

    // Activar nueva sección y botón
    document.getElementById(tipo).classList.add('activa');
    document.querySelector(`[data-type="${tipo}"]`).classList.add('activo');

    // Limpiar campos y resultados
    limpiarCampos();
}

// ==================== VALIDACIÓN ====================

/**
 * Valida que un valor sea un número válido y no negativo
 * @param {number} valor - Valor a validar
 * @param {string} nombre - Nombre del campo (para mensajes de error)
 * @param {string} idError - ID del elemento para mostrar error
 * @returns {boolean} true si es válido, false si no
 */
function validarValor(valor, nombre, idError) {
    const elementoError = document.getElementById(idError);
    
    // Limpiar error previo
    if (elementoError) {
        elementoError.textContent = '';
    }

    // Verificar si está vacío
    if (valor === '' || valor === null) {
        if (elementoError) {
            elementoError.textContent = `❌ Por favor ingrese ${nombre}`;
        }
        return false;
    }

    // Convertir a número
    const numero = Number(valor);

    // Verificar si es un número válido
    if (isNaN(numero)) {
        if (elementoError) {
            elementoError.textContent = `❌ ${nombre} debe ser un número válido`;
        }
        return false;
    }

    // Verificar si es negativo
    if (numero < 0) {
        if (elementoError) {
            elementoError.textContent = `❌ ${nombre} no puede ser negativo`;
        }
        return false;
    }

    // Verificar si es cero (en casos donde debe ser positivo)
    if (numero === 0) {
        if (elementoError) {
            elementoError.textContent = `❌ ${nombre} debe ser mayor a 0`;
        }
        return false;
    }

    return true;
}

// ==================== CÁLCULOS ====================

/**
 * Calcula el área de un triángulo
 * Fórmula: Área = (Base × Altura) / 2
 */
function calcularTriangulo() {
    const base = document.getElementById('base').value;
    const altura = document.getElementById('altura').value;

    // Validar entrada
    if (!validarValor(base, 'la base', 'error-base') || 
        !validarValor(altura, 'la altura', 'error-altura')) {
        return;
    }

    // Convertir a números
    const baseNum = Number(base);
    const alturaNum = Number(altura);

    // Calcular
    const area = (baseNum * alturaNum) / 2;

    // Mostrar resultado
    mostrarResultado(
        `Área del Triángulo: ${area.toFixed(2)} cm²`,
        `Base: ${baseNum} cm | Altura: ${alturaNum} cm`
    );

    // Guardar en historial
    guardarEnHistorial(
        'Triángulo',
        `Base: ${baseNum} cm, Altura: ${alturaNum} cm`,
        `${area.toFixed(2)} cm²`
    );
}

/**
 * Calcula el volumen de una esfera
 * Fórmula: Volumen = (4/3) × π × r³
 */
function calcularEsfera() {
    const radio = document.getElementById('radio').value;

    // Validar entrada
    if (!validarValor(radio, 'el radio', 'error-radio')) {
        return;
    }

    // Convertir a número
    const radioNum = Number(radio);

    // Calcular (usando π = 3.14159265359)
    const volumen = (4 / 3) * Math.PI * (radioNum ** 3);

    // Mostrar resultado
    mostrarResultado(
        `Volumen de la Esfera: ${volumen.toFixed(2)} cm³`,
        `Radio: ${radioNum} cm`
    );

    // Guardar en historial
    guardarEnHistorial(
        'Esfera',
        `Radio: ${radioNum} cm`,
        `${volumen.toFixed(2)} cm³`
    );
}

/**
 * Convierte pesos mexicanos a dólares estadounidenses
 * Fórmula: Dólares = Pesos / Tipo de Cambio
 */
function calcularDivisas() {
    const pesos = document.getElementById('pesos').value;
    const tipoCambio = document.getElementById('tipoCambio').value;

    // Validar entrada
    if (!validarValor(pesos, 'la cantidad en pesos', 'error-pesos') ||
        !validarValor(tipoCambio, 'el tipo de cambio', 'error-tipoCambio')) {
        return;
    }

    // Convertir a números
    const pesosNum = Number(pesos);
    const tipoCambioNum = Number(tipoCambio);

    // Calcular conversión
    const dolares = pesosNum / tipoCambioNum;

    // Mostrar resultado
    mostrarResultado(
        `Conversión: ${dolares.toFixed(2)} USD`,
        `${pesosNum} MXN ÷ ${tipoCambioNum} = ${dolares.toFixed(2)} USD`
    );

    // Guardar en historial
    guardarEnHistorial(
        'Conversión',
        `${pesosNum} MXN a tasa ${tipoCambioNum}`,
        `${dolares.toFixed(2)} USD`
    );
}

// ==================== MANEJO DE RESULTADOS ====================

/**
 * Muestra el resultado en la sección destinada
 * @param {string} resultado - Texto principal del resultado
 * @param {string} detalle - Texto con detalles adicionales
 */
function mostrarResultado(resultado, detalle) {
    const resultadoDiv = document.getElementById('resultado');
    const resultadoTexto = document.getElementById('resultado-texto');
    const resultadoDetalle = document.getElementById('resultado-detalle');
    const sinResultado = document.getElementById('sin-resultado');

    // Mostrar resultado y ocultar mensaje "sin resultado"
    resultadoTexto.textContent = resultado;
    resultadoDetalle.textContent = detalle;
    resultadoDiv.classList.remove('oculto');
    sinResultado.classList.add('oculto');
}

/**
 * Limpia todos los campos del formulario actual y los resultados
 */
function limpiarCampos() {
    // Obtener la sección activa
    const seccionActiva = document.querySelector('.formulario-seccion.activa');
    
    // Limpiar todos los inputs dentro de la sección activa
    const inputs = seccionActiva.querySelectorAll('input');
    inputs.forEach(input => {
        input.value = '';
    });

    // Si es el campo de tipo de cambio, restablecer valor por defecto
    const tipoCambio = document.getElementById('tipoCambio');
    if (tipoCambio && seccionActiva.id === 'divisas') {
        tipoCambio.value = '17.26';
    }

    // Limpiar errores
    const errores = seccionActiva.querySelectorAll('.error');
    errores.forEach(error => {
        error.textContent = '';
    });

    // Ocultar resultado
    document.getElementById('resultado').classList.add('oculto');
    document.getElementById('sin-resultado').classList.remove('oculto');
}

// ==================== ALMACENAMIENTO EN LOCALSTORAGE ====================

/**
 * Guarda un cálculo en el localStorage
 * @param {string} tipo - Tipo de cálculo realizado
 * @param {string} entrada - Datos de entrada utilizados
 * @param {string} resultado - Resultado obtenido
 */
function guardarEnHistorial(tipo, entrada, resultado) {
    const ahora = new Date();
    const fecha = ahora.toLocaleString('es-MX');

    // Crear objeto con la información del cálculo
    const calculo = {
        tipo: tipo,
        entrada: entrada,
        resultado: resultado,
        fecha: fecha,
        timestamp: ahora.getTime()
    };

    // Guardar en localStorage (solo el último cálculo)
    localStorage.setItem('ultimoCalculo', JSON.stringify(calculo));

    // Actualizar la visualización del historial
    cargarHistorial();
}

/**
 * Carga el último cálculo guardado desde localStorage y lo muestra
 */
function cargarHistorial() {
    const historialDiv = document.getElementById('historial');
    const historialTexto = document.getElementById('historial-texto');
    
    // Obtener el último cálculo del localStorage
    const ultimoCalculo = localStorage.getItem('ultimoCalculo');

    if (ultimoCalculo) {
        try {
            const calculo = JSON.parse(ultimoCalculo);
            
            // Construir HTML para mostrar el historial
            historialTexto.innerHTML = `
                <strong>${calculo.tipo}</strong><br>
                <small>📅 ${calculo.fecha}</small><br>
                <br>
                <strong>Entrada:</strong> ${calculo.entrada}<br>
                <strong>Resultado:</strong> ${calculo.resultado}
            `;
            historialTexto.classList.remove('sin-datos');
        } catch (error) {
            console.error('Error al cargar historial:', error);
            historialTexto.textContent = 'No hay cálculos guardados aún';
            historialTexto.classList.add('sin-datos');
        }
    } else {
        historialTexto.textContent = 'No hay cálculos guardados aún';
        historialTexto.classList.add('sin-datos');
    }
}

/**
 * Borra el historial de localStorage
 */
function borrarHistorial() {
    if (confirm('¿Está seguro de que desea borrar el historial?')) {
        localStorage.removeItem('ultimoCalculo');
        cargarHistorial();
    }
}
