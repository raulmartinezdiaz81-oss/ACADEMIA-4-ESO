window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.matematicas = {
  "id": "matematicas",
  "name": "Matemáticas",
  "shortTag": "4.º ESO · Cálculo, Álgebra, Funciones, Geometría y Estadística",
  "icon": "📐",
  "color": "#22d3ee",
  "description": "Números reales, porcentajes y finanzas, ecuaciones, sistemas, funciones, geometría, trigonometría, estadística, probabilidad y sucesiones.",
  "topics": [
    {
      "id": "finanzas_reales",
      "title": "1. Números Reales, Potencias y Finanzas",
      "summary": "Conjuntos numéricos, intervalos, notación científica, radicales, interés simple y compuesto y variaciones porcentuales.",
      "flashcards": [
        {
          "concept": "Notación científica",
          "detail": "Escribir un número como a · 10^n donde 1 ≤ |a| < 10 y n es un entero."
        },
        {
          "concept": "Interés simple vs. compuesto",
          "detail": "Simple: I = C · i · t. Compuesto: Cf = C · (1 + i)^t."
        },
        {
          "concept": "Variación porcentual encadenada",
          "detail": "Índice multiplicador total = (1 ± p/100) · (1 ± q/100)."
        }
      ],
      "questions": [
        {
          "q": "Un móvil cuesta 400 € y tiene un descuento del 15 %. ¿Cuánto pagas finalmente?",
          "options": [
            "340 €",
            "360 €",
            "385 €",
            "315 €"
          ],
          "answer": 0,
          "hint": "El 15 % de 400 € es 60 €.",
          "explain": "400 × 0,85 = 340 €."
        },
        {
          "q": "¿Cuál es la expresión en notación científica de 0,000045?",
          "options": [
            "4,5 · 10^-5",
            "45 · 10^-6",
            "4,5 · 10^5",
            "0,45 · 10^-4"
          ],
          "answer": 0,
          "hint": "Desplaza la coma 5 lugares a la derecha.",
          "explain": "La mantisa debe estar entre 1 y 10: 4,5 · 10^-5."
        },
        {
          "q": "Calcula el interés simple que producen 2.000 € al 3 % anual durante 4 años:",
          "options": [
            "240 €",
            "60 €",
            "2.240 €",
            "120 €"
          ],
          "answer": 0,
          "hint": "I = C · r · t / 100.",
          "explain": "I = 2000 × 0,03 × 4 = 240 €."
        },
        {
          "q": "Simplifica la potencia: (2³ · 2⁵) / 2⁴",
          "options": [
            "2⁴ (16)",
            "2² (4)",
            "2¹²",
            "2⁸"
          ],
          "answer": 0,
          "hint": "Suma exponentes arriba y resta el de abajo.",
          "explain": "3 + 5 − 4 = 4 → 2⁴ = 16."
        },
        {
          "q": "¿A qué conjunto numérico pertenece el número √2?",
          "options": [
            "Irracionales (I)",
            "Racionales (Q)",
            "Enteros (Z)",
            "Naturales (N)"
          ],
          "answer": 0,
          "hint": "Tiene infinitas cifras decimales no periódicas.",
          "explain": "√2 ≈ 1,4142135... no puede expresarse como fracción exacta."
        },
        {
          "q": "Expresa en notación científica la distancia 149.600.000 km:",
          "options": [
            "1,496 · 10^8 km",
            "14,96 · 10^7 km",
            "1,496 · 10^-8 km",
            "0,1496 · 10^9 km"
          ],
          "answer": 0,
          "hint": "Coloca la coma tras la primera cifra no nula y cuenta los lugares hasta el final.",
          "explain": "La coma avanza 8 posiciones hacia la izquierda: 1,496 · 10^8."
        },
        {
          "q": "Calcula el capital final en interés compuesto si inviertes 1.000 € al 5 % anual durante 2 años: Cf = C · (1 + i)^t",
          "options": [
            "1.102,50 €",
            "1.100,00 €",
            "1.050,00 €",
            "1.200,00 €"
          ],
          "answer": 0,
          "hint": "En el segundo año el 5 % se aplica sobre 1.050 €.",
          "explain": "Cf = 1000 · (1 + 0,05)² = 1000 · 1,1025 = 1.102,50 €."
        },
        {
          "q": "Si un producto sube un 20 % y luego baja un 20 %, ¿qué ocurre con el precio inicial?",
          "options": [
            "Queda un 4 % más barato (índice total 0,96)",
            "Queda exactamente igual",
            "Queda un 4 % más caro",
            "Queda un 20 % más barato"
          ],
          "answer": 0,
          "hint": "Multiplica los índices: 1,20 · 0,80.",
          "explain": "1,20 × 0,80 = 0,96 → equivale a una variación neta del −4 %."
        },
        {
          "q": "Simplifica el radical √75 extrayendo factores:",
          "options": [
            "5√3",
            "25√3",
            "3√5",
            "15√5"
          ],
          "answer": 0,
          "hint": "Factoriza 75 = 25 · 3.",
          "explain": "√(25 · 3) = √25 · √3 = 5√3."
        },
        {
          "q": "Racionaliza la expresión 6 / √3:",
          "options": [
            "2√3",
            "6√3",
            "3√2",
            "2/√3"
          ],
          "answer": 0,
          "hint": "Multiplica numerador y denominador por √3.",
          "explain": "(6 · √3) / (√3 · √3) = 6√3 / 3 = 2√3."
        },
        {
          "q": "Calcula el valor de (3⁻²)⁻¹:",
          "options": [
            "9 (3²)",
            "1/9",
            "−9",
            "1/6"
          ],
          "answer": 0,
          "hint": "Potencia de potencia: multiplica exponentes (−2) · (−1).",
          "explain": "(3⁻²)⁻¹ = 3^(−2·−1) = 3² = 9."
        },
        {
          "q": "¿Cuál es la fracción generatriz irreducible del decimal periódico puro 0,333... (0,3̂)?",
          "options": [
            "1/3",
            "3/10",
            "33/100",
            "1/9"
          ],
          "answer": 0,
          "hint": "Escribe el periodo sin coma y divide por tantos nueves como cifras tenga el periodo.",
          "explain": "0,3̂ = 3/9 = 1/3."
        },
        {
          "q": "¿A qué intervalo corresponde la desigualdad −2 ≤ x < 5?",
          "options": [
            "[−2, 5)",
            "(−2, 5]",
            "[−2, 5]",
            "(−2, 5)"
          ],
          "answer": 0,
          "hint": "Corchete incluye el extremo (≤ o ≥) y paréntesis lo excluye (< o >).",
          "explain": "Incluye −2 con corchete y excluye 5 con paréntesis: [−2, 5)."
        },
        {
          "q": "Calcula el resultado de (2 · 10⁴) · (3 · 10⁻²):",
          "options": [
            "6 · 10² (600)",
            "6 · 10⁻⁸",
            "5 · 10²",
            "6 · 10⁶"
          ],
          "answer": 0,
          "hint": "Multiplica los números (2 · 3) y suma los exponentes de base 10 (4 + (−2)).",
          "explain": "(2·3) · 10^(4−2) = 6 · 10² = 600."
        },
        {
          "q": "Si una prenda cuesta 80 € sin IVA y se le aplica un 21 % de IVA, ¿cuál es el precio final?",
          "options": [
            "96,80 €",
            "101,00 €",
            "63,20 €",
            "82,10 €"
          ],
          "answer": 0,
          "hint": "Multiplica 80 por 1,21.",
          "explain": "80 × 1,21 = 96,80 €."
        }
      ]
    },
    {
      "id": "ecuaciones_funciones",
      "title": "2. Ecuaciones, Sistemas y Funciones",
      "summary": "Polinomios e identidades notables, ecuaciones de 1.º y 2.º grado, inecuaciones, sistemas lineales y funciones lineales/cuadráticas.",
      "flashcards": [
        {
          "concept": "Fórmula cuadrática (ax² + bx + c = 0)",
          "detail": "x = [-b ± √(b² − 4ac)] / (2a). Discriminante Δ = b² − 4ac."
        },
        {
          "concept": "Función lineal y = mx + n",
          "detail": "m es la pendiente y (0, n) el corte con el eje Y."
        },
        {
          "concept": "Vértice de una parábola",
          "detail": "x_v = −b / (2a); y_v se obtiene sustituyendo x_v en la función."
        }
      ],
      "questions": [
        {
          "q": "Resuelve: 3x − 7 = 2x + 5",
          "options": [
            "x = 12",
            "x = −2",
            "x = 2",
            "x = −12"
          ],
          "answer": 0,
          "hint": "Agrupa las x a la izquierda.",
          "explain": "3x − 2x = 5 + 7 → x = 12."
        },
        {
          "q": "En la función y = −2x + 6, ¿en qué punto corta al eje Y?",
          "options": [
            "(0, 6)",
            "(6, 0)",
            "(0, −2)",
            "(3, 0)"
          ],
          "answer": 0,
          "hint": "Sustituye x = 0.",
          "explain": "Para x = 0, y = 6 → (0, 6)."
        },
        {
          "q": "¿Cuántas soluciones reales tiene x² − 4x + 4 = 0?",
          "options": [
            "1 solución doble (x = 2)",
            "2 soluciones distintas",
            "Ninguna solución real",
            "Infinitas soluciones"
          ],
          "answer": 0,
          "hint": "Calcula el discriminante Δ = b² − 4ac.",
          "explain": "Δ = 16 − 16 = 0 → una única solución doble x = 2."
        },
        {
          "q": "¿Cuál es la pendiente de la recta y = 4x − 9?",
          "options": [
            "4",
            "−9",
            "9/4",
            "−4"
          ],
          "answer": 0,
          "hint": "En y = mx + n, m es la pendiente.",
          "explain": "El coeficiente de x es m = 4."
        },
        {
          "q": "Factoriza el polinomio x² − 25:",
          "options": [
            "(x + 5)(x − 5)",
            "(x − 5)²",
            "(x + 25)(x − 1)",
            "(x + 5)²"
          ],
          "answer": 0,
          "hint": "Identidad notable: diferencia de cuadrados.",
          "explain": "a² − b² = (a + b)(a − b) → (x + 5)(x − 5)."
        },
        {
          "q": "¿Cuáles son las soluciones de la ecuación x² − 5x + 6 = 0?",
          "options": [
            "x = 2 y x = 3",
            "x = −2 y x = −3",
            "x = 1 y x = 6",
            "x = −1 y x = −6"
          ],
          "answer": 0,
          "hint": "Busca dos números que sumen 5 y multiplicados den 6.",
          "explain": "(x − 2)(x − 3) = 0 → x = 2 o x = 3."
        },
        {
          "q": "Resuelve el sistema: x + y = 10 y x − y = 4",
          "options": [
            "x = 7, y = 3",
            "x = 6, y = 4",
            "x = 8, y = 2",
            "x = 5, y = 5"
          ],
          "answer": 0,
          "hint": "Suma ambas ecuaciones para eliminar la y.",
          "explain": "2x = 14 → x = 7; sustituyendo, 7 + y = 10 → y = 3."
        },
        {
          "q": "¿Cuál es el vértice de la parábola y = x² − 6x + 8?",
          "options": [
            "(3, −1)",
            "(−3, −1)",
            "(3, 1)",
            "(6, 8)"
          ],
          "answer": 0,
          "hint": "La abscisa del vértice es x_v = −b / (2a).",
          "explain": "x_v = −(−6) / (2·1) = 3; y_v = 3² − 6·3 + 8 = 9 − 18 + 8 = −1."
        },
        {
          "q": "¿Cómo es una función lineal y = mx + n cuando su pendiente m es negativa?",
          "options": [
            "Estrictamente decreciente",
            "Estrictamente creciente",
            "Constante",
            "Simétrica respecto al eje Y"
          ],
          "answer": 0,
          "hint": "Si m < 0, al aumentar x disminuye y.",
          "explain": "Una pendiente negativa indica que la recta baja de izquierda a derecha."
        },
        {
          "q": "¿En qué punto corta al eje X la recta y = 2x − 8?",
          "options": [
            "(4, 0)",
            "(0, −8)",
            "(−4, 0)",
            "(0, 4)"
          ],
          "answer": 0,
          "hint": "Haz y = 0 y resuelve 2x − 8 = 0.",
          "explain": "0 = 2x − 8 → 2x = 8 → x = 4 → punto (4, 0)."
        },
        {
          "q": "Desarrolla el cuadrado del binomio (2x + 3)²:",
          "options": [
            "4x² + 12x + 9",
            "4x² + 9",
            "2x² + 12x + 9",
            "4x² + 6x + 9"
          ],
          "answer": 0,
          "hint": "(a + b)² = a² + 2ab + b².",
          "explain": "(2x)² + 2·(2x)·3 + 3² = 4x² + 12x + 9."
        },
        {
          "q": "Si una función de proporcionalidad directa pasa por el punto (3, 12), ¿cuál es su expresión algebraica?",
          "options": [
            "y = 4x",
            "y = 3x + 9",
            "y = 12x",
            "y = x/4"
          ],
          "answer": 0,
          "hint": "Es de la forma y = mx con m = y / x.",
          "explain": "m = 12 / 3 = 4 → y = 4x."
        },
        {
          "q": "¿Qué significa que un sistema de dos ecuaciones lineales sea compatible indeterminado?",
          "options": [
            "Que tiene infinitas soluciones (las dos rectas coinciden)",
            "Que no tiene solución (las rectas son paralelas)",
            "Que tiene una única solución (las rectas se cortan en un punto)",
            "Que solo admite soluciones enteras"
          ],
          "answer": 0,
          "hint": "Ambas ecuaciones representan la misma recta.",
          "explain": "Un sistema compatible indeterminado tiene infinitas soluciones comunes."
        },
        {
          "q": "Resuelve la inecuación: 2x + 3 > 11",
          "options": [
            "x > 4",
            "x < 4",
            "x > 7",
            "x ≥ 4"
          ],
          "answer": 0,
          "hint": "Resta 3 y divide entre 2 (positivo, no cambia el sentido).",
          "explain": "2x > 8 → x > 4."
        },
        {
          "q": "¿Cómo es la parábola y = −3x² + 2x + 1 respecto a su curvatura?",
          "options": [
            "Cóncava hacia abajo ('n', máximo en el vértice)",
            "Cóncava hacia arriba ('u', mínimo en el vértice)",
            "Una línea recta horizontal",
            "Una hipérbola"
          ],
          "answer": 0,
          "hint": "Fíjate en el signo del coeficiente a = −3.",
          "explain": "Como a < 0, las ramas abren hacia abajo y el vértice es un máximo."
        }
      ]
    },
    {
      "id": "estadistica_probabilidad",
      "title": "3. Estadística, Probabilidad y Geometría",
      "summary": "Medidas de centralización y dispersión, regla de Laplace, sucesos, teorema de Pitágoras, trigonometría básica y áreas/volúmenes.",
      "flashcards": [
        {
          "concept": "Regla de Laplace",
          "detail": "P(A) = Casos favorables / Casos posibles (entre 0 y 1)."
        },
        {
          "concept": "Teorema de Pitágoras",
          "detail": "En todo triángulo rectángulo: hipotenusa² = cateto₁² + cateto₂²."
        },
        {
          "concept": "Razones trigonométricas",
          "detail": "sen(α) = opuesto/hipotenusa; cos(α) = contiguo/hipotenusa; tg(α) = opuesto/contiguo."
        }
      ],
      "questions": [
        {
          "q": "Al lanzar un dado de 6 caras, ¿cuál es la probabilidad de obtener un número par?",
          "options": [
            "1/2 (50 %)",
            "1/3 (33,3 %)",
            "1/6 (16,7 %)",
            "2/3 (66,7 %)"
          ],
          "answer": 0,
          "hint": "Casos pares: {2, 4, 6}.",
          "explain": "P(par) = 3/6 = 1/2."
        },
        {
          "q": "Calcula la media aritmética de los datos: 4, 6, 8, 10, 12",
          "options": [
            "8",
            "6",
            "10",
            "9"
          ],
          "answer": 0,
          "hint": "Suma todos los valores y divide entre 5.",
          "explain": "(4+6+8+10+12)/5 = 40/5 = 8."
        },
        {
          "q": "¿Cuál es la mediana de: 2, 3, 7, 15, 40?",
          "options": [
            "7",
            "13,4",
            "15",
            "3"
          ],
          "answer": 0,
          "hint": "Es el dato que queda justo en el centro al ordenarlos.",
          "explain": "Al haber 5 datos ordenados, el central es el 3.º: 7."
        },
        {
          "q": "En una bolsa hay 3 bolas rojas y 7 azules. Probabilidad de sacar bola roja:",
          "options": [
            "3/10 (30 %)",
            "3/7",
            "7/10",
            "1/3"
          ],
          "answer": 0,
          "hint": "Casos favorables / casos totales.",
          "explain": "3 bolas rojas de 10 totales = 3/10."
        },
        {
          "q": "Si en un triángulo rectángulo los catetos miden 3 cm y 4 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "5 cm",
            "7 cm",
            "6 cm",
            "25 cm"
          ],
          "answer": 0,
          "hint": "Teorema de Pitágoras: h² = 3² + 4².",
          "explain": "h = √(9 + 16) = √25 = 5 cm."
        },
        {
          "q": "Calcula la moda de la serie de datos: 5, 8, 5, 9, 12, 5, 8",
          "options": [
            "5",
            "8",
            "7,7",
            "9"
          ],
          "answer": 0,
          "hint": "Es el valor que más veces se repite.",
          "explain": "El 5 aparece 3 veces, más que ningún otro valor."
        },
        {
          "q": "¿Cuál es el recorrido o rango del conjunto de datos: 12, 4, 19, 7, 10?",
          "options": [
            "15",
            "19",
            "10,4",
            "8"
          ],
          "answer": 0,
          "hint": "Resta el valor máximo menos el valor mínimo.",
          "explain": "Rango = 19 − 4 = 15."
        },
        {
          "q": "En un triángulo rectángulo, el cateto opuesto a un ángulo α mide 3 cm y la hipotenusa mide 6 cm. ¿Cuánto vale sen(α)?",
          "options": [
            "0,5 (1/2)",
            "√3 / 2",
            "2",
            "0,75"
          ],
          "answer": 0,
          "hint": "sen(α) = cateto opuesto / hipotenusa.",
          "explain": "sen(α) = 3 / 6 = 0,5."
        },
        {
          "q": "En un triángulo rectángulo, el cateto contiguo a α mide 4 cm y la hipotenusa mide 5 cm. ¿Cuánto vale cos(α)?",
          "options": [
            "0,8 (4/5)",
            "0,6 (3/5)",
            "1,25",
            "0,75"
          ],
          "answer": 0,
          "hint": "cos(α) = cateto contiguo / hipotenusa.",
          "explain": "cos(α) = 4 / 5 = 0,8."
        },
        {
          "q": "Si sen(α) = 0,6 y cos(α) = 0,8, ¿cuánto vale tg(α)?",
          "options": [
            "0,75 (3/4)",
            "1,33",
            "1,4",
            "0,48"
          ],
          "answer": 0,
          "hint": "tg(α) = sen(α) / cos(α).",
          "explain": "tg(α) = 0,6 / 0,8 = 3/4 = 0,75."
        },
        {
          "q": "Al lanzar dos monedas al aire, ¿cuál es el número total de sucesos elementales posibles?",
          "options": [
            "4 (CC, CX, XC, XX)",
            "2",
            "3",
            "6"
          ],
          "answer": 0,
          "hint": "2 opciones en la primera × 2 opciones en la segunda.",
          "explain": "El espacio muestral tiene 2 × 2 = 4 resultados posibles."
        },
        {
          "q": "¿Cuál es el área de un círculo de radio r = 4 cm? (Usa π)",
          "options": [
            "16π cm²",
            "8π cm²",
            "4π cm²",
            "32π cm²"
          ],
          "answer": 0,
          "hint": "Área del círculo = π · r².",
          "explain": "A = π · 4² = 16π cm²."
        },
        {
          "q": "¿Cuál es la mediana de los datos ordenados: 4, 6, 8, 12?",
          "options": [
            "7",
            "6",
            "8",
            "7,5"
          ],
          "answer": 0,
          "hint": "Al haber un número par de datos (4), haz la media de los dos centrales.",
          "explain": "Los centrales son 6 y 8 → (6 + 8) / 2 = 7."
        },
        {
          "q": "Si dos sucesos A y B son incompatibles (no pueden ocurrir a la vez), ¿cuánto vale P(A ∩ B)?",
          "options": [
            "0",
            "1",
            "P(A) + P(B)",
            "0,5"
          ],
          "answer": 0,
          "hint": "No tienen elementos en común.",
          "explain": "Al ser disjuntos o incompatibles, su intersección es vacía: P(A ∩ B) = 0."
        },
        {
          "q": "Calcula el volumen de un cilindro de radio r = 3 cm y altura h = 10 cm:",
          "options": [
            "90π cm³",
            "30π cm³",
            "60π cm³",
            "180π cm³"
          ],
          "answer": 0,
          "hint": "Volumen del cilindro = área de la base × altura = π · r² · h.",
          "explain": "V = π · 3² · 10 = 90π cm³."
        }
      ]
    },
    {
      "id": "vectores_sucesiones",
      "title": "4. Geometría Analítica y Sucesiones",
      "summary": "Vectores en el plano, módulo, punto medio, distancia, posición de rectas y progresiones aritméticas y geométricas.",
      "flashcards": [
        {
          "concept": "Vector entre dos puntos y módulo",
          "detail": "AB = (xB − xA, yB − yA); |AB| = √(x² + y²)."
        },
        {
          "concept": "Progresión aritmética",
          "detail": "a_n = a₁ + (n − 1) · d; suma S_n = (a₁ + a_n) · n / 2."
        },
        {
          "concept": "Progresión geométrica",
          "detail": "a_n = a₁ · r^(n−1), donde r es la razón constante entre términos."
        }
      ],
      "questions": [
        {
          "q": "Dados los puntos A(1, 2) y B(5, 6), ¿cuáles son las coordenadas del vector AB?",
          "options": [
            "(4, 4)",
            "(6, 8)",
            "(−4, −4)",
            "(3, 2)"
          ],
          "answer": 0,
          "hint": "Resta las coordenadas de B menos las de A: (xB − xA, yB − yA).",
          "explain": "AB = (5 − 1, 6 − 2) = (4, 4)."
        },
        {
          "q": "¿Cuál es el módulo del vector u = (3, −4)?",
          "options": [
            "5",
            "7",
            "1",
            "25"
          ],
          "answer": 0,
          "hint": "|u| = √(x² + y²).",
          "explain": "|u| = √(3² + (−4)²) = √(9 + 16) = √25 = 5."
        },
        {
          "q": "¿Cuál es el punto medio del segmento entre A(2, 0) y B(6, 8)?",
          "options": [
            "(4, 4)",
            "(8, 8)",
            "(3, 4)",
            "(4, 8)"
          ],
          "answer": 0,
          "hint": "M = ((xA + xB)/2, (yA + yB)/2).",
          "explain": "M = ((2 + 6)/2, (0 + 8)/2) = (4, 4)."
        },
        {
          "q": "¿Cómo son dos rectas en el plano si tienen la misma pendiente m y distinta ordenada en el origen n?",
          "options": [
            "Paralelas y no coincidentes",
            "Secantes perpendiculares",
            "Coincidentes",
            "Secantes oblicuas"
          ],
          "answer": 0,
          "hint": "Si tienen la misma inclinación y distinta altura, nunca se cortan.",
          "explain": "Igual pendiente y distinta ordenada en el origen significan rectas paralelas."
        },
        {
          "q": "Calcula la distancia entre los puntos A(0, 0) y B(6, 8):",
          "options": [
            "10",
            "14",
            "2",
            "48"
          ],
          "answer": 0,
          "hint": "d(A, B) = √((xB − xA)² + (yB − yA)²).",
          "explain": "d = √(6² + 8²) = √(36 + 64) = √100 = 10."
        },
        {
          "q": "En una progresión aritmética con a₁ = 3 y diferencia d = 4, ¿cuánto vale el cuarto término a₄?",
          "options": [
            "15",
            "12",
            "19",
            "16"
          ],
          "answer": 0,
          "hint": "a_n = a₁ + (n − 1) · d.",
          "explain": "a₄ = 3 + (4 − 1) · 4 = 3 + 12 = 15."
        },
        {
          "q": "¿Cuál es la razón r de la progresión geométrica: 2, 6, 18, 54...?",
          "options": [
            "3",
            "4",
            "6",
            "1/3"
          ],
          "answer": 0,
          "hint": "Divide un término entre el anterior: 6 / 2.",
          "explain": "6 / 2 = 3, 18 / 6 = 3, 54 / 18 = 3 → r = 3."
        },
        {
          "q": "Calcula la suma de los 5 primeros términos de la progresión aritmética: 2, 4, 6, 8, 10",
          "options": [
            "30",
            "20",
            "25",
            "40"
          ],
          "answer": 0,
          "hint": "S_n = (a₁ + a_n) · n / 2.",
          "explain": "S₅ = (2 + 10) · 5 / 2 = 12 · 5 / 2 = 30."
        },
        {
          "q": "¿Qué término sigue en la sucesión: 1, 4, 9, 16, 25, ...?",
          "options": [
            "36",
            "30",
            "32",
            "49"
          ],
          "answer": 0,
          "hint": "Son los cuadrados perfectos n² (1², 2², 3², 4², 5², 6²).",
          "explain": "El siguiente es 6² = 36."
        },
        {
          "q": "Si una progresión geométrica tiene a₁ = 5 y razón r = 2, ¿cuál es el tercer término a₃?",
          "options": [
            "20",
            "10",
            "15",
            "25"
          ],
          "answer": 0,
          "hint": "Multiplica por 2 cada paso: 5, 10, 20...",
          "explain": "a₁ = 5, a₂ = 10, a₃ = 20."
        }
      ]
    }
  ]
};
window.SUBJECTS_DATA.matematicas.topics[0].generator = () => {
  const modes = ["discount", "sci", "interest"];
  const mode = modes[Math.floor(Math.random() * modes.length)];
  if (mode === "sci") {
    const exp = Math.floor(Math.random() * 5) + 3;
    const base = +(Math.random() * 8 + 1.1).toFixed(2);
    const numStr = (base / Math.pow(10, exp)).toFixed(exp + 2).replace(".", ",");
    return {
      q: `Expresa en notación científica el número ${numStr}:`,
      options: [
        `${String(base).replace(".", ",")} · 10^-${exp}`,
        `${String(base).replace(".", ",")} · 10^${exp}`,
        `${String((base * 10).toFixed(1)).replace(".", ",")} · 10^-${exp + 1}`,
        `${String(base).replace(".", ",")} · 10^-${exp - 1}`
      ],
      answer: 0,
      hint: `Desplaza la coma ${exp} lugares hacia la derecha.`,
      explain: `Al mover la coma ${exp} posiciones a la derecha queda ${String(base).replace(".", ",")} · 10^-${exp}.`
    };
  }
  if (mode === "interest") {
    const cap = [1000, 1500, 2000, 3000, 5000][Math.floor(Math.random() * 5)];
    const rate = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
    const years = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
    const interest = +(cap * (rate / 100) * years).toFixed(2);
    return {
      q: `Calcula el interés simple que producen ${cap} € al ${rate} % anual durante ${years} años:`,
      options: [
        `${interest} €`,
        `${+(cap * (rate / 100)).toFixed(2)} €`,
        `${+(cap + interest).toFixed(2)} €`,
        `${+(interest * 2).toFixed(2)} €`
      ],
      answer: 0,
      hint: `Aplica I = C · r · t / 100 (${cap} · ${rate} · ${years} / 100).`,
      explain: `I = ${cap} × ${(rate / 100).toFixed(2)} × ${years} = ${interest} €.`
    };
  }
  const capital = [150, 200, 300, 400, 500, 750, 1000, 1200][Math.floor(Math.random() * 8)];
  const dto = [5, 10, 15, 20, 25, 30, 40][Math.floor(Math.random() * 7)];
  const finalPrice = +(capital * (1 - dto / 100)).toFixed(2);
  const w1 = +(capital - dto).toFixed(2);
  const w2 = +(capital * (1 + dto / 100)).toFixed(2);
  const w3 = +(capital * (dto / 100)).toFixed(2);
  return {
    q: `Un producto de ${capital} € tiene un ${dto} % de descuento. ¿Cuánto cuesta al final?`,
    options: [`${finalPrice} €`, `${w1} €`, `${w2} €`, `${w3} €`],
    answer: 0,
    hint: `Multiplica ${capital} por ${(1 - dto / 100).toFixed(2)}.`,
    explain: `${capital} × ${(1 - dto / 100).toFixed(2)} = ${finalPrice} €.`
  };
};
window.SUBJECTS_DATA.matematicas.topics[1].generator = () => {
  const useQuad = Math.random() < 0.45;
  if (useQuad) {
    const r1 = Math.floor(Math.random() * 6) + 1;
    const r2 = Math.floor(Math.random() * 6) + 1;
    const b = -(r1 + r2);
    const c = r1 * r2;
    const signB = b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`;
    const signC = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
    const solText = r1 === r2 ? `x = ${r1} (doble)` : `x = ${r1} y x = ${r2}`;
    return {
      q: `Resuelve la ecuación de segundo grado: x² ${signB} ${signC} = 0`,
      options: [
        solText,
        `x = ${-r1} y x = ${-r2}`,
        `x = ${r1 + 1} y x = ${r2 - 1}`,
        "No tiene soluciones reales"
      ],
      answer: 0,
      hint: `Factoriza buscando dos números que sumen ${r1 + r2} y multiplicados den ${c}.`,
      explain: `(x − ${r1})(x − ${r2}) = 0 → ${solText}.`
    };
  }
  const xSol = Math.floor(Math.random() * 18) - 5;
  const a = Math.floor(Math.random() * 5) + 2;
  const b = Math.floor(Math.random() * 19) - 9;
  const rhs = a * xSol + b;
  const signB = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
  return {
    q: `Resuelve la ecuación de primer grado: ${a}x ${signB} = ${rhs}`,
    options: [`x = ${xSol}`, `x = ${xSol + 2}`, `x = ${-xSol}`, `x = ${xSol - 3}`],
    answer: 0,
    hint: `Despeja ${a}x pasando ${b} al otro miembro.`,
    explain: `${a}x = ${rhs} - (${b}) = ${rhs - b} → x = ${xSol}.`
  };
};
window.SUBJECTS_DATA.matematicas.topics[2].generator = () => {
  const usePyth = Math.random() < 0.45;
  if (usePyth) {
    const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
    const [c1, c2, h] = triples[Math.floor(Math.random() * triples.length)];
    return {
      q: `En un triángulo rectángulo, los catetos miden ${c1} cm y ${c2} cm. ¿Cuánto mide la hipotenusa?`,
      options: [`${h} cm`, `${c1 + c2} cm`, `${h + 2} cm`, `${Math.abs(c1 - c2)} cm`],
      answer: 0,
      hint: `Aplica Pitágoras: h = √(${c1}² + ${c2}²).`,
      explain: `h = √(${c1*c1} + ${c2*c2}) = √${h*h} = ${h} cm.`
    };
  }
  const rojas = Math.floor(Math.random() * 6) + 2;
  const azules = Math.floor(Math.random() * 7) + 2;
  const verdes = Math.floor(Math.random() * 5) + 1;
  const total = rojas + azules + verdes;
  return {
    q: `En una urna hay ${rojas} bolas rojas, ${azules} azules y ${verdes} verdes. ¿Probabilidad de sacar roja?`,
    options: [`${rojas}/${total}`, `${azules}/${total}`, `${verdes}/${total}`, `${rojas}/${azules + verdes}`],
    answer: 0,
    hint: `Suma todas las bolas (${total}) para el denominador.`,
    explain: `Casos favorables = ${rojas}, casos totales = ${total} → ${rojas}/${total}.`
  };
};
window.SUBJECTS_DATA.matematicas.topics[3].generator = () => {
  const a1 = Math.floor(Math.random() * 8) + 1;
  const d = Math.floor(Math.random() * 5) + 2;
  const n = Math.floor(Math.random() * 4) + 3;
  const termN = a1 + (n - 1) * d;
  return {
    q: `En una progresión aritmética con a₁ = ${a1} y diferencia d = ${d}, ¿cuánto vale el término a_${n}?`,
    options: [`${termN}`, `${a1 + n * d}`, `${termN + d}`, `${a1 * n}`],
    answer: 0,
    hint: `Usa a_n = a₁ + (n − 1) · d.`,
    explain: `a_${n} = ${a1} + (${n} − 1) · ${d} = ${termN}.`
  };
};
