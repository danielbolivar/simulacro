import { NextResponse } from 'next/server';

const AUTHORS = [
  {
    "id": 1,
    "name": "Gabriel García Márquez",
    "email": "gabo@example.com",
    "bio": "Novelista colombiano, premio Nobel de Literatura en 1982, autor de 'Cien años de soledad'.",
    "birthdate": "1927-03-06",
    "is_alive": false,
    "nationality": "Colombian",
    "books": [
      "Cien años de soledad",
      "El amor en los tiempos del cólera",
      "Crónica de una muerte anunciada"
    ]
  },
  {
    "id": 2,
    "name": "Isabel Allende",
    "email": "isabel@example.com",
    "bio": "Escritora chilena de novelas históricas y realismo mágico.",
    "birthdate": "1942-08-02",
    "nationality": "Chilean",
    "is_alive": true,
    "books": [
      "La casa de los espíritus",
      "Eva Luna",
      "Paula"
    ]
  },
  {
    "id": 3,
    "name": "Haruki Murakami",
    "email": "murakami@example.com",
    "bio": "Autor japonés de ficción contemporánea, con influencia del surrealismo y la cultura pop.",
    "birthdate": "1949-01-12",
    "is_alive": true,
    "nationality": "Japanese",
    "books": [
      "Kafka en la orilla",
      "Tokio Blues (Norwegian Wood)",
      "1Q84"
    ]
  },
  {
    "id": 4,
    "name": "Margaret Atwood",
    "email": "margaret@example.com",
    "bio": "Poeta y novelista canadiense, autora de 'The Handmaid's Tale'.",
    "birthdate": "1939-11-18",
    "is_alive": true,
    "nationality": "Canadian",
    "books": [
      "The Handmaid's Tale",
      "Alias Grace",
      "Oryx and Crake"
    ]
  },
  {
    "id": 5,
    "name": "Mario Vargas Llosa",
    "email": "mvll@example.com",
    "bio": "Escritor peruano, político y premio Nobel de Literatura en 2010.",
    "birthdate": "1936-03-28",
    "is_alive": true,
    "nationality": "Peruvian",
    "books": [
      "La ciudad y los perros",
      "Conversación en La Catedral",
      "La fiesta del Chivo"
    ]
  }
]

export function GET() {
  return NextResponse.json(AUTHORS);
}
