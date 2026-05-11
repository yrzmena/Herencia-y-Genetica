# 🧬 Genética y Herencia: El Código de tu Vida

Página web educativa interactiva sobre genética, con diseño brutalista moderno y zona de mitos tipo quiz.

---

## 📁 Estructura del proyecto

```
genetica-web/
├── index.html      ← Estructura de la página (HTML)
├── styles.css      ← Estilos visuales (CSS)
├── script.js       ← Interactividad de los mitos (JavaScript)
└── README.md       ← Este archivo
```

---

## 🚀 Cómo abrir el proyecto en Visual Studio Code

1. **Descomprime la carpeta** `genetica-web` en cualquier ubicación.
2. Abre **Visual Studio Code**.
3. Ve a `Archivo > Abrir Carpeta...` y selecciona la carpeta `genetica-web`.
4. Para verla en el navegador: haz **doble clic en `index.html`** (se abrirá en tu navegador por defecto).

### 💡 Recomendación: instala la extensión "Live Server"
Esto te permite ver los cambios en tiempo real sin recargar la página manualmente.

1. En VS Code, ve al ícono de Extensiones (🧩) en la barra lateral.
2. Busca **"Live Server"** (de Ritwick Dey).
3. Instálala.
4. Da clic derecho sobre `index.html` → **"Open with Live Server"**.

---

## ✏️ Guía rápida para editar

### 🎨 Cambiar los colores
Abre `styles.css` y modifica las variables al inicio del archivo:

```css
:root{
  --bg: #fffffe;       /* fondo principal */
  --gray: #b3b2b0;     /* gris secundario */
  --accent: #7096a8;   /* color de acento */
  --dark: #3a6076;     /* azul oscuro de títulos */
}
```

### 📝 Editar textos
Abre `index.html` y busca la sección que quieras modificar. Cada sección está marcada con un comentario claro:

```html
<!-- ============================================ -->
<!-- 3. ADN Y ARN                                 -->
<!-- ============================================ -->
```

### 🖼️ Agregar imágenes reales
Busca los `<div class="img-placeholder">` en `index.html` y reemplázalos por:

```html
<img src="ruta/a/tu/imagen.jpg" alt="Descripción de la imagen">
```

Por ejemplo, crea una carpeta `img/` y mete las imágenes ahí:

```html
<img src="img/adn.jpg" alt="Estructura del ADN" class="img-placeholder">
```

### 🎮 Modificar los mitos
Abre `script.js` y edita el array `myths` al inicio. Cada mito tiene esta estructura:

```javascript
{
  emoji: '🧬',
  text: 'Aquí va el mito...',
  answer: true,           // true = Verdadero, false = Falso
  explanation: 'Aquí va la explicación...'
}
```

Puedes:
- ✅ Agregar más mitos (solo añade más objetos al array)
- ✅ Cambiar la cantidad de puntos por respuesta (busca `score += 10`)
- ✅ Cambiar los mensajes finales (busca `if(score === 100)`)

---

## 🎯 Características incluidas

- ✅ Diseño brutalista moderno educativo
- ✅ Navbar fijo con scroll suave
- ✅ Totalmente responsive (móvil, tablet, escritorio)
- ✅ 9 secciones de contenido educativo
- ✅ Tablas, listas, tarjetas y diagramas
- ✅ Animación de doble hélice de ADN en SVG
- ✅ Zona interactiva de 10 mitos con:
  - Sistema de puntuación (+10 por respuesta correcta)
  - Barra de progreso visual
  - Feedback inmediato (verde/rojo)
  - Tabla de resultados finales
  - Botón de reinicio

---

## 🔧 Tecnologías usadas

- **HTML5** semántico
- **CSS3** moderno (variables, grid, flexbox, animaciones)
- **JavaScript** vanilla (sin frameworks)
- **Google Fonts**: Bricolage Grotesque, Archivo Black, Manrope, JetBrains Mono

---

## 💡 Ideas para mejorar (opcionales)

- Agregar modo oscuro
- Sonidos al responder
- Compartir resultado en redes sociales
- Más secciones interactivas
- Animaciones de scroll más complejas

---

¡Mucho éxito con tu exposición! 🚀
