export type CefrLevel = 'A2' | 'B1' | 'B2';

export interface Flashcard {
  id: string;
  word: string;
  phonetic: string;
  translation: string;
  example: string;
  exampleTranslation: string;
  level: CefrLevel;
  category: 'Daily Life' | 'Work & Tech' | 'Phrasal Verbs' | 'Travel';
}

export const VOCABULARY_DECK: Flashcard[] = [
  {
    id: 'a2-commute',
    word: 'commute',
    phonetic: '/kəˈmjuːt/',
    translation: 'desplazarse al trabajo (trayecto diario)',
    example: 'My daily commute takes about thirty minutes by train.',
    exampleTranslation: 'Mi trayecto diario al trabajo toma unos treinta minutos en tren.',
    level: 'A2',
    category: 'Daily Life',
  },
  {
    id: 'a2-figure-out',
    word: 'figure out',
    phonetic: '/ˈfɪɡjər aʊt/',
    translation: 'descubrir, resolver, entender',
    example: 'We need to figure out why the deployment failed.',
    exampleTranslation: 'Necesitamos descubrir por qué falló el despliegue.',
    level: 'A2',
    category: 'Phrasal Verbs',
  },
  {
    id: 'a2-reliable',
    word: 'reliable',
    phonetic: '/rɪˈlaɪəbl/',
    translation: 'confiable, fiable',
    example: 'Automated tests make every release much more reliable.',
    exampleTranslation: 'Las pruebas automatizadas hacen que cada lanzamiento sea mucho más confiable.',
    level: 'A2',
    category: 'Work & Tech',
  },
  {
    id: 'b1-trade-off',
    word: 'trade-off',
    phonetic: '/ˈtreɪd.ɒf/',
    translation: 'compromiso, equilibrio entre ventajas y desventajas',
    example: 'Choosing a simpler architecture was a smart trade-off.',
    exampleTranslation: 'Elegir una arquitectura más simple fue un equilibrio inteligente.',
    level: 'B1',
    category: 'Work & Tech',
  },
  {
    id: 'b1-catch-up',
    word: 'catch up',
    phonetic: '/kætʃ ʌp/',
    translation: 'ponerse al día',
    example: 'Let us catch up tomorrow morning to review the pull request.',
    exampleTranslation: 'Pongámonos al día mañana por la mañana para revisar el pull request.',
    level: 'B1',
    category: 'Phrasal Verbs',
  },
  {
    id: 'b1-smoothly',
    word: 'smoothly',
    phonetic: '/ˈsmuːðli/',
    translation: 'sin contratiempos, fluidamente',
    example: 'Everything went smoothly during the migration to production.',
    exampleTranslation: 'Todo salió sin contratiempos durante la migración a producción.',
    level: 'B1',
    category: 'Daily Life',
  },
  {
    id: 'b2-bottleneck',
    word: 'bottleneck',
    phonetic: '/ˈbɒtl.nek/',
    translation: 'cuello de botella',
    example: 'Manual code reviews became the main bottleneck in our pipeline.',
    exampleTranslation: 'Las revisiones manuales de código se convirtieron en el principal cuello de botella de nuestro pipeline.',
    level: 'B2',
    category: 'Work & Tech',
  },
  {
    id: 'b2-rule-out',
    word: 'rule out',
    phonetic: '/ruːl aʊt/',
    translation: 'descartar (una posibilidad)',
    example: 'We ran git bisect to rule out recent configuration changes.',
    exampleTranslation: 'Ejecutamos git bisect para descartar cambios recientes de configuración.',
    level: 'B2',
    category: 'Phrasal Verbs',
  },
  {
    id: 'b2-thorough',
    word: 'thorough',
    phonetic: '/ˈθʌr.ə/',
    translation: 'minucioso, exhaustivo',
    example: 'Always do a thorough check of your passport before flying.',
    exampleTranslation: 'Haz siempre una revisión minuciosa de tu pasaporte antes de volar.',
    level: 'B2',
    category: 'Travel',
  },
  {
    id: 'a2-itinerary',
    word: 'itinerary',
    phonetic: '/aɪˈtɪn.ər.ər.i/',
    translation: 'itinerario de viaje',
    example: 'We shared the trip itinerary with everyone in the group.',
    exampleTranslation: 'Compartimos el itinerario del viaje con todos en el grupo.',
    level: 'A2',
    category: 'Travel',
  },
  {
    id: 'b1-layover',
    word: 'layover',
    phonetic: '/ˈleɪ.əʊ.vər/',
    translation: 'escala (entre vuelos)',
    example: 'Our flight to London has a three-hour layover in Madrid.',
    exampleTranslation: 'Nuestro vuelo a Londres tiene una escala de tres horas en Madrid.',
    level: 'B1',
    category: 'Travel',
  },
];
