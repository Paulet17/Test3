// src/typeDefs.js
// Schema GraphQL: define los tipos, relaciones, queries y mutations disponibles.

export const typeDefs = `#graphql
  type Autor {
    id: ID!
    nombre: String!
    nacionalidad: String
    fechaNacimiento: String
    libros: [Libro!]!          # Relación inversa: libros escritos por este autor
  }

  type Categoria {
    id: ID!
    nombre: String!
    descripcion: String
    libros: [Libro!]!          # Relación inversa: libros de esta categoría
  }

  type Libro {
    id: ID!
    titulo: String!
    anioPublicacion: Int
    precio: Float
    disponible: Boolean
    autor: Autor!               # Relación: cada libro pertenece a un autor
    categoria: Categoria!       # Relación: cada libro pertenece a una categoría
  }

  type Query {
    # --- Autores ---
    autores: [Autor!]!
    autor(id: ID!): Autor

    # --- Categorías ---
    categorias: [Categoria!]!
    categoria(id: ID!): Categoria

    # --- Libros ---
    libros: [Libro!]!
    libro(id: ID!): Libro

    # --- Consultas con filtros (para las modificaciones en la presentación) ---
    librosPorAutor(autorId: ID!): [Libro!]!
    librosPorCategoria(categoriaId: ID!): [Libro!]!
    librosDisponibles(disponible: Boolean!): [Libro!]!
    buscarLibrosPorTitulo(texto: String!): [Libro!]!
    librosPorRangoPrecio(min: Float!, max: Float!): [Libro!]!
  }

  input NuevoLibroInput {
    titulo: String!
    anioPublicacion: Int
    precio: Float
    disponible: Boolean
    autorId: ID!
    categoriaId: ID!
  }

  input ActualizarLibroInput {
    titulo: String
    anioPublicacion: Int
    precio: Float
    disponible: Boolean
    autorId: ID
    categoriaId: ID
  }

  type Mutation {
    crearLibro(data: NuevoLibroInput!): Libro!
    actualizarLibro(id: ID!, data: ActualizarLibroInput!): Libro
    eliminarLibro(id: ID!): Boolean!
  }
`;
