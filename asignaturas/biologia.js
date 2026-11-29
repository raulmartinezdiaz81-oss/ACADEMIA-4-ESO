window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.biologia = {
  id: "biologia",
  name: "Biología",
  shortTag: "4.º ESO · Genética y Evolución",
  icon: "🧬",
  color: "#34d399",
  description: "La célula y división celular, genética mendeliana, ADN y teorías evolutivas.",
  topics: [
    {
      id: "genetica_adn",
      title: "1. Genética Mendeliana y ADN",
      summary: "Alelos dominantes y recesivos, genotipo y fenotipo, cruzamientos y bases nitrogenadas del ADN.",
      flashcards: [
        {
          concept: "Genotipo vs. Fenotipo",
          detail: "Genotipo: conjunto de genes/alelos de un individuo (ej. Aa o aa). Fenotipo: manifestación observable de ese genotipo (y el ambiente)."
        },
        {
          concept: "Emparejamiento de bases en el ADN",
          detail: "Adenina (A) se empareja con Timina (T), y Guanina (G) con Citosina (C). (En ARN, la Timina se sustituye por Uracilo, U)."
        }
      ],
      questions: [
        {
          q: "Si cruzamos dos individuos heterocigotos (Aa × Aa) donde 'A' domina sobre 'a', ¿qué proporción fenotípica se espera?",
          options: ["3 dominantes : 1 recesivo", "100 % dominantes", "1 dominante : 3 recesivos", "2 dominantes : 2 recesivos"],
          answer: 0,
          hint: "El cuadro de Punnett da AA, Aa, Aa y aa.",
          explain: "Tres de los cuatro casos (AA, Aa, Aa) muestran el fenotipo dominante y uno (aa) el recesivo: 3:1."
        },
        {
          q: "En una hebra de ADN, si frente a una Adenina (A) se sitúa su complementaria, ¿cuál es?",
          options: ["Timina (T)", "Uracilo (U)", "Guanina (G)", "Citosina (C)"],
          answer: 0,
          hint: "Recuerda la regla A-T y C-G en el ADN.",
          explain: "En el ADN, la Adenina (A) forma puentes de hidrógeno con la Timina (T)."
        }
      ]
    },
    {
      id: "evolucion_ecologia",
      title: "2. Evolución y Dinámica de Ecosistemas",
      summary: "Selección natural de Darwin, mutaciones, cadenas tróficas y flujos de materia y energía.",
      flashcards: [
        {
          concept: "Selección natural",
          detail: "Los individuos con rasgos mejor adaptados al entorno tienen mayor probabilidad de sobrevivir y dejar descendencia."
        }
      ],
      questions: [
        {
          q: "¿Qué papel cumplen los descomponedores en un ecosistema?",
          options: [
            "Transforman materia orgánica en inorgánica reutilizable",
            "Realizan la fotosíntesis usando luz solar",
            "Son siempre consumidores secundarios",
            "Eliminan el oxígeno de la atmósfera"
          ],
          answer: 0,
          hint: "Hongos y bacterias cierran los ciclos de la materia.",
          explain: "Los descomponedores reciclan la materia orgánica convirtiéndola en sales minerales y nutrientes."
        }
      ]
    }
  ]
};
