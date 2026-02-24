# 🧮 CALCULADORA WEB INTELIGENTE

Una aplicación web integrada que combina cálculos matemáticos y conversión de divisas.

## 🚀 Características

✅ **Cálculo del Área del Triángulo**
- Fórmula: Área = (Base × Altura) / 2
- Entrada mediante formulario

✅ **Cálculo del Volumen de la Esfera**
- Fórmula: V = (4/3) × π × r³
- Interfaz intuitiva

✅ **Conversión de Pesos a Dólares**
- Conversión automática con tipo de cambio variable
- Precisión de 2 decimales

✅ **Funcionalidades Avanzadas**
- Validación robusta de datos
- Mensajes de error personalizados
- Historial con localStorage
- Diseño totalmente responsivo
- Interface moderna con animaciones

## 📁 Archivos Incluidos

- `index.html` - Estructura y formularios
- `script.js` - Lógica y validación (500+ líneas comentadas)
- `styles.css` - Estilos responsivos (400+ líneas comentadas)
- `REPORTE_TECNICO.md` - Documentación completa
- `README.md` - Este archivo

## 🎯 Requisitos Cumplidos

### Básicos
- [x] Cálculos matemáticos correctos
- [x] Validación de entrada
- [x] Resultados con 2 decimales

### Avanzados (Reto Integrador)
- [x] Menú de selección (3 botones)
- [x] Campos dinámicos según selección
- [x] Validación avanzada (no negativos, no texto)
- [x] Mensajes de error personalizados
- [x] Botón limpiar campos
- [x] Código organizado y comentado

### Extras
- [x] localStorage para historial
- [x] Diseño responsivo (móvil, tablet, desktop)

## 💻 Cómo Usar

### 1. Abrir la aplicación
Simplemente abre `index.html` en tu navegador favorito.

### 2. Seleccionar cálculo
Haz clic en uno de los tres botones:
- 📐 Área del Triángulo
- 🔵 Volumen de la Esfera
- 💱 Conversión de Divisas

### 3. Completar formulario
Ingresa los valores requeridos (solo números positivos).

### 4. Calcular
Haz clic en "Calcular" para obtener el resultado.

### 5. Ver historial
El último cálculo se guarda automáticamente en la sección inferior.

## ✔️ Validación

La aplicación valida:
- No permite campos vacíos
- No permite valores negativos
- No permite texto (solo números)
- No permite cero en cálculos donde se requiere
- Muestra mensajes de error personalizados

## 📱 Responsividad

Funciona perfectamente en:
- 🖥️ Computadoras de escritorio (1200px+)
- 💻 Tablets (768px - 1199px)
- 📱 Móviles grandes (481px - 768px)
- 📱 Móviles pequeños (320px - 480px)

## 🔧 Requisitos del Sistema

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- JavaScript habilitado
- Soporte para localStorage

## 📊 Ejemplos de Uso

### Ejemplo 1: Triángulo
- Base: 12 cm
- Altura: 8 cm
- Resultado: 48.00 cm²

### Ejemplo 2: Esfera
- Radio: 5 cm
- Resultado: 523.60 cm³

### Ejemplo 3: Divisas
- Pesos: 1000 MXN
- Tipo de cambio: 17.26
- Resultado: 57.96 USD

## 📝 Estructura del Código

```
index.html          - 150+ líneas (estructura HTML)
script.js           - 500+ líneas (lógica comentada)
styles.css          - 400+ líneas (estilos comentados)
REPORTE_TECNICO.md  - Documentación técnica completa
README.md           - Este archivo
```

## 🎨 Diseño Visual

- **Color primario:** Azul (#3498db)
- **Color éxito:** Verde (#2ecc71)
- **Color error:** Rojo (#e74c3c)
- **Fondo:** Gradiente morado a azul
- **Animaciones:** Transiciones suaves

## 💾 Almacenamiento

Los últimos cálculos se guardan en `localStorage` del navegador:
- 📅 Fecha y hora exacta
- 📊 Tipo de cálculo
- 📥 Datos ingresados
- 📤 Resultado obtenido

## 🐛 Troubleshooting

**P: El botón "Limpiar historial" no funciona**
A: Haz clic en "OK" cuando se solicite confirmación.

**P: No se guarda el historial**
A: Verifica que localStorage esté habilitado en tu navegador.

**P: Los estilos no se cargan**
A: Asegúrate de que los tres archivos están en la misma carpeta.

## 📚 Para Más Información

Consulta el archivo `REPORTE_TECNICO.md` para:
- Explicación completa de cada función
- Fórmulas matemáticas con detalles
- Validaciones de datos
- Pruebas realizadas
- Buenas prácticas implementadas

## 📄 Licencia

Este proyecto fue desarrollado como práctica educativa en Programación Orientada a Objetos.

---

**¿Preguntas?** Consulta el reporte técnico (REPORTE_TECNICO.md) o revisa los comentarios en el código fuente.

**Última actualización:** 19 de febrero de 2026 ✅
