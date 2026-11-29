window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.fopp = {
  id: "fopp",
  name: "FOPP",
  shortTag: "4.º ESO · Formación y Orientación Personal y Profesional",
  icon: "🧭",
  color: "#ec4899",
  description: "Autoconocimiento, itinerarios formativos y laborales, derechos/deberes laborales y proyecto vital.",
  topics: [
    {
      id: "orientacion_itinerarios",
      title: "1. Proyecto Personal, Itinerarios y Empleabilidad",
      summary: "Toma de decisiones, competencias clave, Bachillerato, Formación Profesional y mercado laboral.",
      flashcards: [
        {
          concept: "Soft skills / Competencias transversales",
          detail: "Comunicación efectiva, trabajo en equipo, resolución de problemas, adaptabilidad y gestión del tiempo."
        },
        {
          concept: "Formación Profesional (Grado Medio y Superior)",
          detail: "Formación práctica y orientada al empleo con módulos en centros educativos y formación en empresas."
        }
      ],
      questions: [
        {
          q: "Al planificar tu futuro académico y profesional tras 4.º ESO, ¿qué conviene analizar de forma conjunta?",
          options: [
            "Intereses personales, aptitudes, salidas formativas y demanda real",
            "Únicamente lo que elijan los amigos",
            "Improvisar sin conocer los requisitos del itinerario",
            "Evitar cualquier información sobre FP o Bachillerato"
          ],
          answer: 0,
          hint: "Una decisión informada combina autoconocimiento y conocimiento de opciones.",
          explain: "Tomar decisiones vocacionales sólidas implica cruzar intereses y fortalezas con las vías formativas y salidas reales."
        }
      ]
    },
    {
      id: "relaciones_laborales",
      title: "2. Entorno Laboral, Prevención y Derechos Básicos",
      summary: "Nociones esenciales de contrato, salario, jornada, igualdad y prevención de riesgos laborales.",
      flashcards: [
        {
          concept: "Prevención de Riesgos Laborales (PRL)",
          detail: "Conjunto de medidas para evitar accidentes y enfermedades profesionales: evaluar riesgos, formar e informar y aplicar medidas de protección."
        }
      ],
      questions: [
        {
          q: "¿Cuál es el objetivo principal de la Prevención de Riesgos Laborales?",
          options: [
            "Anticiparse y eliminar o reducir los riesgos antes de que ocurra el daño",
            "Repartir multas al final del mes",
            "Sustituir la formación por la improvisación",
            "Actuar solo después de un accidente"
          ],
          answer: 0,
          hint: "Prevenir significa actuar antes de que se produzca el riesgo o daño.",
          explain: "La PRL busca identificar riesgos y evitar o minimizar daños para la salud de las personas trabajadoras."
        }
      ]
    }
  ]
};
