window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.lengua = {
  id: "lengua",
  name: "Lengua y Literatura",
  shortTag: "4.º ESO · Sintaxis y Literatura",
  icon: "✍️",
  color: "#a855f7",
  description: "Oración compuesta, funciones sintácticas, normativa ortográfica y corrientes literarias.",
  topics: [
    {
      id: "sintaxis_compuesta",
      title: "1. Sintaxis: Coordinación y Yuxtaposición",
      summary: "Diferenciar oraciones simples y compuestas, nexos coordinantes (copulativos, adversativos, disyuntivos) y yuxtaposición.",
      flashcards: [
        {
          concept: "Oraciones coordinadas adversativas",
          detail: "Expresan oposición o corrección entre proposiciones. Nexos habituales: pero, sino, sin embargo, aunque (cuando equivale a 'pero')."
        },
        {
          concept: "Oraciones yuxtapuestas",
          detail: "Se unen sin nexo explícito mediante signos de puntuación: coma, punto y coma o dos puntos."
        }
      ],
      questions: [
        {
          q: "¿Qué tipo de coordinación aparece en: 'Estudiaste mucho, pero olvidaste repasar el mapa'?",
          options: ["Coordinada adversativa", "Coordinada disyuntiva", "Coordinada copulativa", "Yuxtapuesta"],
          answer: 0,
          hint: "Fíjate en el nexo 'pero', que introduce un contraste.",
          explain: "El nexo 'pero' une dos proposiciones con sentido adversativo (oposición)."
        },
        {
          q: "Identifica la oración con coordinación disyuntiva:",
          options: ["¿Vienes al cine o te quedas en casa?", "Llegó tarde, así que corrió.", "Ni come ni deja comer.", "Llueve; cierra la ventana."],
          answer: 0,
          hint: "Busca una alternativa entre opciones ('o', 'u').",
          explain: "'¿Vienes al cine o te quedas en casa?' plantea una elección mediante 'o'."
        }
      ]
    },
    {
      id: "literatura_siglos",
      title: "2. Literatura: Del Romanticismo al Siglo XX",
      summary: "Romanticismo, Realismo, Modernismo, Generación del 98 y Generación del 27.",
      flashcards: [
        {
          concept: "Generación del 27",
          detail: "Poetas que combinaron tradición popular y vanguardia (Federico García Lorca, Rafael Alberti, Pedro Salinas, Jorge Guillén, Luis Cernuda)."
        },
        {
          concept: "Realismo (s. XIX)",
          detail: "Observación detallada de la sociedad contemporánea, narrador omnisciente y estilo preciso (Benito Pérez Galdós, Leopoldo Alas 'Clarín')."
        }
      ],
      questions: [
        {
          q: "¿Cuál de estos autores pertenece a la Generación del 27?",
          options: ["Federico García Lorca", "Benito Pérez Galdós", "José de Espronceda", "Garcilaso de la Vega"],
          answer: 0,
          hint: "Autor de 'Romancero gitano' y 'La casa de Bernarda Alba'.",
          explain: "Federico García Lorca es una figura central de la Generación del 27."
        }
      ]
    }
  ]
};
