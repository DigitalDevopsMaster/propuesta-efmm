/* ============================================================
   CONTENIDO · ES / FR / EN
   Basado en el sitio anterior (escuelafrancomid.com, archivado
   en junio de 2025): misión, ciclos, admisiones, equipo y blog.
   Correcciones: erratas del original («adquerir», «regiononales»,
   «EFFM») y la versión /fr/, que estaba en español.
   ============================================================ */
import type { Texto } from "./idiomas";

/* ---------- Pilares del modelo ---------- */
export const PILARES: { icono: string; t: Texto; d: Texto }[] = [
  {
    icono: "libro",
    t: { es: "Programa oficial francés", fr: "Programmes officiels français", en: "Official French curriculum" },
    d: {
      es: "Seguimos los programas del Ministerio de Educación de Francia: mismos contenidos y evaluaciones que en Francia.",
      fr: "Nous suivons les programmes du ministère de l’Éducation nationale : mêmes contenus et mêmes évaluations qu’en France.",
      en: "We follow the French Ministry of Education programmes: the same content and assessments as in France.",
    },
  },
  {
    icono: "globo",
    t: { es: "Tres idiomas", fr: "Trois langues", en: "Three languages" },
    d: {
      es: "Las clases se imparten en francés, con español e inglés en el plan de estudios desde los primeros años.",
      fr: "L’enseignement se fait en français, avec l’espagnol et l’anglais au programme dès les premières années.",
      en: "Classes are taught in French, with Spanish and English in the curriculum from the early years.",
    },
  },
  {
    icono: "diploma",
    t: { es: "Diplomas franceses", fr: "Diplômes français", en: "French diplomas" },
    d: {
      es: "Brevet al terminar la secundaria y Baccalauréat al terminar la preparatoria, reconocidos en Europa y América.",
      fr: "Le brevet en fin de collège et le baccalauréat en fin de lycée, reconnus en Europe et en Amérique.",
      en: "The Brevet at the end of middle school and the Baccalauréat at the end of high school, recognised in Europe and the Americas.",
    },
  },
  {
    icono: "personas",
    t: { es: "Grupos reducidos", fr: "Petits effectifs", en: "Small classes" },
    d: {
      es: "Pedagogía personalizada bajo una premisa: todos los niños son capaces de aprender.",
      fr: "Une pédagogie personnalisée fondée sur un principe : tous les enfants sont capables d’apprendre.",
      en: "Personalised teaching built on one belief: every child is able to learn.",
    },
  },
];

/* ---------- Ciclos (sistema francés ↔ sistema mexicano) ---------- */
export interface Ciclo {
  id: string;
  n: Texto;
  nombre: Texto;
  frances: string;
  edades: Texto;
  grados: { fr: string; mx: Texto }[];
  texto: Texto;
  areas: Texto[];
  diploma?: Texto;
}
const g = (fr: string, es: string, frx: string, en: string) => ({ fr, mx: { es, fr: frx, en } });

