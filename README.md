# 🎬 Quiz de Películas - Examen Módulo 3

Un quiz interactivo sobre películas con diseño moderno, responsivo y altamente dinámico. Perfecto para poner a prueba tus conocimientos sobre cine, directores, actores y datos curiosos del séptimo arte.

---

## ✨ Características Principales

✅ **20 preguntas** variadas sobre películas, directores y actores
✅ **Imágenes temáticas** dinámicas que cambian con cada pregunta
✅ **Barra de progreso** visual con porcentaje en tiempo real
✅ **Validación instantánea** de respuestas correctas (verde ✓) e incorrectas (rojo ✗)
✅ **Puntuación final** con mensajes motivadores personalizados
✅ **Diseño responsivo** que se adapta a cualquier dispositivo
✅ **Interfaz moderna** con gradientes, sombras y animaciones suaves
✅ **Opción de reinicio** para jugar múltiples veces

---

## 🎯 Características Técnicas

### Frontend
- **HTML5**: Estructura semántica y accesible
- **CSS3**: 
  - Variables CSS para fácil personalización
  - Flexbox para layouts responsive
  - Gradientes y animaciones
  - Media queries para dispositivos móviles
  - Opacidad y efectos visuales

- **JavaScript (ES6+)**:
  - Módulos (import/export)
  - Manipulación dinámica del DOM
  - Event listeners y callbacks
  - Gestión de estado

### Características Visuales
- Fondo dinámico que cambia según la pregunta
- Barra de progreso con gradiente azul
- Transiciones suaves entre preguntas
- Hover effects en botones
- Iconos visuales (✓ y ✗)
- Emojis motivadores en la pantalla final

---

## 📋 Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexión a Internet (para cargar imágenes y Google Fonts)
- No requiere instalación de dependencias externas

---

## 🚀 Instalación y Uso

### Método 1: Abrir directamente en el navegador
1. Navega a la carpeta del proyecto
2. Haz doble clic en `index.html`
3. ¡Disfruta del quiz!

### Método 2: Usar un servidor local
```bash
# Con Python 3
python -m http.server 8000

# O con Node.js (si tienes http-server instalado)
npx http-server

# Luego abre: http://localhost:8000
```

---

## 📁 Estructura del Proyecto

```
examenModulo3-Dj/
├── index.html          # Archivo HTML principal
├── README.md          # Este archivo
├── css/
│   └── style.css      # Estilos completos del proyecto
└── js/
    ├── main.js        # Lógica principal del quiz
    └── array.js       # Array con todas las preguntas
```

---

## 🎮 Cómo Funciona

### Flujo de Uso

1. **Inicio**: Al cargar la página, comienza automáticamente el quiz
2. **Pregunta**: Se muestra la pregunta con 4 opciones de respuesta
3. **Respuesta**: El usuario selecciona una opción
4. **Validación**: 
   - Respuesta correcta → Se muestra en verde (✓)
   - Respuesta incorrecta → Se muestra en rojo (✗)
   - Siempre se muestra la respuesta correcta
5. **Progreso**: La barra se actualiza automáticamente
6. **Siguiente**: Al hacer clic en "Siguiente", va a la próxima pregunta
7. **Resultado Final**: Al terminar, muestra el porcentaje y un mensaje personalizado
8. **Reinicio**: Opción para jugar de nuevo

### Mensajes Motivadores (según puntuación)

- **0-5 aciertos**: 🍿 ¡Necesitas mejorar! Ve a ver más películas. 📽️
- **6-10 aciertos**: 🎬 ¡Buen trabajo! Eres un cinéfilo en desarrollo. 🌟
- **11-15 aciertos**: 🏆 ¡Excelente trabajo! ¡Casi eres Spielberg! 🎥✨
- **16-20 aciertos**: 👑 ¡Eres un GENIO del cine! Hollywood te llama. 🎬🚀💫

---

## 🎨 Personalización

### Cambiar Colores

Edita las variables CSS en `css/style.css`:

```css
:root {
    --primary-color: #007bff;        /* Azul principal */
    --primary-dark: #0056b3;         /* Azul oscuro */
    --success-color: #10b981;        /* Verde de correcto */
    --danger-color: #ef4444;         /* Rojo de incorrecto */
    /* ... más variables */
}
```

### Agregar Nuevas Preguntas

