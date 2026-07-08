// src/resolvers.js
import { autores, categorias, libros, nextId } from "./data.js";

export const resolvers = {
  Query: {
    // --- Autores ---
    autores: () => autores,
    autor: (_parent, { id }) => autores.find((a) => a.id === id),

    // --- Categorías ---
    categorias: () => categorias,
    categoria: (_parent, { id }) => categorias.find((c) => c.id === id),

    // --- Libros ---
    libros: () => libros,
    libro: (_parent, { id }) => libros.find((l) => l.id === id),

    // --- Filtros solicitados típicamente en la sustentación ---
    librosPorAutor: (_parent, { autorId }) =>
      libros.filter((l) => l.autorId === autorId),

    librosPorCategoria: (_parent, { categoriaId }) =>
      libros.filter((l) => l.categoriaId === categoriaId),

    librosDisponibles: (_parent, { disponible }) =>
      libros.filter((l) => l.disponible === disponible),

    buscarLibrosPorTitulo: (_parent, { texto }) =>
      libros.filter((l) =>
        l.titulo.toLowerCase().includes(texto.toLowerCase())
      ),

    librosPorRangoPrecio: (_parent, { min, max }) =>
      libros.filter((l) => l.precio >= min && l.precio <= max),
  },

  Mutation: {
    crearLibro: (_parent, { data }) => {
      const nuevoLibro = { id: nextId(libros), ...data };
      libros.push(nuevoLibro);
      return nuevoLibro;
    },

    actualizarLibro: (_parent, { id, data }) => {
      const libro = libros.find((l) => l.id === id);
      if (!libro) return null;
      Object.assign(libro, data);
      return libro;
    },

    eliminarLibro: (_parent, { id }) => {
      const index = libros.findIndex((l) => l.id === id);
      if (index === -1) return false;
      libros.splice(index, 1);
      return true;
    },
  },

  // --- Resolvers de campo: resuelven las relaciones entre entidades ---
  Libro: {
    autor: (libro) => autores.find((a) => a.id === libro.autorId),
    categoria: (libro) => categorias.find((c) => c.id === libro.categoriaId),
  },

  Autor: {
    libros: (autor) => libros.filter((l) => l.autorId === autor.id),
  },

  Categoria: {
    libros: (categoria) => libros.filter((l) => l.categoriaId === categoria.id),
  },
};
