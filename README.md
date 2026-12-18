# Práctica Fetch

Aplicación web en JavaScript puro que consume una API REST local mediante la **Fetch API** y permite administrar seis recursos relacionados (usuarios, publicaciones, comentarios, álbumes, fotos y tareas) con operaciones de consulta, edición y eliminación.

El proyecto está pensado como práctica de consumo de servicios HTTP, organización de código por capas y construcción de interfaces dinámicas sin frameworks.

## Tabla de contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Arquitectura](#arquitectura)
- [Requisitos previos](#requisitos-previos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Recursos y endpoints](#recursos-y-endpoints)
- [Convención de commits](#convención-de-commits)

## Características

- Panel principal con acceso a los seis módulos del proyecto.
- Listado dinámico de cada recurso, renderizado desde la API.
- **Detalles**: modal de solo lectura con la información completa del registro.
- **Editar**: modal con formulario precargado que actualiza el registro mediante `PATCH`.
- **Eliminar**: borrado mediante `DELETE`, con confirmación previa.
- Recarga automática de la tabla tras editar o eliminar.
- Navegación compartida entre todas las páginas.
- Estilos organizados por responsabilidad (variables, base, layout y componentes).

## Tecnologías

| Área | Herramienta |
| --- | --- |
| Lenguaje | JavaScript (módulos ES) |
| Marcado y estilos | HTML5 y CSS3 |
| Componentes de interfaz | Bootstrap 5.3 (tablas y modales) |
| Consumo de la API | Fetch API |
| API local | [json-server](https://github.com/typicode/json-server) con `db.json` |

## Estructura del proyecto

```
practica_fetch_12_17_2026-/
├── index.html                  # Panel principal
├── db.json                     # Base de datos local para json-server
├── css/
│   ├── variables.css           # Paleta, radios y sombras
│   ├── base.css                # Estilos base
│   ├── layout.css              # Estructura y navegación
│   └── components.css          # Tarjetas, botones e insignias
├── pages/
│   ├── users.html
│   ├── posts.html
│   ├── comments.html
│   ├── albums.html
│   ├── photos.html
│   └── todos.html
└── js/
    ├── config/
    │   └── api.config.js       # URL base de la API
    ├── services/               # Llamadas HTTP
    │   ├── user.service.js
    │   ├── post.service.js
    │   ├── comment.service.js
    │   ├── album.service.js
    │   ├── photo.service.js
    │   └── todo.service.js
    ├── controllers/            # Lógica de la interfaz y de los botones
    │   ├── user.controller.js
    │   ├── posts.controllers.js
    │   ├── comment.controller.js
    │   ├── album.controller.js
    │   ├── photo.controller.js
    │   └── todo.controller.js
    └── pages/                  # Punto de entrada de cada página
        ├── user.page.js
        ├── post.page.js
        ├── comment.page.js
        ├── album.page.js
        ├── photo.page.js
        └── todo.page.js
```

## Arquitectura

El código se divide en tres capas con una responsabilidad clara cada una:

```
page  →  controller  →  service  →  API
```

| Capa | Responsabilidad |
| --- | --- |
| `services` | Realizar las peticiones HTTP (`GET`, `PATCH`, `DELETE`) y devolver los datos. No tocan el DOM. |
| `controllers` | Pintar la tabla, abrir los modales, leer el formulario y llamar al servicio correspondiente. |
| `pages` | Punto de entrada de cada vista: importa el controlador y lo ejecuta al cargar la página. |

Cada módulo sigue exactamente el mismo patrón, por lo que añadir un nuevo recurso consiste en replicar los tres archivos y su vista HTML.

Los botones de cada fila usan los atributos `data-action` y `data-id`, y un único listener en el `tbody` (delegación de eventos) decide qué acción ejecutar.

## Requisitos previos

- [Node.js](https://nodejs.org/) 18 o superior (para ejecutar json-server con `npx`).
- Un servidor estático para el front, por ejemplo la extensión **Live Server** de VS Code. Los módulos ES no funcionan si se abre el HTML directamente con `file://`.

## Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/ST1Uon3/practica_fetch_12_17_2026-.git
   cd practica_fetch_12_17_2026-
   ```

2. Levanta la API local en el puerto 3000:

   ```bash
   npx json-server db.json --port 3000
   ```

3. Sirve el front. Con Live Server, abre `index.html` y selecciona **Open with Live Server**. Como alternativa, desde otra terminal:

   ```bash
   npx serve .
   ```

4. Abre la dirección que indique el servidor y navega por los módulos desde el panel principal.

> La URL de la API está definida en `js/config/api.config.js`. Si cambias el puerto de json-server, actualízala allí.

### Restaurar los datos

json-server escribe sobre `db.json` cada vez que editas o eliminas un registro. Para volver a los datos originales, detén el servidor y ejecuta:

```bash
git restore db.json
```

## Recursos y endpoints

La API expone los seis recursos definidos en `db.json`, cada uno con cuatro registros de ejemplo.

| Recurso | Campos principales | Relación |
| --- | --- | --- |
| `users` | `id`, `name`, `username`, `email`, `address`, `phone`, `website`, `company` | — |
| `posts` | `id`, `userId`, `title`, `body` | pertenece a un usuario |
| `comments` | `id`, `postId`, `name`, `email`, `body` | pertenece a un post |
| `albums` | `id`, `userId`, `title` | pertenece a un usuario |
| `photos` | `id`, `albumId`, `title`, `url`, `thumbnailUrl` | pertenece a un álbum |
| `todos` | `id`, `userId`, `title`, `completed` | pertenece a un usuario |

Operaciones utilizadas por la aplicación (sustituye `:recurso` por cualquiera de los anteriores):

| Método | Endpoint | Uso |
| --- | --- | --- |
| `GET` | `/:recurso` | Listar todos los registros |
| `GET` | `/:recurso/:id` | Consultar un registro (detalles y edición) |
| `PATCH` | `/:recurso/:id` | Actualizar los campos modificados |
| `DELETE` | `/:recurso/:id` | Eliminar un registro |

## Convención de commits

El historial sigue la especificación de [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/) con un commit atómico por archivo.

```
<tipo>(<alcance>): <descripción en imperativo>
```

Tipos utilizados: `feat`, `fix`, `style`, `refactor` y `docs`.

Ejemplo:

```
feat(users): agregar acciones de detalles, edicion y eliminacion
```
