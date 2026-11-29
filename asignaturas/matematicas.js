window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.matematicas = {
  id: "matematicas",
  name: "Matemáticas",
  shortTag: "4.º ESO · Cálculo y Álgebra",
  icon: "📐",
  color: "#22d3ee",
  description: "Números reales, porcentajes y finanzas, ecuaciones, sistemas, funciones y estadística.",
  topics: [
    {
      id: "finanzas_reales",
      title: "1. Números Reales, Potencias y Finanzas",
      summary: "Notación científica, radicales básicos, interés simple/compuesto, TAE y cuotas de préstamo.",
      flashcards: [
        {
          concept: "Notación científica",
          detail: "Escribir un número como a · 10^n donde 1 ≤ |a| < 10 y n es un entero. Muy útil en escalas astronómicas o microscópicas."
        },
        {
          concept: "Interés simple vs. compuesto",
          detail: "Interés simple: I = C · i · t (solo sobre el capital inicial). Interés compuesto: Cf = C · (1 + i)^t (los intereses generan nuevos intereses)."
        },
        {
          concept: "Variación porcentual encadenada",
          detail: "Si subes un p% y luego aplicas un q%, el índice multiplicador total es (1 + p/100) · (1 + q/100)."
        }
      ],
      questions: [
        {
          q: "Un móvil cuesta 400 € y tiene un descuento del 15 %. ¿Cuánto pagas finalmente?",
          options: ["340 €", "360 €", "385 €", "315 €"],
          answer: 0,
          hint: "El 15 % de 400 € es 60 €, o bien multiplica 400 × 0,85.",
          explain: "400 × (1 − 0,15) = 400 × 0,85 = 340 €."
        },
        {
          q: "¿Cuál es la expresión en notación científica de 0,000045?",
          options: ["4,5 · 10^-5", "45 · 10^-6", "4,5 · 10^5", "0,45 · 10^-4"],
          answer: 0,
          hint: "Mueve la coma a la derecha hasta tener un número entre 1 y 10.",
          explain: "La coma se desplaza 5 lugares a la derecha, por lo que el exponente es −5: 4,5 · 10^-5."
        }
      ],
      generator: () => {
        const capital = [200, 400, 500, 800, 1000][Math.floor(Math.random() * 5)];
        const dto = [10, 15, 20, 25][Math.floor(Math.random() * 4)];
        const finalPrice = +(capital * (1 - dto / 100)).toFixed(2);
        const wrong1 = +(capital - dto).toFixed(2);
        const wrong2 = +(capital * (1 + dto / 100)).toFixed(2);
        const wrong3 = +(capital * (dto / 100)).toFixed(2);
        const opts = [finalPrice, wrong1, wrong2, wrong3].map((v, i) => ({ val: v, isCorrect: i === 0 }));
        for (let i = opts.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [opts[i], opts[j]] = [opts[j], opts[i]];
        }
        return {
          q: `Un producto de ${capital} € tiene un ${dto} % de rebaja. ¿Cuál es su precio final?`,
          options: opts.map(o => `${String(o.val).replace(".", ",")} €`),
          answer: opts.findIndex(o => o.isCorrect),
          hint: `Calcula ${dto} % de ${capital} € y réstalo, o multiplica por ${(1 - dto / 100).toFixed(2)}.`,
          explain: `${capital} € × ${(1 - dto / 100).toFixed(2)} = ${String(finalPrice).replace(".", ",")} €.`
        };
      }
    },
    {
      id: "ecuaciones_funciones",
      title: "2. Ecuaciones, Sistemas y Funciones",
      summary: "Ecuaciones de 1.º y 2.º grado, sistemas lineales y lectura de gráficas (dominio, crecimiento, pendientes).",
      flashcards: [
        {
          concept: "Fórmula cuadrática (ax² + bx + c = 0)",
          detail: "x = [-b ± √(b² − 4ac)] / (2a). El discriminante Δ = b² − 4ac indica cuántas soluciones reales hay: >0 (dos), =0 (una), <0 (ninguna)."
        },
        {
          concept: "Función lineal y = mx + n",
          detail: "m es la pendiente (inclinación: si m > 0 crece, si m < 0 decrece) y n es la ordenada en el origen (corte con el eje Y en (0, n))."
        }
      ],
      questions: [
        {
          q: "Resuelve: 3x − 7 = 2x + 5",
          options: ["x = 12", "x = −2", "x = 2", "x = −12"],
          answer: 0,
          hint: "Agrupa las 'x' a un lado y los números al otro.",
          explain: "3x − 2x = 5 + 7 → x = 12."
        },
        {
          q: "En la función y = −2x + 6, ¿en qué punto corta al eje Y?",
          options: ["(0, 6)", "(6, 0)", "(0, −2)", "(3, 0)"],
          answer: 0,
          hint: "Sustituye x = 0 en la ecuación.",
          explain: "Cuando x = 0, y = −2(0) + 6 = 6. El corte con el eje Y es (0, 6)."
        }
      ],
      generator: () => {
        const xSol = Math.floor(Math.random() * 12) + 2;
        const a = Math.floor(Math.random() * 4) + 2;
        const b = Math.floor(Math.random() * 15) + 1;
        const rhs = a * xSol + b;
        const distractors = new Set([xSol + 1, Math.max(1, xSol - 1), xSol + 3]);
        const list = [{ label: `x = ${xSol}`, ok: true }];
        [...distractors].slice(0, 3).forEach(d => list.push({ label: `x = ${d}`, ok: false }));
        for (let i = list.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [list[i], list[j]] = [list[j], list[i]];
        }
        return {
          q: `Halla el valor de x en la ecuación: ${a}x + ${b} = ${rhs}`,
          options: list.map(item => item.label),
          answer: list.findIndex(item => item.ok),
          hint: `Resta ${b} a ambos lados y divide entre ${a}.`,
          explain: `${a}x = ${rhs} − ${b} = ${rhs - b} → x = ${(rhs - b) / a} = ${xSol}.`
        };
      }
    },
    {
      id: "estadistica_probabilidad",
      title: "3. Estadística y Probabilidad",
      summary: "Media, mediana, moda, desviación típica y regla de Laplace en experimentos compuestos.",
      flashcards: [
        {
          concept: "Regla de Laplace",
          detail: "En sucesos equiprobables, P(A) = (Número de casos favorables a A) / (Número total de casos posibles). Siempre entre 0 y 1."
        },
        {
          concept: "Mediana vs. Media",
          detail: "La mediana es el valor central una vez ordenados los datos; resiste mejor los valores extremos (outliers) que la media."
        }
      ],
      questions: [
        {
          q: "Al lanzar un dado normal de 6 caras, ¿cuál es la probabilidad de obtener un número par?",
          options: ["1/2 (50 %)", "1/3 (33,3 %)", "1/6 (16,7 %)", "2/3 (66,7 %)"],
          answer: 0,
          hint: "Casos pares: {2, 4, 6} -> 3 casos de 6.",
          explain: "P(par) = 3/6 = 1/2 = 0,5 (50 %)."
        }
      ]
    }
  ]
};
