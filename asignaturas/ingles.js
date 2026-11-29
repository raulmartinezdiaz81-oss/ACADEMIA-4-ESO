window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.ingles = {
  id: "ingles",
  name: "Inglés",
  shortTag: "4.º ESO · Grammar & Reading",
  icon: "🇬🇧",
  color: "#38bdf8",
  description: "Tenses review, conditionals, passive voice, modal verbs and relative clauses.",
  topics: [
    {
      id: "tenses_conditionals",
      title: "1. Narrative Tenses & Conditionals",
      summary: "Past simple vs. Past continuous, Present perfect vs. Past simple, and First/Second Conditionals.",
      flashcards: [
        {
          concept: "Second Conditional (if + Past Simple, would + verb)",
          detail: "Used for hypothetical, imaginary or unlikely present/future situations: 'If I had more time, I would learn guitar.'"
        },
        {
          concept: "Present Perfect with 'for' and 'since'",
          detail: "'For' + duration of time (for three years); 'Since' + starting point in time (since 2022)."
        }
      ],
      questions: [
        {
          q: "Choose the correct option: 'If I ____ a million euros, I would travel around the world.'",
          options: ["had", "have", "will have", "has"],
          answer: 0,
          hint: "Second conditional uses Past Simple in the 'if' clause.",
          explain: "Second conditional structure: If + Past Simple ('had'), ... would + base verb ('would travel')."
        },
        {
          q: "Complete: 'She has lived in Alicante ____ 2018.'",
          options: ["since", "for", "ago", "during"],
          answer: 0,
          hint: "2018 is a specific starting point in time.",
          explain: "We use 'since' before a specific point in time (2018, Monday, yesterday)."
        }
      ]
    },
    {
      id: "passive_modals",
      title: "2. Passive Voice & Modals of Deduction",
      summary: "Forming passive sentences and expressing certainty or possibility ('must', 'might', 'can't').",
      flashcards: [
        {
          concept: "Modals of deduction in the present",
          detail: "'Must + infinitive' = strong certainty it's true. 'Can't + infinitive' = strong certainty it's impossible. 'Might/May + infinitive' = possibility."
        }
      ],
      questions: [
        {
          q: "'The lights are off and nobody is answering. They ____ be at home.'",
          options: ["can't", "must to", "shouldn't to", "aren't can"],
          answer: 0,
          hint: "Use 'can't' to express logical impossibility in the present.",
          explain: "'Can't' expresses deduction that something is not possible."
        }
      ]
    }
  ]
};
