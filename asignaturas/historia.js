window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.historia = {
  id: "historia",
  name: "Historia",
  shortTag: "4.º ESO · Edad Contemporánea",
  icon: "⏳",
  color: "#eab308",
  description: "Revoluciones liberales, imperialismo, Guerras Mundiales, Guerra Fría y España contemporánea.",
  topics: [
    {
      id: "revoluciones_guerras",
      title: "1. Revoluciones Liberales y Conflictos del s. XX",
      summary: "Ilustración, Revolución Francesa, Revolución Industrial, Primera y Segunda Guerra Mundial.",
      flashcards: [
        {
          concept: "Separación de poderes (Montesquieu)",
          detail: "División del poder del Estado en legislativo (hacer leyes), ejecutivo (aplicarlas) y judicial (juzgar) para evitar el absolutismo."
        },
        {
          concept: "Causas de la Primera Guerra Mundial (1914–1918)",
          detail: "Sistema de alianzas (Triple Entente y Triple Alianza), rivalidades imperialistas y coloniales, carrera armamentística y el detonante en Sarajevo."
        }
      ],
      questions: [
        {
          q: "¿En qué año estalló la Revolución Francesa que marcó el inicio de la Edad Contemporánea?",
          options: ["1789", "1812", "1914", "1492"],
          answer: 0,
          hint: "Toma de la Bastilla y Declaración de los Derechos del Hombre y del Ciudadano.",
          explain: "La Revolución Francesa comenzó en 1789."
        },
        {
          q: "¿Qué bloque militar enfrentó inicialmente a Alemania y el Imperio austrohúngaro en 1914?",
          options: ["La Triple Entente", "El Pacto de Varsovia", "La OTAN", "Las potencias del Eje"],
          answer: 0,
          hint: "Integrada entre otros por Francia, Reino Unido y el Imperio ruso.",
          explain: "En la Primera Guerra Mundial, las Potencias Centrales se enfrentaron a la Triple Entente."
        }
      ]
    },
    {
      id: "guerra_fria_espana",
      title: "2. Guerra Fría y Mundo Actual",
      summary: "Bipolaridad EE. UU. y URSS, descolonización, construcción europea y transición democrática.",
      flashcards: [
        {
          concept: "Guerra Fría",
          detail: "Enfrentamiento geopolítico, ideológico, económico y tecnológico entre EE. UU. (bloque capitalista) y la URSS (bloque comunista) sin choque militar directo entre ambos."
        }
      ],
      questions: [
        {
          q: "¿Qué acontecimiento simbolizó en 1989 el fin de la división física de Berlín y el declive del bloque soviético?",
          options: ["La caída del Muro de Berlín", "La crisis de los misiles de Cuba", "El Plan Marshall", "El Tratado de Versalles"],
          answer: 0,
          hint: "Ocurrió en noviembre de 1989.",
          explain: "La caída del Muro de Berlín en noviembre de 1989 es un hito clave del fin de la Guerra Fría."
        }
      ]
    }
  ]
};
