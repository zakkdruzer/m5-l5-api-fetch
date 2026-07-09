# Consumo de API con Fetch

Proyecto del módulo de consumo de API con Fetch usando un servidor local y una sola base de archivos para integrar varios ejercicios en la misma página.

## Descripción

Este proyecto consume una API local con `fetch()` para mostrar información de cursos y alumnos, incluyendo listas, detalles, búsquedas por ID y una tabla general.

Aunque la guía original plantea una página por actividad, en esta versión se trabajó con **un solo HTML, un solo CSS y un solo JavaScript**, organizando cada ejercicio por secciones dentro del mismo proyecto.

## Requisitos

Antes de ejecutar el proyecto, el servidor mock debe estar instalado y levantado localmente con Node.js.

Pasos para iniciar el servidor:

```bash
npm install
node server.js
```

Si todo funciona correctamente, el servidor quedará disponible en:

```bash
http://localhost:4100
```

## API utilizada

La URL base del servidor es:

```bash
http://localhost:4100
```

Cada request debe incluir la API Key en el header `x-api-key`:

```text
f298793d-7c0b-42c9-be21-e6ab00934f5d
```

Si no se envía la API Key correctamente, el servidor responderá con error `401 Unauthorized`.

### Endpoints usados

- `GET /api/cursos`
- `GET /api/cursos/:id`
- `GET /api/cursos/:id/alumnos`
- `GET /api/alumnos`
- `GET /api/alumnos/:id`

## Ejercicios integrados

### 1. Lista de cursos

Se consume `GET /api/cursos` para mostrar el nombre de cada curso y su cantidad de alumnos.

Funcionalidades:
- Mostrar mensaje de carga.
- Mostrar nombre del curso.
- Mostrar cantidad de alumnos.
- Mostrar mensaje de error si falla la petición.

### 2. Detalle de un curso con sus alumnos

A cada curso de la lista se le agrega un botón para consultar su detalle con `GET /api/cursos/:id`.

Funcionalidades:
- Mostrar el nombre del curso seleccionado.
- Mostrar la lista completa de sus alumnos.
- Reemplazar el contenido anterior al hacer clic en otro curso.

### 3. Solo los alumnos de un curso

Se usa `GET /api/cursos/:id/alumnos` para buscar los alumnos de un curso escribiendo su ID en un campo de entrada.

Funcionalidades:
- Ingresar un ID de curso.
- Consultar solo los alumnos de ese curso.
- Mostrar cuántos alumnos tiene.
- Renderizar la lista de alumnos.

### 4. Tabla de todos los alumnos

Se consume `GET /api/alumnos` para llenar una tabla HTML con las columnas nombre, apellido, edad y curso.

Funcionalidades:
- Mostrar el total de alumnos.
- Rellenar dinámicamente el `tbody` de la tabla.
- Mantener la estructura de la tabla definida en el HTML.

### 5. Ficha de un alumno

Se consulta `GET /api/alumnos/:id` para buscar un alumno específico por su ID y mostrar sus datos.

Funcionalidades:
- Buscar un alumno por ID.
- Mostrar nombre, apellido, edad y curso.
- Mostrar un mensaje claro si el alumno no existe.

## Estructura del proyecto

```bash
.
├── index.html
├── styles.css
└── script.js
```

La implementación final puede usar otros nombres de archivo, pero la idea general es mantener una sola página con todas las secciones, un solo archivo de estilos y un solo archivo de lógica.

JavaScript se encarga únicamente de actualizar el contenido dinámico que ya está preparado en el HTML.

## Ejemplo de request con API Key

```javascript
fetch('http://localhost:4100/api/cursos', {
  headers: {
    'x-api-key': 'f298793d-7c0b-42c9-be21-e6ab00934f5d'
  }
})
  .then(response => response.json())
  .then(data => console.log(data));
```

Este patrón base se reutiliza en todas las consultas del proyecto, cambiando únicamente el endpoint según el ejercicio.

## Funcionalidades principales

- Consumo de API con `fetch()`.
- Uso de headers con API Key.
- Renderizado dinámico del DOM con JavaScript.
- Manejo de estados de carga.
- Manejo de errores de servidor.
- Validación de respuestas `404`.
- Integración de múltiples ejercicios en una sola interfaz.

## Aprendizajes aplicados

Este proyecto permite practicar:

- Peticiones HTTP con `fetch()`.
- Manipulación del DOM.
- Eventos con botones e inputs.
- Renderizado dinámico de listas y tablas.
- Validación de respuestas HTTP usando `response.ok`.
- Manejo de errores cuando un recurso no existe.

Un punto importante es que `fetch()` no lanza error automáticamente cuando el servidor responde con `404`, por lo que esa validación debe hacerse manualmente revisando `response.ok` o `response.status`.

## Cómo usar el proyecto

1. Levantar el servidor local con `node server.js`.
2. Abrir el proyecto en el navegador.
3. Esperar la carga de cursos y alumnos en las secciones automáticas.
4. Probar búsquedas por ID en los ejercicios correspondientes.

## Puedes ver el resultado en:

https://zakkdruzer.github.io/m5-l5-api-fetch/
