// Sample flashcard deck (from the original react-flashcards app). Each card belongs to a
// category and, for fill-in-the-blank mode, has an example sentence with the term blanked out.
export const flashcards = [
  // Spanish Vocabulary
  {
    id: 'es-1',
    category: 'Spanish Vocabulary',
    term: 'Casa',
    definition: 'House',
    example: 'Mi ___ es muy grande.',
  },
  {
    id: 'es-2',
    category: 'Spanish Vocabulary',
    term: 'Perro',
    definition: 'Dog',
    example: 'El ___ corre en el parque.',
  },
  {
    id: 'es-3',
    category: 'Spanish Vocabulary',
    term: 'Libro',
    definition: 'Book',
    example: 'Estoy leyendo un ___ interesante.',
  },
  {
    id: 'es-4',
    category: 'Spanish Vocabulary',
    term: 'Agua',
    definition: 'Water',
    example: 'Necesito un vaso de ___.',
  },
  {
    id: 'es-5',
    category: 'Spanish Vocabulary',
    term: 'Amigo',
    definition: 'Friend',
    example: 'Él es mi mejor ___.',
  },
  {
    id: 'es-6',
    category: 'Spanish Vocabulary',
    term: 'Escuela',
    definition: 'School',
    example: 'Los niños van a la ___.',
  },

  // Biology
  {
    id: 'bio-1',
    category: 'Biology',
    term: 'Mitochondria',
    definition: "The organelle that generates most of the cell's ATP energy",
    example: 'The ___ is known as the powerhouse of the cell.',
  },
  {
    id: 'bio-2',
    category: 'Biology',
    term: 'Photosynthesis',
    definition: 'The process by which plants convert light into chemical energy',
    example: 'Plants use ___ to produce glucose from sunlight.',
  },
  {
    id: 'bio-3',
    category: 'Biology',
    term: 'Osmosis',
    definition: 'The movement of water across a semipermeable membrane',
    example: 'Water enters the cell through ___.',
  },
  {
    id: 'bio-4',
    category: 'Biology',
    term: 'Enzyme',
    definition: 'A protein that speeds up chemical reactions in the body',
    example: 'This ___ breaks down starch into sugar.',
  },
  {
    id: 'bio-5',
    category: 'Biology',
    term: 'Chromosome',
    definition: 'A thread-like structure of DNA carrying genetic information',
    example: 'Humans have 46 ___s in each cell.',
  },
  {
    id: 'bio-6',
    category: 'Biology',
    term: 'Nucleus',
    definition: "The membrane-bound organelle that contains the cell's DNA",
    example: 'The ___ controls the activities of the cell.',
  },

  // JavaScript
  {
    id: 'js-1',
    category: 'JavaScript',
    term: 'Closure',
    definition: 'A function that remembers variables from its outer scope',
    example: 'A ___ lets an inner function access outer variables.',
  },
  {
    id: 'js-2',
    category: 'JavaScript',
    term: 'Promise',
    definition: 'An object representing the eventual result of an async operation',
    example: 'Use a ___ to handle asynchronous code.',
  },
  {
    id: 'js-3',
    category: 'JavaScript',
    term: 'Hoisting',
    definition: 'Moving variable and function declarations to the top of scope',
    example: 'Due to ___, var declarations are processed first.',
  },
  {
    id: 'js-4',
    category: 'JavaScript',
    term: 'Callback',
    definition: 'A function passed into another function as an argument',
    example: 'The array method calls the ___ for each element.',
  },
  {
    id: 'js-5',
    category: 'JavaScript',
    term: 'Prototype',
    definition: 'The object from which other objects inherit properties',
    example: 'Every function has a ___ property.',
  },
  {
    id: 'js-6',
    category: 'JavaScript',
    term: 'Component',
    definition: 'A reusable, self-contained piece of UI in React',
    example: 'A React ___ returns JSX to describe the UI.',
  },

  // World History
  {
    id: 'hist-1',
    category: 'World History',
    term: 'Renaissance',
    definition: 'A period of European cultural rebirth from the 14th-17th century',
    example: 'The ___ began in Italy in the 14th century.',
  },
  {
    id: 'hist-2',
    category: 'World History',
    term: 'Industrialization',
    definition: 'The development of industries on a large scale',
    example: '___ transformed economies in the 19th century.',
  },
  {
    id: 'hist-3',
    category: 'World History',
    term: 'Colonization',
    definition: 'The act of settling and establishing control over a foreign territory',
    example: 'European ___ reshaped much of the world map.',
  },
  {
    id: 'hist-4',
    category: 'World History',
    term: 'Revolution',
    definition: 'A forcible overthrow of a government or social order',
    example: 'The French ___ began in 1789.',
  },
  {
    id: 'hist-5',
    category: 'World History',
    term: 'Empire',
    definition: 'A group of states or territories under one supreme authority',
    example: 'The Roman ___ spanned three continents.',
  },
  {
    id: 'hist-6',
    category: 'World History',
    term: 'Treaty',
    definition: 'A formally concluded agreement between states',
    example: 'The two nations signed a peace ___.',
  },
]
