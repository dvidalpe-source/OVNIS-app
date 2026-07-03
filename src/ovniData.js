export const timeline = [
  {
    year: '1947',
    title: 'Kenneth Arnold y el platillo volador',
    description: 'El reporte de Arnold populariza la imagen moderna del platillo volador y marca el inicio mediático de la ufología contemporánea.'
  },
  {
    year: '1947',
    title: 'Roswell y el mito del encubrimiento',
    description: 'El caso Roswell se convierte en el emblema mundial de los supuestos secretos militares sobre objetos no identificados.'
  },
  {
    year: '1950–1970',
    title: 'Contactismo y Guerra Fría',
    description: 'Crecen los relatos de contactados, avistamientos masivos, abducciones y programas oficiales de investigación.'
  },
  {
    year: '1980–2000',
    title: 'Pilotos, radares y cultura pop',
    description: 'Los casos militares y aeronáuticos ganan peso, mientras el fenómeno entra de lleno en televisión, cine y literatura.'
  },
  {
    year: '2000–actualidad',
    title: 'De OVNI a UAP',
    description: 'El debate moderno usa el término UAP, fenómenos aéreos no identificados, con mayor presencia de registros militares y audiencias públicas.'
  }
];

export const ufoTypes = [
  { name: 'Platillo volador', symbol: '◉', description: 'Forma circular o discoidal. Es el arquetipo clásico de los años cincuenta.', frequency: 'Clásico' },
  { name: 'Esfera luminosa', symbol: '●', description: 'Bola de luz fija o móvil. Frecuente en reportes nocturnos y videos ciudadanos.', frequency: 'Muy frecuente' },
  { name: 'Triangular', symbol: '△', description: 'Objeto oscuro con luces en los vértices. Asociado a relatos modernos y militares.', frequency: 'Moderno' },
  { name: 'Cilíndrico', symbol: '▭', description: 'Objeto alargado, sin alas visibles. A veces descrito como cigarro o nave nodriza.', frequency: 'Intermedio' },
  { name: 'Tic Tac', symbol: '⬭', description: 'Objeto blanco, ovalado, sin alas ni cola visible. Popular en casos aeronáuticos recientes.', frequency: 'Reciente' },
  { name: 'Orbes múltiples', symbol: '✦', description: 'Grupo de luces que se desplazan o aparecen en formación.', frequency: 'Frecuente' }
];

export const alienTypes = [
  { name: 'Grises', symbol: '👽', description: 'Seres bajos, cabeza grande y ojos oscuros. Son el arquetipo más difundido en abducciones.', frequency: 'Cultura popular' },
  { name: 'Nórdicos', symbol: '✧', description: 'Humanoides altos y luminosos. Muy presentes en relatos de contactismo.', frequency: 'Contactismo' },
  { name: 'Reptilianos', symbol: '◇', description: 'Humanoides de apariencia reptil. Asociados a teorías conspirativas contemporáneas.', frequency: 'Especulativo' },
  { name: 'Insectoides', symbol: '⬢', description: 'Seres con rasgos de insecto. Aparecen en relatos de abducción y ciencia ficción.', frequency: 'Raro' },
  { name: 'Seres de luz', symbol: '☼', description: 'Entidades luminosas o energéticas. Se vinculan a experiencias místicas.', frequency: 'Místico' },
  { name: 'Interdimensionales', symbol: '∞', description: 'Hipótesis de entidades no necesariamente extraterrestres, sino de otra dimensión.', frequency: 'Teórico' }
];

