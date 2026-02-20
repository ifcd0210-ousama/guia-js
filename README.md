# 🎯 DOM Mastery

> Tu guía completa e interactiva para dominar el Document Object Model en JavaScript

![DOM Mastery](https://img.shields.io/badge/DOM-Mastery-FFE66D?style=for-the-badge&labelColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## 📖 Descripción

**DOM Mastery** es una aplicación web educativa interactiva diseñada para enseñar el Document Object Model (DOM) de JavaScript de manera práctica y visual. A través de 11 secciones completas, demostraciones en vivo y un playground interactivo, aprenderás a manipular páginas web con JavaScript desde los conceptos básicos hasta técnicas avanzadas de optimización.

## ✨ Características

- 📚 **11 Secciones Educativas** - Contenido completo desde introducción hasta optimización
- 🎮 **Demostraciones Interactivas** - Cada concepto tiene ejemplos en vivo que puedes probar
- 💻 **Playground de Código** - Editor JavaScript integrado con ejemplos precargados
- 🌐 **Multiidioma** - Soporte completo para inglés (EN) y español (ES)
- 📊 **Seguimiento de Progreso** - Barra de progreso visual con persistencia en sessionStorage
- 🎨 **Diseño Neobrutalista** - Interfaz moderna, colorida y distintiva
- 📱 **Responsive** - Adaptado completamente a móviles y tablets
- ⌨️ **Atajos de Teclado** - Ctrl/Cmd + Enter para ejecutar código en el playground

## 🚀 Demo

Abre `index.html` en tu navegador o visita la demo en línea.

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos con variables CSS, animaciones y diseño responsive
- **JavaScript (ES6+)** - Lógica de la aplicación, manipulación del DOM
- **Google Fonts** - Tipografías Space Grotesk y Space Mono

## 📁 Estructura del Proyecto

```
dom-mastery/
├── index.html        # Estructura HTML principal
├── script.js         # Lógica JavaScript e interactividad
├── styles.css        # Estilos CSS con tema neobrutalista
├── translations.js   # Sistema de traducciones EN/ES
└── README.md         # Documentación del proyecto
```

## 📚 Contenido Educativo

### Sección 01: ¿Qué es el DOM?
- Definición y concepto del Document Object Model
- Proceso de renderizado del navegador
- Diferencia entre DOM y HTML
- ¿Por qué aprender el DOM?

### Sección 02: Seleccionar Elementos
- `getElementById()` - Selección por ID
- `querySelector()` - Primer elemento que coincide
- `querySelectorAll()` - Todos los elementos que coinciden
- `getElementsByClassName()` y `getElementsByTagName()`
- Colecciones en vivo vs estáticas

### Sección 03: Manipular Contenido
- `innerHTML` - Contenido HTML
- `textContent` - Texto plano
- `innerText` - Texto visible
- Seguridad: Prevención de XSS
- `insertAdjacentHTML()` y `insertAdjacentText()`

### Sección 04: Atributos y Propiedades
- `getAttribute()`, `setAttribute()`, `removeAttribute()`
- Atributos de datos (`dataset`)
- Atributos booleanos
- Buenas prácticas con dataset

### Sección 05: Crear y Eliminar Elementos
- `createElement()` - Crear elementos
- `appendChild()`, `append()`, `prepend()`, `insertBefore()`
- `remove()`, `removeChild()`, `replaceChild()`
- `cloneNode()` - Clonar elementos
- `DocumentFragment` - Operaciones por lote

### Sección 06: Recorrido del DOM
- Navegación a padres (`parentNode`, `parentElement`, `closest()`)
- Navegación a hijos (`children`, `childNodes`, `firstElementChild`, `lastElementChild`)
- Navegación a hermanos (`nextElementSibling`, `previousElementSibling`)
- `contains()` y `matches()`
- Casos de uso prácticos

### Sección 07: Manejo de Eventos
- `addEventListener()` - Añadir escuchadores
- Objeto `Event` y sus propiedades
- Tipos de eventos (ratón, teclado, formulario, documento)
- Opciones de event listener
- Eventos personalizados (`CustomEvent`)

### Sección 08: Delegación de Eventos
- Event bubbling y capturing
- Patrón de delegación de eventos
- `stopPropagation()` vs `stopImmediatePropagation()`
- Patrones de delegación del mundo real

### Sección 09: Estilos y Clases
- Estilos en línea (`element.style`)
- API `classList`
- Variables CSS personalizadas
- `requestAnimationFrame()` para animaciones

### Sección 10: Playground Interactivo
- Editor de código JavaScript
- Ejemplos precargados:
  - Seleccionar elementos
  - Crear elementos
  - Manejo de eventos
  - Recorrido DOM
  - Estilos y clases
  - Animaciones

### Sección 11: Rendimiento y Buenas Prácticas
- Reflow vs Repaint
- Técnicas de optimización
- Concepto de Virtual DOM
- Errores comunes a evitar

## 🎮 Funcionalidades Destacadas

### Sistema de Idiomas
La aplicación soporta inglés y español. El idioma se guarda en `localStorage` para persistir la preferencia del usuario.

```javascript
// Cambiar idioma
setLanguage('es'); // Español
setLanguage('en'); // English
```

### Playground Interactivo
Escribe y ejecuta código JavaScript en tiempo real:

```javascript
// Ejemplo: Crear un elemento
const output = document.getElementById('playground-output');
const div = document.createElement('div');
div.textContent = '¡Hola DOM!';
div.style.cssText = 'padding: 20px; background: #FFE66D; border: 3px solid black;';
output.appendChild(div);
```

### Seguimiento de Progreso
El progreso se guarda automáticamente en `sessionStorage` y se muestra en la barra lateral.

## 🚀 Instalación y Uso

1. **Clonar o descargar** el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/dom-mastery.git
   ```

2. **Abrir** el archivo `index.html` en tu navegador:
   ```bash
   # O usar un servidor local
   npx serve .
   # o
   python -m http.server 8000
   ```

3. **¡Empieza a aprender!** Navega por las secciones y prueba los ejemplos interactivos.

## ⌨️ Atajos de Teclado

| Atajo | Acción |
|-------|--------|
| `Ctrl/Cmd + Enter` | Ejecutar código en el playground |

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si quieres mejorar el proyecto:

1. Haz un fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Haz commit de tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

### Ideas para contribuir:
- Añadir más ejemplos de código
- Implementar nuevos idiomas
- Mejorar la accesibilidad
- Añadir ejercicios prácticos
- Crear tests automatizados

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más detalles.

## 💛 Agradecimientos

Creado con el objetivo de hacer el aprendizaje del DOM más accesible e interactivo para todos los desarrolladores web.

---

**¡Sigue aprendiendo, sigue creando!** 🚀