export const CICLOS: Ciclo[] = [
  {
    id: "maternelle",
    n: { es: "Ciclo 1", fr: "Cycle 1", en: "Cycle 1" },
    nombre: { es: "Preescolar", fr: "École maternelle", en: "Preschool" },
    frances: "École maternelle",
    edades: { es: "3 a 5 años", fr: "3 à 5 ans", en: "Ages 3–5" },
    grados: [g("PS", "1.º de preescolar", "1re année de preescolar", "Pre-K 1"), g("MS", "2.º de preescolar", "2e année de preescolar", "Pre-K 2"), g("GS", "3.º de preescolar", "3e année de preescolar", "Kindergarten")],
    texto: {
      es: "Una etapa amable en la que el niño aprende a ir a la escuela para aprender. Por medio del juego, la acción y la experiencia, gana confianza en su capacidad para pensar y actuar.",
      fr: "Une école bienveillante où l’enfant apprend à aller à l’école pour apprendre. Par le jeu, l’action et l’expérience sensible, il prend confiance en sa capacité à penser et à agir.",
      en: "A gentle first stage where children learn to go to school in order to learn. Through play, action and hands-on experience they gain confidence in their ability to think and act.",
    },
    areas: [
      { es: "Lenguaje en todas sus dimensiones", fr: "Mobiliser le langage dans toutes ses dimensions", en: "Language in all its forms" },
      { es: "Actividad física", fr: "Agir à travers l’activité physique", en: "Physical activity" },
      { es: "Actividades artísticas", fr: "Agir à travers les activités artistiques", en: "Arts" },
      { es: "Primeras herramientas matemáticas", fr: "Premiers outils mathématiques", en: "First maths tools" },
      { es: "Explorar el mundo", fr: "Explorer le monde", en: "Exploring the world" },
    ],
  },
  {
    id: "cycle2",
    n: { es: "Ciclo 2", fr: "Cycle 2", en: "Cycle 2" },
    nombre: { es: "Primaria 1", fr: "Apprentissages fondamentaux", en: "Primary 1" },
    frances: "Cycle des apprentissages fondamentaux",
    edades: { es: "6 a 8 años", fr: "6 à 8 ans", en: "Ages 6–8" },
    grados: [g("CP", "1.º de primaria", "1re année de primaria", "Grade 1"), g("CE1", "2.º de primaria", "2e année de primaria", "Grade 2"), g("CE2", "3.º de primaria", "3e année de primaria", "Grade 3")],
    texto: {
      es: "El ciclo de los aprendizajes fundamentales: leer, hablar, escribir y contar. Un maestro titular da las clases en francés, con maestros de español, educación física y artes plásticas.",
      fr: "Le cycle des apprentissages fondamentaux : lire, parler, écrire, compter. Un enseignant titulaire fait classe en français, avec des enseignants d’espagnol, d’EPS et d’arts plastiques.",
      en: "The foundation cycle: reading, speaking, writing and arithmetic. A homeroom teacher teaches in French, with Spanish, PE and art teachers.",
    },
    areas: [
      { es: "Lenguaje oral y escrito", fr: "Langage oral et écrit", en: "Speaking and writing" },
      { es: "Lectura y comprensión", fr: "Lecture et compréhension", en: "Reading comprehension" },
      { es: "Matemáticas", fr: "Mathématiques", en: "Mathematics" },
      { es: "Lenguas extranjeras", fr: "Langues vivantes", en: "Foreign languages" },
      { es: "Explorar el mundo", fr: "Questionner le monde", en: "Exploring the world" },
    ],
  },
  {
    id: "cycle3",
    n: { es: "Ciclo 3", fr: "Cycle 3", en: "Cycle 3" },
    nombre: { es: "Primaria 2", fr: "Consolidation", en: "Primary 2" },
    frances: "Cycle de consolidation",
    edades: { es: "9 a 11 años", fr: "9 à 11 ans", en: "Ages 9–11" },
    grados: [g("CM1", "4.º de primaria", "4e année de primaria", "Grade 4"), g("CM2", "5.º de primaria", "5e année de primaria", "Grade 5"), g("6e", "6.º de primaria", "6e année de primaria", "Grade 6")],
    texto: {
      es: "El ciclo de profundización: los alumnos consolidan lo aprendido, ganan autonomía y se preparan para la secundaria.",
      fr: "Le cycle de consolidation : les élèves consolident leurs acquis, gagnent en autonomie et se préparent au collège.",
      en: "The consolidation cycle: students strengthen what they have learned, become more independent and get ready for middle school.",
    },
    areas: [
      { es: "Gramática, ortografía y léxico", fr: "Étude de la langue", en: "Grammar, spelling and vocabulary" },
      { es: "Ciencias y tecnología", fr: "Sciences et technologie", en: "Science and technology" },
      { es: "Historia y geografía", fr: "Histoire et géographie", en: "History and geography" },
      { es: "Educación moral y cívica", fr: "Enseignement moral et civique", en: "Civic and moral education" },
      { es: "Música y artes", fr: "Éducation musicale et arts", en: "Music and arts" },
    ],
  },
  {
    id: "college",
    n: { es: "Ciclo 4", fr: "Cycle 4", en: "Cycle 4" },
    nombre: { es: "Secundaria", fr: "Collège", en: "Middle school" },
    frances: "Collège · cycle des approfondissements",
    edades: { es: "12 a 14 años", fr: "12 à 14 ans", en: "Ages 12–14" },
    grados: [g("5e", "1.º de secundaria", "1re année de secundaria", "Grade 7"), g("4e", "2.º de secundaria", "2e année de secundaria", "Grade 8"), g("3e", "3.º de secundaria", "3e année de secundaria", "Grade 9")],
    texto: {
      es: "Educación bicultural: tres idiomas, respeto a la pluralidad, hábitos democráticos y formación de alumnos autónomos y responsables.",
      fr: "Une éducation biculturelle : trois langues, respect de la pluralité, habitudes démocratiques et formation d’élèves autonomes et responsables.",
      en: "A bicultural education: three languages, respect for diversity, democratic habits and independent, responsible students.",
    },
    areas: [
      { es: "Francés, español e inglés", fr: "Français, espagnol et anglais", en: "French, Spanish and English" },
      { es: "Matemáticas y ciencias", fr: "Mathématiques et sciences", en: "Maths and science" },
      { es: "Historia, geografía y educación cívica", fr: "Histoire-géographie et EMC", en: "History, geography and civics" },
      { es: "Artes y educación física", fr: "Arts et EPS", en: "Arts and PE" },
    ],
    diploma: { es: "Diplôme national du brevet al terminar 3e", fr: "Diplôme national du brevet en fin de 3e", en: "Diplôme national du brevet at the end of 3e" },
  },
  {
    id: "lycee",
    n: { es: "Lycée", fr: "Lycée", en: "Lycée" },
    nombre: { es: "Preparatoria", fr: "Lycée général", en: "High school" },
    frances: "Lycée général",
    edades: { es: "15 a 17 años", fr: "15 à 17 ans", en: "Ages 15–17" },
    grados: [g("2de", "1.º de preparatoria", "1re année de preparatoria", "Grade 10"), g("1re", "2.º de preparatoria", "2e année de preparatoria", "Grade 11"), g("Tle", "3.º de preparatoria", "3e année de preparatoria", "Grade 12")],
    texto: {
      es: "Al terminar, los alumnos pueden continuar en el Liceo Franco Mexicano, en escuelas de Francia o de la red AEFE, o integrarse a cualquier escuela del sistema mexicano.",
      fr: "À l’issue du lycée, les élèves peuvent poursuivre au Lycée franco-mexicain, en France, dans le réseau AEFE ou intégrer tout établissement du système mexicain.",
      en: "Graduates can continue at the Lycée Franco-Mexicain, in France or in the AEFE network, or join any school in the Mexican system.",
    },
    areas: [
      { es: "Tronco común y especialidades", fr: "Tronc commun et spécialités", en: "Core subjects and specialities" },
      { es: "Filosofía", fr: "Philosophie", en: "Philosophy" },
      { es: "Gran oral", fr: "Grand oral", en: "Grand oral exam" },
    ],
    diploma: { es: "Baccalauréat al terminar Terminale", fr: "Baccalauréat en fin de terminale", en: "Baccalauréat at the end of Terminale" },
  },
];