Edita `js/array.js` y añade un objeto a la lista `preguntas`:

```javascript
{
    pregunta: "¿Tu pregunta aquí?",
    imagen: "https://enlace-a-imagen.jpg",
    respuestas: [
        { texto: "Opción 1", correcta: false },
        { texto: "Opción 2 (correcta)", correcta: true },
        { texto: "Opción 3", correcta: false },
        { texto: "Opción 4", correcta: false }
    ]
}
```

---

## 🖼️ Preguntas Incluidas

El quiz contiene 20 preguntas sobre:

- 🎥 **Directores famosos**: Nolan, Spielberg, Cameron
- 👨‍🎬 **Actores icónicos**: Robert Downey Jr., Tom Cruise, Heath Ledger
- 🏆 **Premios y reconocimientos**: Oscares, películas premiadas
- 🍿 **Películas clásicas**: Star Wars, Titanic, El Rey León
- 😱 **Cine de terror**: Chucky, El Caballero Oscuro
- ✨ **Éxitos de taquilla**: Avatar, Avengers, Piratas del Caribe

---

## 📱 Diseño Responsivo

El proyecto se adapta perfectamente a:

- 📱 **Móviles** (320px - 640px)
- 📱 **Tablets** (641px - 1024px)
- 💻 **Desktop** (1025px+)

Ajustes automáticos:
- Tamaño de fuente
- Espaciado
- Altura de elementos
- Sombras y efectos

---

## 🔧 Tecnologías Utilizadas

### Tipografía
- **Inter**: Fuente moderna y legible (buttons, texto general)
- **Poppins**: Fuente elegante (encabezados)
- Cargadas desde Google Fonts

### Imágenes
- Imágenes temáticas de fuentes del cine
- Cargadas dinámicamente según la pregunta
- Optimizadas para web

### Normalize.css
- Estandarización de estilos entre navegadores

---

## 🎓 Conceptos de Programación Utilizados

✔️ **ES6 Modules**: Separación de código en módulos
✔️ **DOM Manipulation**: Creación y modificación de elementos
✔️ **Event Listeners**: Interactividad con el usuario
✔️ **Array Methods**: forEach, map, etc.
✔️ **Conditional Logic**: if/else para validaciones
✔️ **CSS Selectors**: Selectores avanzados
✔️ **Flexbox**: Layouts modernos
✔️ **CSS Variables**: Mantenibilidad del código

---

## 💡 Mejoras Futuras Posibles

- [ ] Base de datos con preguntas dinámicas
- [ ] Sistema de categorías (por género, actor, etc.)
- [ ] Dificultad variable
- [ ] Temporizador por pregunta
- [ ] Leaderboard/rankings
- [ ] Temas oscuro/claro
- [ ] Preguntas de verdadero/falso
- [ ] Múltiples idiomas
- [ ] Exportar resultados en PDF
- [ ] Redes sociales: compartir puntuación

---

## 📊 Estadísticas del Proyecto

- **Total de líneas de código**: ~350
- **Archivos HTML**: 1
- **Archivos CSS**: 1
- **Archivos JavaScript**: 2
- **Preguntas incluidas**: 20
- **Tiempo de carga promedio**: < 2 segundos
- **Tamaño total**: < 200KB

---

## 🤝 Autor

Desarrollado como proyecto educativo para el **Examen del Módulo 3** de programación web.

**Estudiante**: djocunda
**Fecha**: Enero 2026

---

## 📄 Licencia

Este proyecto es de uso educativo y libre. Siéntete libre de modificarlo y adaptarlo para tus necesidades.

---

## 🐛 Reporte de Bugs

Si encuentras algún error o comportamiento inesperado:

1. Verifica que usas un navegador moderno
2. Revisa la consola del navegador (F12)
3. Intenta recargar la página
4. Comprueba tu conexión a Internet

---

## 📞 Contacto y Soporte

Para preguntas o sugerencias sobre el proyecto, siéntete libre de contactar.

---

## 🙏 Agradecimientos

- Imágenes temáticas de películas
- Google Fonts: Por las tipografías
- Normalize.css: Por la estandarización de estilos

---

## ⭐ ¿Te gustó? Dale una estrella ⭐

Si este proyecto te fue útil, considera aprender de él. ¡Gracias!

---

**¡Esperamos que disfrutes del quiz! 🎬🍿**
