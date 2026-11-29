window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.valenciano = {
  id: "valenciano",
  name: "Valencià",
  shortTag: "4.º ESO · Llengua i Literatura",
  icon: "🏛️",
  color: "#f97316",
  description: "Pronoms febles, preposicions i verbs clau, ortografia apostrofació i literatura valenciana.",
  topics: [
    {
      id: "pronoms_febles",
      title: "1. Els pronoms febles (em, et, es, li, els, ho, en, hi)",
      summary: "Funció i posició dels pronoms febles en valencià estàndard i evitació de calcs del castellà.",
      flashcards: [
        {
          concept: "Complement directe vs. Indirecte",
          detail: "En 3a persona: el/la/els/les són CD; li/els són CI. Evita dir 'li vaig dir a les xiques' -> 'els vaig dir a les xiques'."
        },
        {
          concept: "Els pronoms 'en' i 'hi'",
          detail: "'En' sol substituir quantitats o complements introduïts per 'de'. 'Hi' sol substituir complements de lloc o règim amb 'a/en/amb'."
        }
      ],
      questions: [
        {
          q: "Completa la frase normativa: 'A les meues amigues _____ he enviat la foto.'",
          options: ["els", "les", "li", "ho"],
          answer: 0,
          hint: "'A les meues amigues' fa la funció de Complement Indirecte en plural.",
          explain: "El pronom feble de CI plural és 'els' ('els he enviat')."
        },
        {
          q: "Quina forma és correcta en valencià estàndard?",
          options: ["Vaig a casa a les huit.", "Voy a casa a les huit.", "A les huit vaig a la casa.", "Vaig a casa per les huit."],
          answer: 0,
          hint: "Recorda el verb 'anar' (vaig, vas, va, anem, aneu, van).",
          explain: "La conjugació normativa d'anar en 1a persona del singular és 'vaig'."
        }
      ]
    },
    {
      id: "literatura_valenciana",
      title: "2. Literatura contemporània en valencià",
      summary: "Veus clau de la narrativa i la poesia contemporània (Vicent Andrés Estellés, Joan Fuster, Mercè Rodoreda).",
      flashcards: [
        {
          concept: "Vicent Andrés Estellés",
          detail: "Poeta de Burjassot amb una obra extensa i arrelada a la vida quotidiana, l'amor i la memòria col·lectiva ('Llibre de meravelles')."
        }
      ],
      questions: [
        {
          q: "Qui és l'autor del 'Llibre de meravelles'?",
          options: ["Vicent Andrés Estellés", "Ausàs March", "Joanot Martorell", "Isabel-Clara Simó"],
          answer: 0,
          hint: "Poeta valencià del segle XX nascut a Burjassot.",
          explain: "Vicent Andrés Estellés va publicar 'Llibre de meravelles' el 1971."
        }
      ]
    }
  ]
};