/* ---------- Admisiones (del protocolo del sitio anterior) ---------- */
export const PASOS_ADMISION: { t: Texto; d: Texto }[] = [
  {
    t: { es: "Visita a la escuela", fr: "Visite de l’école", en: "School visit" },
    d: {
      es: "Les explicamos el sistema francés, los horarios, los proyectos y las equivalencias de grado con el sistema mexicano.",
      fr: "Nous vous présentons le système français, les horaires, les projets et les équivalences de niveau avec le système mexicain.",
      en: "We explain the French system, timetables, projects and how grades map to the Mexican system.",
    },
  },
  {
    t: { es: "Entrevista con la familia", fr: "Entretien avec la famille", en: "Family interview" },
    d: {
      es: "Conversamos sobre el proyecto educativo de la familia y su interés en la educación francesa.",
      fr: "Nous échangeons sur le projet éducatif de la famille et son intérêt pour l’enseignement français.",
      en: "We talk about your family’s educational plans and interest in a French education.",
    },
  },
  {
    t: { es: "Evaluación según el nivel", fr: "Évaluation selon le niveau", en: "Level-appropriate assessment" },
    d: {
      es: "Preescolar: entrevista breve sobre lenguaje y motricidad. Primaria: diagnóstico de francés y matemáticas. Secundaria: español, matemáticas e inglés, más una entrevista.",
      fr: "Maternelle : bref entretien sur le langage et la motricité. Élémentaire : évaluation diagnostique en français et en mathématiques. Collège : espagnol, mathématiques et anglais, et un entretien.",
      en: "Preschool: a short conversation about language and motor skills. Primary: a French and maths diagnostic. Middle school: Spanish, maths and English, plus an interview.",
    },
  },
  {
    t: { es: "Resolución e inducción", fr: "Décision et accueil", en: "Decision and induction" },
    d: {
      es: "La dirección comunica la resolución. Quien llega por primera vez al sistema francés toma un curso de inducción en verano: una semana en preescolar, tres en primaria.",
      fr: "La direction communique sa décision. Les nouveaux élèves suivent un stage d’accueil l’été : une semaine en maternelle, trois en élémentaire.",
      en: "The school shares its decision. Students new to the French system take a summer induction course: one week in preschool, three in primary.",
    },
  },
];