export const cases = [
  {
    id: 'la-joya',
    title: 'Incidente OVNI de La Joya',
    year: '1980',
    location: 'La Joya, Arequipa',
    category: 'Militar',
    ufoType: 'Esfera / objeto brillante',
    encounterType: 'Intercepción aérea',
    status: 'Caso emblemático con testimonio militar',
    coordinates: '-16.42, -71.82',
    evidenceLevel: 4,
    summary: 'El entonces piloto de la Fuerza Aérea del Perú Óscar Santa María Huertas relató una misión de intercepción contra un objeto no identificado. El caso es uno de los más citados de la ufología peruana por involucrar una base aérea, un piloto militar y una persecución en vuelo.',
    explanations: ['Globo u objeto atmosférico', 'Error de identificación', 'Fenómeno no identificado', 'Tecnología no reconocida públicamente'],
    tags: ['Arequipa', 'FAP', 'piloto', 'intercepción'],
    links: [
      { label: 'Buscar video en YouTube', url: 'https://www.youtube.com/results?search_query=caso+ovni+la+joya+oscar+santa+maria', type: 'video' },
      { label: 'Buscar más información', url: 'https://www.google.com/search?q=caso+ovni+la+joya+oscar+santa+maria', type: 'article' }
    ]
  },
  {
    id: 'chilca',
    title: 'Chilca, capital OVNI del Perú',
    year: 'Varios reportes',
    location: 'Chilca, Lima',
    category: 'Turístico',
    ufoType: 'Luces / orbes',
    encounterType: 'Avistamiento civil',
    status: 'Destino ufológico popular',
    coordinates: '-12.52, -76.74',
    evidenceLevel: 2,
    summary: 'Chilca es presentada con frecuencia como un punto de turismo ufológico en Perú. El atractivo combina relatos de luces, desierto, lagunas, mitología local y visitas nocturnas de observación.',
    explanations: ['Luces de vehículos o drones', 'Satélites', 'Fenómenos atmosféricos', 'Construcción turística del mito'],
    tags: ['Lima', 'Chilca', 'turismo', 'luces'],
    links: [
      { label: 'Buscar videos sobre Chilca OVNI', url: 'https://www.youtube.com/results?search_query=chilca+ovni+peru', type: 'video' },
      { label: 'Buscar notas y reportajes', url: 'https://www.google.com/search?q=Chilca+capital+ovni+del+Per%C3%BA', type: 'article' }
    ]
  },
  {
    id: 'marcahuasi',
    title: 'Marcahuasi y los relatos de avistamientos',
    year: 'Varios reportes',
    location: 'Huarochirí, Lima',
    category: 'Místico',
    ufoType: 'Luces / fenómenos nocturnos',
    encounterType: 'Avistamiento y experiencia mística',
    status: 'Lugar asociado a misterio y turismo',
    coordinates: '-11.77, -76.58',
    evidenceLevel: 2,
    summary: 'La meseta de Marcahuasi es conocida por formaciones pétreas, relatos místicos y supuestos avistamientos. Es un punto ideal para una sección de turismo, caminatas y observación nocturna.',
    explanations: ['Astros o satélites', 'Ilusiones ópticas', 'Narrativa mística local', 'Fenómenos atmosféricos'],
    tags: ['Marcahuasi', 'Huarochirí', 'misticismo', 'turismo'],
    links: [
      { label: 'Buscar videos sobre Marcahuasi OVNI', url: 'https://www.youtube.com/results?search_query=marcahuasi+ovni', type: 'video' },
      { label: 'Buscar más información', url: 'https://www.google.com/search?q=Marcahuasi+OVNI+Per%C3%BA', type: 'article' }
    ]
  },
  {
    id: 'chulucanas',
    title: 'Luces de Chulucanas',
    year: 'Varios reportes',
    location: 'Chulucanas, Piura',
    category: 'Avistamiento civil',
    ufoType: 'Orbes luminosos',
    encounterType: 'Avistamiento nocturno',
    status: 'Caso recurrente en relatos ufológicos peruanos',
    coordinates: '-5.09, -80.16',
    evidenceLevel: 2,
    summary: 'Chulucanas suele mencionarse en la ufología peruana por relatos de luces y avistamientos nocturnos. Puede funcionar como ficha de archivo con testimonios, videos y análisis escéptico.',
    explanations: ['Luces lejanas', 'Drones', 'Fenómenos astronómicos', 'Errores de perspectiva'],
    tags: ['Piura', 'Chulucanas', 'luces', 'avistamiento'],
    links: [
      { label: 'Buscar videos sobre Chulucanas OVNI', url: 'https://www.youtube.com/results?search_query=chulucanas+ovni', type: 'video' },
      { label: 'Buscar más información', url: 'https://www.google.com/search?q=Chulucanas+OVNI', type: 'article' }
    ]
  },
  {
    id: 'donato-cervantes',
    title: 'Donato Cervantes y el contactismo peruano',
    year: 'Siglo XX',
    location: 'Perú',
    category: 'Contactismo',
    ufoType: 'Relato de contacto',
    encounterType: 'Contactismo / experiencia personal',
    status: 'Relato cultural y ufológico',
    coordinates: 'Sin ubicación única',
    evidenceLevel: 1,
    summary: 'Donato Cervantes forma parte del imaginario contactista peruano. La ficha puede abordar el relato como fenómeno cultural, espiritual y mediático, sin presentarlo como hecho comprobado.',
    explanations: ['Relato espiritual', 'Experiencia subjetiva', 'Construcción cultural del contactismo', 'Fenómeno mediático'],
    tags: ['contactismo', 'Perú', 'testimonio', 'cultura OVNI'],
    links: [
      { label: 'Buscar videos sobre Donato Cervantes', url: 'https://www.youtube.com/results?search_query=Donato+Cervantes+ovni', type: 'video' },
      { label: 'Buscar más información', url: 'https://www.google.com/search?q=Donato+Cervantes+OVNI', type: 'article' }
    ]
  }
];
