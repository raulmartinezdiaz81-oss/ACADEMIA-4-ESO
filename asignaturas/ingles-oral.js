window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.ingles_oral = {
  id: "ingles_oral",
  name: "Inglés Oral",
  shortTag: "4.º ESO · Speaking & Listening",
  icon: "🎧",
  color: "#10b981",
  description: "Pronunciación, conectores de opinión, roleplays y comprensión oral con audio.",
  topics: [
    {
      id: "speaking_opinions",
      title: "1. Expressing Opinions, Agreeing & Comparing",
      summary: "Useful chunks for speaking exams, photo descriptions and debates.",
      flashcards: [
        {
          concept: "Giving & balancing opinions",
          detail: "'From my point of view...', 'On the one hand..., on the other hand...', 'What I mean is that...'"
        },
        {
          concept: "Silent letters & tricky vowels",
          detail: "Words like 'island' (silent 's'), 'climb' (silent 'b'), 'comfortable' (pronounced /ˈkʌmftəbəl/)."
        }
      ],
      questions: [
        {
          q: "Which phrase is best to politely disagree in a speaking task?",
          options: [
            "I see your point, though I think...",
            "You are completely wrong.",
            "I don't care about that.",
            "No way, shut up."
          ],
          answer: 0,
          hint: "Choose a polite, natural expression suitable for an oral exam.",
          explain: "'I see your point, though I think...' shows active listening and polite disagreement."
        }
      ],
      speakingPrompts: [
        {
          title: "Photo / Topic Card 1: Screen Time vs. Outdoor Plans",
          text: "In my opinion, spending too much time on screens can make us tired, although it is great for connecting with friends. On the other hand, doing exercise outdoors helps me clear my mind.",
          tip: "Practica leerlo en voz alta imitando el ritmo y la entonación del audio."
        },
        {
          title: "Roleplay Card 2: Planning a Weekend Trip",
          text: "Why don't we take the train early in the morning? That way we will have plenty of time to explore the city and try some local food.",
          tip: "Marca bien la entonación ascendente en la pregunta y firme al proponer."
        }
      ]
    }
  ]
};