/* ---------- Equipo (fotos y semblanzas del sitio anterior) ---------- */
export const EQUIPO: { nombre: string; foto: string; rol: Texto; bio: Texto }[] = [
  {
    nombre: "Fanny Llaneza", foto: "fanny",
    rol: { es: "Profesora de francés", fr: "Professeure de français", en: "French teacher" },
    bio: {
      es: "Originaria de Borgoña. Licenciatura y maestría en Lenguas Extranjeras; vivió en España, Inglaterra y México. Enseña francés desde 2011.",
      fr: "Originaire de Bourgogne. Licence et master en langues étrangères ; elle a vécu en Espagne, en Angleterre et au Mexique. Elle enseigne le français depuis 2011.",
      en: "From Burgundy. BA and MA in Foreign Languages; has lived in Spain, England and Mexico. Teaching French since 2011.",
    },
  },
  {
    nombre: "Charlène Le Diagon", foto: "charlene",
    rol: { es: "Profesora", fr: "Professeure", en: "Teacher" },
    bio: {
      es: "Dejó Bretaña en 2008 para ser asistente de francés en Chiapas, donde descubrió su vocación. Maestría en Francia y docencia en Perú y Colombia.",
      fr: "Elle quitte la Bretagne en 2008 comme assistante de français au Chiapas, où elle découvre sa vocation. Master en France, puis enseignement au Pérou et en Colombie.",
      en: "Left Brittany in 2008 to be a French language assistant in Chiapas, where she found her calling. MA in France, then taught in Peru and Colombia.",
    },
  },
  {
    nombre: "Céline Maria", foto: "celine",
    rol: { es: "Profesora de francés lengua extranjera", fr: "Professeure de FLE", en: "French as a foreign language teacher" },
    bio: {
      es: "De Île-de-France. Licenciatura en Lenguas, Literaturas y Civilizaciones Extranjeras (español y portugués), especializada en francés como lengua extranjera.",
      fr: "Originaire d’Île-de-France. Licence LLCER espagnol et portugais, spécialisée en français langue étrangère.",
      en: "From Île-de-France. Degree in Foreign Languages, Literatures and Cultures (Spanish and Portuguese), specialised in French as a foreign language.",
    },
  },
  {
    nombre: "Léo Vaillon", foto: "leo",
    rol: { es: "Tutor de secundaria y preparatoria", fr: "Tuteur collège et lycée", en: "Middle and high school tutor" },
    bio: {
      es: "Nació en Grenoble. Ingeniero en seguridad, calidad y medio ambiente, con experiencia como tutor de secundaria y preparatoria. Llegó a Mérida en 2022.",
      fr: "Né à Grenoble. Ingénieur QHSE, il a toujours accompagné des élèves de collège et de lycée. Arrivé à Mérida en 2022.",
      en: "Born in Grenoble. Engineer in safety, quality and environment, with experience tutoring middle and high school students. Arrived in Mérida in 2022.",
    },
  },
];

export const FUNDADORES = ["Alexandre Guillochon", "Olivier Tibi", "Diana Antochin", "Philippe Caisson", "Martine Bordi", "Jean-Louis Lejeune"];

