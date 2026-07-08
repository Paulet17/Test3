# API GraphQL - Caso de estudio: Biblioteca

API construida con **Node.js** + **Apollo Server v5 (GraphQL)**.

## Entidades y relación

- **Autor** — `id, nombre, nacionalidad, fechaNacimiento` → tiene muchos `libros`
- **Categoria** — `id, nombre, descripcion` → tiene muchos `libros`
- **Libro** — `id, titulo, anioPublicacion, precio, disponible` → pertenece a un `autor` y una `categoria`

Relación: **Autor 1—N Libro** y **Categoria 1—N Libro** (dos entidades relacionadas, con una tercera de apoyo para tener más opciones de filtrado en la sustentación).

Los datos viven en arreglos en memoria (`src/data.js`), simulando una base de datos — fácil de explicar y de modificar en vivo.

## Instalación y ejecución

```bash
npm install
npm start
```

El servidor queda disponible en **http://localhost:4000/** con el Apollo Sandbox (interfaz visual para probar queries).

## Estructura del proyecto

```
graphql-biblioteca/
├── package.json
└── src/
    ├── data.js         # Fuente de datos (arreglos en memoria)
    ├── typeDefs.js      # Schema GraphQL
    ├── resolvers.js     # Resolvers (Query, Mutation, relaciones)
    └── server.js         # Arranque de Apollo Server
```

## Queries de ejemplo (para la presentación)

### 1. Listar todo con relaciones anidadas
```graphql
query {
  libros {
    titulo
    precio
    autor {
      nombre
    }
    categoria {
      nombre
    }
  }
}
```

### 2. Mostrar únicamente determinados campos
GraphQL permite pedir solo lo que necesitas, sin tocar el resolver:
```graphql
query {
  libros {
    titulo
    precio
  }
}
```
Para "agregar o eliminar atributos" en vivo, simplemente se agrega o quita una línea dentro de `{ }` — no requiere cambios en el backend.

### 3. Consultar un registro específico
```graphql
query {
  libro(id: "1") {
    titulo
    anioPublicacion
    autor {
      nombre
    }
  }
}
```

### 4. Filtrar por un valor determinado
```graphql
# Por disponibilidad
query {
  librosDisponibles(disponible: true) {
    titulo
  }
}

# Por autor
query {
  librosPorAutor(autorId: "1") {
    titulo
  }
}

# Por categoría
query {
  librosPorCategoria(categoriaId: "2") {
    titulo
  }
}

# Por texto en el título
query {
  buscarLibrosPorTitulo(texto: "harry") {
    titulo
  }
}

# Por rango de precio
query {
  librosPorRangoPrecio(min: 18, max: 25) {
    titulo
    precio
  }
}
```

### 5. Mutations (crear, actualizar, eliminar)
```graphql
mutation {
  crearLibro(data: {
    titulo: "El Aleph"
    anioPublicacion: 1949
    precio: 15.0
    disponible: true
    autorId: "3"
    categoriaId: "3"
  }) {
    id
    titulo
    autor { nombre }
  }
}
```

```graphql
mutation {
  actualizarLibro(id: "1", data: { precio: 27.99, disponible: false }) {
    id
    titulo
    precio
    disponible
  }
}
```

```graphql
mutation {
  eliminarLibro(id: "6")
}
```

## Ideas para responder a modificaciones en vivo del docente

| Petición del docente | Cómo responder |
|---|---|
| "Muéstrame solo el nombre del autor y el título" | Editar la selección de campos en la query, sin tocar el schema |
| "Agrega el año de publicación" | Añadir `anioPublicacion` a la selección (ya existe en el schema) |
| "Quiero un libro en específico" | Usar `libro(id: "X")` |
| "Filtra los libros disponibles" | Usar `librosDisponibles(disponible: true)` |
| "Filtra por categoría X" | Usar `librosPorCategoria(categoriaId: "X")` |
| "Agrega un nuevo campo al schema, por ejemplo `editorial`" | Agregarlo en `typeDefs.js` (tipo `Libro`), agregarlo en `data.js`, y opcionalmente actualizar el resolver si no es un campo directo |

Esto demuestra dos niveles de flexibilidad: cambios que solo requieren editar la query (sin tocar el backend) y cambios que sí requieren tocar el schema/resolver (para casos donde se pide un campo que aún no existe).
