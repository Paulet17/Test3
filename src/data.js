// src/data.js
// Fuente de datos: arreglos en memoria simulando una base de datos.
// Cada libro se relaciona con un autor (autorId) y una categoría (categoriaId).

export const autores = [
  {
    id: "1",
    nombre: "Gabriel García Márquez",
    nacionalidad: "Colombiana",
    fechaNacimiento: "1927-03-06",
  },
  {
    id: "2",
    nombre: "Isabel Allende",
    nacionalidad: "Chilena",
    fechaNacimiento: "1942-08-02",
  },
  {
    id: "3",
    nombre: "Jorge Luis Borges",
    nacionalidad: "Argentina",
    fechaNacimiento: "1899-08-24",
  },
  {
    id: "4",
    nombre: "J.K. Rowling",
    nacionalidad: "Británica",
    fechaNacimiento: "1965-07-31",
  },
];

export const categorias = [
  { id: "1", nombre: "Realismo mágico", descripcion: "Ficción con elementos fantásticos tratados como cotidianos" },
  { id: "2", nombre: "Fantasía", descripcion: "Mundos y elementos imaginarios" },
  { id: "3", nombre: "Cuento", descripcion: "Narrativa breve" },
];

export const libros = [
  {
    id: "1",
    titulo: "Cien años de soledad",
    anioPublicacion: 1967,
    precio: 25.5,
    disponible: true,
    autorId: "1",
    categoriaId: "1",
  },
  {
    id: "2",
    titulo: "El amor en los tiempos del cólera",
    anioPublicacion: 1985,
    precio: 22.0,
    disponible: true,
    autorId: "1",
    categoriaId: "1",
  },
  {
    id: "3",
    titulo: "La casa de los espíritus",
    anioPublicacion: 1982,
    precio: 20.75,
    disponible: false,
    autorId: "2",
    categoriaId: "1",
  },
  {
    id: "4",
    titulo: "Ficciones",
    anioPublicacion: 1944,
    precio: 18.0,
    disponible: true,
    autorId: "3",
    categoriaId: "3",
  },
  {
    id: "5",
    titulo: "Harry Potter y la piedra filosofal",
    anioPublicacion: 1997,
    precio: 30.0,
    disponible: true,
    autorId: "4",
    categoriaId: "2",
  },
];

// Utilidad simple para generar IDs incrementales nuevos
export function nextId(coleccion) {
  const maxId = coleccion.reduce((max, item) => Math.max(max, Number(item.id)), 0);
  return String(maxId + 1);
}