/* ---------- Noticias (del blog anterior; fotos sin menores) ---------- */
export const NOTICIAS: { foto: string; fecha: string; cat: Texto; t: Texto; d: Texto }[] = [
  {
    foto: "museo-900", fecha: "2025-03",
    cat: { es: "Salida pedagógica", fr: "Sortie pédagogique", en: "Field trip" },
    t: { es: "Visita al Museo del Meteorito", fr: "Visite du musée de la Météorite", en: "Visit to the Meteorite Museum" },
    d: {
      es: "Los alumnos recorrieron la historia del impacto de Chicxulub y la vida antes y después de los dinosaurios.",
      fr: "Les élèves ont découvert l’histoire de l’impact de Chicxulub et la vie avant et après les dinosaures.",
      en: "Students explored the story of the Chicxulub impact and life before and after the dinosaurs.",
    },
  },
  {
    foto: "navidad-900", fecha: "2024-12",
    cat: { es: "Vida escolar", fr: "Vie scolaire", en: "School life" },
    t: { es: "Posada de Noël", fr: "Posada de Noël", en: "Christmas posada" },
    d: {
      es: "Toda la comunidad educativa celebró la Navidad mezclando las tradiciones de Francia y de México.",
      fr: "Toute la communauté éducative a fêté Noël en mêlant les traditions françaises et mexicaines.",
      en: "The whole school community celebrated Christmas, mixing French and Mexican traditions.",
    },
  },
  {
    foto: "patio-600", fecha: "2023-09",
    cat: { es: "Nuestra escuela", fr: "Notre école", en: "Our school" },
    t: { es: "Primer día en la nueva sede de Kanasín", fr: "Premier jour sur le nouveau site de Kanasín", en: "First day at our new Kanasín campus" },
    d: {
      es: "Iniciamos el ciclo 2023-2024 en un espacio más amplio, moderno y acogedor.",
      fr: "Nous avons commencé l’année 2023-2024 dans des locaux plus grands, modernes et accueillants.",
      en: "We began the 2023-2024 school year in a larger, modern and welcoming space.",
    },
  },
];

/* ---------- Calendario bicultural (tema Mérida) ---------- */
export const CALENDARIO: { fecha: Texto; francia: Texto; mexico: Texto; d: Texto }[] = [
  {
    fecha: { es: "6 de enero", fr: "6 janvier", en: "6 January" },
    francia: { es: "Galette des rois", fr: "Galette des rois", en: "Galette des rois" },
    mexico: { es: "Rosca de Reyes", fr: "Rosca de Reyes", en: "Rosca de Reyes" },
    d: { es: "Dos roscas y una sorpresa escondida: la fève y el muñequito.", fr: "Deux gâteaux, une surprise cachée : la fève et le petit Jésus.", en: "Two cakes, one hidden surprise: the fève and the tiny figurine." },
  },
  {
    fecha: { es: "2 de febrero", fr: "2 février", en: "2 February" },
    francia: { es: "Chandeleur", fr: "Chandeleur", en: "Chandeleur" },
    mexico: { es: "Día de la Candelaria", fr: "Día de la Candelaria", en: "Candlemas" },
    d: { es: "Crepas en Francia, tamales en México: el mismo día.", fr: "Des crêpes en France, des tamales au Mexique : le même jour.", en: "Crêpes in France, tamales in Mexico, on the very same day." },
  },
  {
    fecha: { es: "21 de junio", fr: "21 juin", en: "21 June" },
    francia: { es: "Fête de la musique", fr: "Fête de la musique", en: "Fête de la musique" },
    mexico: { es: "Jarana y trova yucateca", fr: "Jarana et trova yucatèques", en: "Yucatecan jarana and trova" },
    d: { es: "El día más largo del año se celebra con música en el patio.", fr: "Le jour le plus long se fête en musique dans la cour.", en: "The longest day of the year is celebrated with music in the courtyard." },
  },
  {
    fecha: { es: "1 y 2 de noviembre", fr: "1er et 2 novembre", en: "1–2 November" },
    francia: { es: "Toussaint", fr: "Toussaint", en: "Toussaint" },
    mexico: { es: "Hanal Pixán", fr: "Hanal Pixán", en: "Hanal Pixán" },
    d: { es: "El altar maya y el recuerdo francés de los nuestros.", fr: "L’autel maya et le souvenir français de nos proches.", en: "The Mayan altar and the French way of remembering loved ones." },
  },
];

/* ---------- Preguntas frecuentes ---------- */
export const FAQ: { p: Texto; r: Texto; dato?: "validez" | "colegiatura" | "horarioClases" }[] = [
  {
    p: { es: "¿Mi hijo necesita hablar francés para entrar?", fr: "Mon enfant doit-il parler français pour être admis ?", en: "Does my child need to speak French to join?" },
    r: {
      es: "En preescolar no: el francés se aprende jugando. En primaria hacemos un diagnóstico y, si llega por primera vez al sistema francés, toma un curso de inducción de tres semanas en verano. Si hace falta, armamos un proyecto personalizado de apoyo (PPRE).",
      fr: "En maternelle, non : le français s’apprend en jouant. En élémentaire, nous faisons une évaluation diagnostique et les nouveaux élèves suivent un stage d’accueil de trois semaines l’été. Si besoin, nous mettons en place un PPRE.",
      en: "Not in preschool: children pick up French through play. In primary we run a diagnostic, and students new to the French system take a three-week summer induction course. If needed, we set up a personalised support plan (PPRE).",
    },
  },
  {
    p: { es: "¿Los estudios tienen validez en México?", fr: "Les études sont-elles reconnues au Mexique ?", en: "Are the studies recognised in Mexico?" },
    r: {
      es: "Los alumnos pueden continuar en el Liceo Franco Mexicano, en Francia, en la red AEFE o integrarse a cualquier escuela del sistema mexicano. Reconocimiento oficial:",
      fr: "Les élèves peuvent poursuivre au Lycée franco-mexicain, en France, dans le réseau AEFE ou rejoindre le système mexicain. Reconnaissance officielle :",
      en: "Students can continue at the Lycée Franco-Mexicain, in France, in the AEFE network or join the Mexican system. Official recognition:",
    },
    dato: "validez",
  },
  {
    p: { es: "¿Qué idiomas aprenden?", fr: "Quelles langues apprennent-ils ?", en: "Which languages do students learn?" },
    r: {
      es: "Francés, que es la lengua de enseñanza, español e inglés.",
      fr: "Le français, langue d’enseignement, l’espagnol et l’anglais.",
      en: "French, the language of instruction, plus Spanish and English.",
    },
  },
  {
    p: { es: "¿Cuál es el horario de clases?", fr: "Quels sont les horaires de cours ?", en: "What are the school hours?" },
    r: { es: "Horario por nivel:", fr: "Horaires selon le niveau :", en: "Hours by level:" },
    dato: "horarioClases",
  },
  {
    p: { es: "¿Cuánto cuesta la colegiatura?", fr: "Quels sont les frais de scolarité ?", en: "How much is tuition?" },
    r: { es: "Colegiatura mensual:", fr: "Frais mensuels :", en: "Monthly tuition:" },
    dato: "colegiatura",
  },
];

/* ---------- Portal de familias (datos de EJEMPLO, Plan 3) ---------- */
export const PORTAL = {
  familia: "Familia Martin Pérez",
  hijos: [
    { nombre: "Camille", grado: { es: "CE1 · 2.º de primaria", fr: "CE1", en: "CE1 · Grade 2" }, iniciales: "CM" },
    { nombre: "Mateo", grado: { es: "GS · 3.º de preescolar", fr: "Grande section", en: "GS · Kindergarten" }, iniciales: "MM" },
  ],
  avisos: [
    {
      fecha: { es: "28 nov", fr: "28 nov.", en: "28 Nov" },
      t: { es: "Circular: festival de Noël el 18 de diciembre", fr: "Circulaire : fête de Noël le 18 décembre", en: "Notice: Christmas show on 18 December" },
      leido: false,
    },
    {
      fecha: { es: "21 nov", fr: "21 nov.", en: "21 Nov" },
      t: { es: "Boletas del primer trimestre disponibles", fr: "Bulletins du premier trimestre disponibles", en: "First-term report cards available" },
      leido: true,
    },
    {
      fecha: { es: "14 nov", fr: "14 nov.", en: "14 Nov" },
      t: { es: "Autorización para la salida al cenote", fr: "Autorisation pour la sortie au cenote", en: "Permission slip: cenote trip" },
      leido: true,
    },
  ],
  agenda: [
    { dia: "18", mes: { es: "dic", fr: "déc.", en: "Dec" }, t: { es: "Festival de Noël", fr: "Fête de Noël", en: "Christmas show" } },
    { dia: "19", mes: { es: "dic", fr: "déc.", en: "Dec" }, t: { es: "Inicio de vacaciones", fr: "Début des vacances", en: "Holidays begin" } },
    { dia: "6", mes: { es: "ene", fr: "janv.", en: "Jan" }, t: { es: "Galette des rois en clase", fr: "Galette des rois en classe", en: "Galette des rois in class" } },
  ],
};
