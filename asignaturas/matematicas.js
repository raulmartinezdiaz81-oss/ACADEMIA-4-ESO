window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.matematicas = {
  "id": "matematicas",
  "name": "Matemáticas",
  "shortTag": "4.º ESO · Cálculo y Álgebra",
  "icon": "📐",
  "color": "#22d3ee",
  "description": "Números reales, porcentajes y finanzas, ecuaciones, sistemas, funciones, geometría y estadística.",
  "topics": [
    {
      "id": "finanzas_reales",
      "title": "1. Números Reales, Potencias y Finanzas",
      "summary": "Notación científica, radicales básicos, interés simple/compuesto y variaciones porcentuales.",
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
          "q": "Si un artículo de 120 € recibe una rebaja del 10 %, ¿cuál es su precio final?",
          "options": [
            "108 €",
            "110 €",
            "132 €",
            "12 €"
          ],
          "answer": 0,
          "hint": "Multiplica 120 por 0.90.",
          "explain": "120 × 0.90 = 108 €."
        },
        {
          "q": "Si un artículo de 250 € recibe una rebaja del 10 %, ¿cuál es su precio final?",
          "options": [
            "225 €",
            "240 €",
            "275 €",
            "25 €"
          ],
          "answer": 0,
          "hint": "Multiplica 250 por 0.90.",
          "explain": "250 × 0.90 = 225 €."
        },
        {
          "q": "Si un artículo de 360 € recibe una rebaja del 10 %, ¿cuál es su precio final?",
          "options": [
            "324 €",
            "350 €",
            "396 €",
            "36 €"
          ],
          "answer": 0,
          "hint": "Multiplica 360 por 0.90.",
          "explain": "360 × 0.90 = 324 €."
        },
        {
          "q": "Si un artículo de 500 € recibe una rebaja del 10 %, ¿cuál es su precio final?",
          "options": [
            "450 €",
            "490 €",
            "550 €",
            "50 €"
          ],
          "answer": 0,
          "hint": "Multiplica 500 por 0.90.",
          "explain": "500 × 0.90 = 450 €."
        },
        {
          "q": "Si un artículo de 600 € recibe una rebaja del 10 %, ¿cuál es su precio final?",
          "options": [
            "540 €",
            "590 €",
            "660 €",
            "60 €"
          ],
          "answer": 0,
          "hint": "Multiplica 600 por 0.90.",
          "explain": "600 × 0.90 = 540 €."
        },
        {
          "q": "Si un artículo de 120 € recibe una rebaja del 20 %, ¿cuál es su precio final?",
          "options": [
            "96 €",
            "100 €",
            "144 €",
            "24 €"
          ],
          "answer": 0,
          "hint": "Multiplica 120 por 0.80.",
          "explain": "120 × 0.80 = 96 €."
        },
        {
          "q": "Si un artículo de 250 € recibe una rebaja del 20 %, ¿cuál es su precio final?",
          "options": [
            "200 €",
            "230 €",
            "300 €",
            "50 €"
          ],
          "answer": 0,
          "hint": "Multiplica 250 por 0.80.",
          "explain": "250 × 0.80 = 200 €."
        },
        {
          "q": "Si un artículo de 360 € recibe una rebaja del 20 %, ¿cuál es su precio final?",
          "options": [
            "288 €",
            "340 €",
            "432 €",
            "72 €"
          ],
          "answer": 0,
          "hint": "Multiplica 360 por 0.80.",
          "explain": "360 × 0.80 = 288 €."
        },
        {
          "q": "Si un artículo de 500 € recibe una rebaja del 20 %, ¿cuál es su precio final?",
          "options": [
            "400 €",
            "480 €",
            "600 €",
            "100 €"
          ],
          "answer": 0,
          "hint": "Multiplica 500 por 0.80.",
          "explain": "500 × 0.80 = 400 €."
        },
        {
          "q": "Si un artículo de 600 € recibe una rebaja del 20 %, ¿cuál es su precio final?",
          "options": [
            "480 €",
            "580 €",
            "720 €",
            "120 €"
          ],
          "answer": 0,
          "hint": "Multiplica 600 por 0.80.",
          "explain": "600 × 0.80 = 480 €."
        },
        {
          "q": "Si un artículo de 120 € recibe una rebaja del 25 %, ¿cuál es su precio final?",
          "options": [
            "90 €",
            "95 €",
            "150 €",
            "30 €"
          ],
          "answer": 0,
          "hint": "Multiplica 120 por 0.75.",
          "explain": "120 × 0.75 = 90 €."
        },
        {
          "q": "Si un artículo de 250 € recibe una rebaja del 25 %, ¿cuál es su precio final?",
          "options": [
            "187 €",
            "225 €",
            "312 €",
            "62 €"
          ],
          "answer": 0,
          "hint": "Multiplica 250 por 0.75.",
          "explain": "250 × 0.75 = 187 €."
        },
        {
          "q": "Si un artículo de 360 € recibe una rebaja del 25 %, ¿cuál es su precio final?",
          "options": [
            "270 €",
            "335 €",
            "450 €",
            "90 €"
          ],
          "answer": 0,
          "hint": "Multiplica 360 por 0.75.",
          "explain": "360 × 0.75 = 270 €."
        },
        {
          "q": "Si un artículo de 500 € recibe una rebaja del 25 %, ¿cuál es su precio final?",
          "options": [
            "375 €",
            "475 €",
            "625 €",
            "125 €"
          ],
          "answer": 0,
          "hint": "Multiplica 500 por 0.75.",
          "explain": "500 × 0.75 = 375 €."
        },
        {
          "q": "Si un artículo de 600 € recibe una rebaja del 25 %, ¿cuál es su precio final?",
          "options": [
            "450 €",
            "575 €",
            "750 €",
            "150 €"
          ],
          "answer": 0,
          "hint": "Multiplica 600 por 0.75.",
          "explain": "600 × 0.75 = 450 €."
        },
        {
          "q": "Si un artículo de 120 € recibe una rebaja del 30 %, ¿cuál es su precio final?",
          "options": [
            "84 €",
            "90 €",
            "156 €",
            "36 €"
          ],
          "answer": 0,
          "hint": "Multiplica 120 por 0.70.",
          "explain": "120 × 0.70 = 84 €."
        },
        {
          "q": "Si un artículo de 250 € recibe una rebaja del 30 %, ¿cuál es su precio final?",
          "options": [
            "175 €",
            "220 €",
            "325 €",
            "75 €"
          ],
          "answer": 0,
          "hint": "Multiplica 250 por 0.70.",
          "explain": "250 × 0.70 = 175 €."
        },
        {
          "q": "Si un artículo de 360 € recibe una rebaja del 30 %, ¿cuál es su precio final?",
          "options": [
            "251 €",
            "330 €",
            "468 €",
            "108 €"
          ],
          "answer": 0,
          "hint": "Multiplica 360 por 0.70.",
          "explain": "360 × 0.70 = 251 €."
        },
        {
          "q": "Si un artículo de 500 € recibe una rebaja del 30 %, ¿cuál es su precio final?",
          "options": [
            "350 €",
            "470 €",
            "650 €",
            "150 €"
          ],
          "answer": 0,
          "hint": "Multiplica 500 por 0.70.",
          "explain": "500 × 0.70 = 350 €."
        },
        {
          "q": "Si un artículo de 600 € recibe una rebaja del 30 %, ¿cuál es su precio final?",
          "options": [
            "420 €",
            "570 €",
            "780 €",
            "180 €"
          ],
          "answer": 0,
          "hint": "Multiplica 600 por 0.70.",
          "explain": "600 × 0.70 = 420 €."
        },
        {
          "q": "Si un artículo de 120 € recibe una rebaja del 40 %, ¿cuál es su precio final?",
          "options": [
            "72 €",
            "80 €",
            "168 €",
            "48 €"
          ],
          "answer": 0,
          "hint": "Multiplica 120 por 0.60.",
          "explain": "120 × 0.60 = 72 €."
        },
        {
          "q": "Si un artículo de 250 € recibe una rebaja del 40 %, ¿cuál es su precio final?",
          "options": [
            "150 €",
            "210 €",
            "350 €",
            "100 €"
          ],
          "answer": 0,
          "hint": "Multiplica 250 por 0.60.",
          "explain": "250 × 0.60 = 150 €."
        },
        {
          "q": "Si un artículo de 360 € recibe una rebaja del 40 %, ¿cuál es su precio final?",
          "options": [
            "216 €",
            "320 €",
            "503 €",
            "144 €"
          ],
          "answer": 0,
          "hint": "Multiplica 360 por 0.60.",
          "explain": "360 × 0.60 = 216 €."
        },
        {
          "q": "Si un artículo de 500 € recibe una rebaja del 40 %, ¿cuál es su precio final?",
          "options": [
            "300 €",
            "460 €",
            "700 €",
            "200 €"
          ],
          "answer": 0,
          "hint": "Multiplica 500 por 0.60.",
          "explain": "500 × 0.60 = 300 €."
        },
        {
          "q": "Si un artículo de 600 € recibe una rebaja del 40 %, ¿cuál es su precio final?",
          "options": [
            "360 €",
            "560 €",
            "840 €",
            "240 €"
          ],
          "answer": 0,
          "hint": "Multiplica 600 por 0.60.",
          "explain": "600 × 0.60 = 360 €."
        },
        {
          "q": "Si un artículo de 120 € recibe una rebaja del 50 %, ¿cuál es su precio final?",
          "options": [
            "60 €",
            "70 €",
            "180 €",
            "60 €"
          ],
          "answer": 0,
          "hint": "Multiplica 120 por 0.50.",
          "explain": "120 × 0.50 = 60 €."
        },
        {
          "q": "Si un artículo de 250 € recibe una rebaja del 50 %, ¿cuál es su precio final?",
          "options": [
            "125 €",
            "200 €",
            "375 €",
            "125 €"
          ],
          "answer": 0,
          "hint": "Multiplica 250 por 0.50.",
          "explain": "250 × 0.50 = 125 €."
        },
        {
          "q": "Si un artículo de 360 € recibe una rebaja del 50 %, ¿cuál es su precio final?",
          "options": [
            "180 €",
            "310 €",
            "540 €",
            "180 €"
          ],
          "answer": 0,
          "hint": "Multiplica 360 por 0.50.",
          "explain": "360 × 0.50 = 180 €."
        },
        {
          "q": "Si un artículo de 500 € recibe una rebaja del 50 %, ¿cuál es su precio final?",
          "options": [
            "250 €",
            "450 €",
            "750 €",
            "250 €"
          ],
          "answer": 0,
          "hint": "Multiplica 500 por 0.50.",
          "explain": "500 × 0.50 = 250 €."
        },
        {
          "q": "Si un artículo de 600 € recibe una rebaja del 50 %, ¿cuál es su precio final?",
          "options": [
            "300 €",
            "550 €",
            "900 €",
            "300 €"
          ],
          "answer": 0,
          "hint": "Multiplica 600 por 0.50.",
          "explain": "600 × 0.50 = 300 €."
        }
      ]
    },
    {
      "id": "ecuaciones_funciones",
      "title": "2. Ecuaciones, Sistemas y Funciones",
      "summary": "Ecuaciones de 1.º y 2.º grado, sistemas lineales y lectura de gráficas.",
      "flashcards": [
        {
          "concept": "Fórmula cuadrática (ax² + bx + c = 0)",
          "detail": "x = [-b ± √(b² − 4ac)] / (2a). Discriminante Δ = b² − 4ac."
        },
        {
          "concept": "Función lineal y = mx + n",
          "detail": "m es la pendiente y (0, n) el corte con el eje Y."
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
          "q": "Dada la función lineal f(x) = -3x + (-4), ¿cuánto vale f(2)?",
          "options": [
            "-10",
            "-7",
            "10",
            "-7"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -3·(2) + (-4) = -10."
        },
        {
          "q": "Dada la función lineal f(x) = -3x + (-1), ¿cuánto vale f(2)?",
          "options": [
            "-7",
            "-4",
            "7",
            "-4"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -3·(2) + (-1) = -7."
        },
        {
          "q": "Dada la función lineal f(x) = -3x + (2), ¿cuánto vale f(2)?",
          "options": [
            "-4",
            "-1",
            "4",
            "-1"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -3·(2) + (2) = -4."
        },
        {
          "q": "Dada la función lineal f(x) = -3x + (5), ¿cuánto vale f(2)?",
          "options": [
            "-1",
            "2",
            "1",
            "2"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -3·(2) + (5) = -1."
        },
        {
          "q": "Dada la función lineal f(x) = -3x + (8), ¿cuánto vale f(2)?",
          "options": [
            "2",
            "5",
            "-2",
            "5"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -3·(2) + (8) = 2."
        },
        {
          "q": "Dada la función lineal f(x) = -2x + (-4), ¿cuánto vale f(2)?",
          "options": [
            "-8",
            "-5",
            "8",
            "-6"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -2·(2) + (-4) = -8."
        },
        {
          "q": "Dada la función lineal f(x) = -2x + (-1), ¿cuánto vale f(2)?",
          "options": [
            "-5",
            "-2",
            "5",
            "-3"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -2·(2) + (-1) = -5."
        },
        {
          "q": "Dada la función lineal f(x) = -2x + (2), ¿cuánto vale f(2)?",
          "options": [
            "-2",
            "1",
            "2",
            "0"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -2·(2) + (2) = -2."
        },
        {
          "q": "Dada la función lineal f(x) = -2x + (5), ¿cuánto vale f(2)?",
          "options": [
            "1",
            "4",
            "-1",
            "3"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -2·(2) + (5) = 1."
        },
        {
          "q": "Dada la función lineal f(x) = -2x + (8), ¿cuánto vale f(2)?",
          "options": [
            "4",
            "7",
            "-4",
            "6"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -2·(2) + (8) = 4."
        },
        {
          "q": "Dada la función lineal f(x) = -1x + (-4), ¿cuánto vale f(2)?",
          "options": [
            "-6",
            "-3",
            "6",
            "-5"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -1·(2) + (-4) = -6."
        },
        {
          "q": "Dada la función lineal f(x) = -1x + (-1), ¿cuánto vale f(2)?",
          "options": [
            "-3",
            "0",
            "3",
            "-2"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -1·(2) + (-1) = -3."
        },
        {
          "q": "Dada la función lineal f(x) = -1x + (2), ¿cuánto vale f(2)?",
          "options": [
            "0",
            "3",
            "0",
            "1"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -1·(2) + (2) = 0."
        },
        {
          "q": "Dada la función lineal f(x) = -1x + (5), ¿cuánto vale f(2)?",
          "options": [
            "3",
            "6",
            "-3",
            "4"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -1·(2) + (5) = 3."
        },
        {
          "q": "Dada la función lineal f(x) = -1x + (8), ¿cuánto vale f(2)?",
          "options": [
            "6",
            "9",
            "-6",
            "7"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = -1·(2) + (8) = 6."
        },
        {
          "q": "Dada la función lineal f(x) = 2x + (-4), ¿cuánto vale f(2)?",
          "options": [
            "0",
            "3",
            "0",
            "-2"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 2·(2) + (-4) = 0."
        },
        {
          "q": "Dada la función lineal f(x) = 2x + (-1), ¿cuánto vale f(2)?",
          "options": [
            "3",
            "6",
            "-3",
            "1"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 2·(2) + (-1) = 3."
        },
        {
          "q": "Dada la función lineal f(x) = 2x + (2), ¿cuánto vale f(2)?",
          "options": [
            "6",
            "9",
            "-6",
            "4"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 2·(2) + (2) = 6."
        },
        {
          "q": "Dada la función lineal f(x) = 2x + (5), ¿cuánto vale f(2)?",
          "options": [
            "9",
            "12",
            "-9",
            "7"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 2·(2) + (5) = 9."
        },
        {
          "q": "Dada la función lineal f(x) = 2x + (8), ¿cuánto vale f(2)?",
          "options": [
            "12",
            "15",
            "-12",
            "10"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 2·(2) + (8) = 12."
        },
        {
          "q": "Dada la función lineal f(x) = 3x + (-4), ¿cuánto vale f(2)?",
          "options": [
            "2",
            "5",
            "-2",
            "-1"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 3·(2) + (-4) = 2."
        },
        {
          "q": "Dada la función lineal f(x) = 3x + (-1), ¿cuánto vale f(2)?",
          "options": [
            "5",
            "8",
            "-5",
            "2"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 3·(2) + (-1) = 5."
        },
        {
          "q": "Dada la función lineal f(x) = 3x + (2), ¿cuánto vale f(2)?",
          "options": [
            "8",
            "11",
            "-8",
            "5"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 3·(2) + (2) = 8."
        },
        {
          "q": "Dada la función lineal f(x) = 3x + (5), ¿cuánto vale f(2)?",
          "options": [
            "11",
            "14",
            "-11",
            "8"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 3·(2) + (5) = 11."
        },
        {
          "q": "Dada la función lineal f(x) = 3x + (8), ¿cuánto vale f(2)?",
          "options": [
            "14",
            "17",
            "-14",
            "11"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 3·(2) + (8) = 14."
        },
        {
          "q": "Dada la función lineal f(x) = 5x + (-4), ¿cuánto vale f(2)?",
          "options": [
            "6",
            "9",
            "-6",
            "1"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 5·(2) + (-4) = 6."
        },
        {
          "q": "Dada la función lineal f(x) = 5x + (-1), ¿cuánto vale f(2)?",
          "options": [
            "9",
            "12",
            "-9",
            "4"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 5·(2) + (-1) = 9."
        },
        {
          "q": "Dada la función lineal f(x) = 5x + (2), ¿cuánto vale f(2)?",
          "options": [
            "12",
            "15",
            "-12",
            "7"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 5·(2) + (2) = 12."
        },
        {
          "q": "Dada la función lineal f(x) = 5x + (5), ¿cuánto vale f(2)?",
          "options": [
            "15",
            "18",
            "-15",
            "10"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 5·(2) + (5) = 15."
        },
        {
          "q": "Dada la función lineal f(x) = 5x + (8), ¿cuánto vale f(2)?",
          "options": [
            "18",
            "21",
            "-18",
            "13"
          ],
          "answer": 0,
          "hint": "Sustituye x por 2.",
          "explain": "f(2) = 5·(2) + (8) = 18."
        }
      ]
    },
    {
      "id": "estadistica_probabilidad",
      "title": "3. Estadística, Probabilidad y Geometría",
      "summary": "Media, mediana, moda, regla de Laplace y teorema de Pitágoras / trigonometría básica.",
      "flashcards": [
        {
          "concept": "Regla de Laplace",
          "detail": "P(A) = Casos favorables / Casos posibles (entre 0 y 1)."
        },
        {
          "concept": "Teorema de Pitágoras",
          "detail": "En todo triángulo rectángulo: hipotenusa² = cateto₁² + cateto₂²."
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
          "q": "En un triángulo rectángulo de catetos 5 cm y 12 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "13 cm",
            "17 cm",
            "15 cm",
            "7 cm"
          ],
          "answer": 0,
          "hint": "Aplica Pitágoras: √(5² + 12²).",
          "explain": "h = √(25 + 144) = √169 = 13 cm."
        },
        {
          "q": "En un triángulo rectángulo de catetos 6 cm y 8 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "10 cm",
            "14 cm",
            "12 cm",
            "2 cm"
          ],
          "answer": 0,
          "hint": "Aplica Pitágoras: √(6² + 8²).",
          "explain": "h = √(36 + 64) = √100 = 10 cm."
        },
        {
          "q": "En un triángulo rectángulo de catetos 8 cm y 15 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "17 cm",
            "23 cm",
            "19 cm",
            "7 cm"
          ],
          "answer": 0,
          "hint": "Aplica Pitágoras: √(8² + 15²).",
          "explain": "h = √(64 + 225) = √289 = 17 cm."
        },
        {
          "q": "En un triángulo rectángulo de catetos 9 cm y 12 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "15 cm",
            "21 cm",
            "17 cm",
            "3 cm"
          ],
          "answer": 0,
          "hint": "Aplica Pitágoras: √(9² + 12²).",
          "explain": "h = √(81 + 144) = √225 = 15 cm."
        },
        {
          "q": "En un triángulo rectángulo de catetos 7 cm y 24 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "25 cm",
            "31 cm",
            "27 cm",
            "17 cm"
          ],
          "answer": 0,
          "hint": "Aplica Pitágoras: √(7² + 24²).",
          "explain": "h = √(49 + 576) = √625 = 25 cm."
        },
        {
          "q": "En un triángulo rectángulo de catetos 10 cm y 24 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "26 cm",
            "34 cm",
            "28 cm",
            "14 cm"
          ],
          "answer": 0,
          "hint": "Aplica Pitágoras: √(10² + 24²).",
          "explain": "h = √(100 + 576) = √676 = 26 cm."
        },
        {
          "q": "En un triángulo rectángulo de catetos 12 cm y 16 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "20 cm",
            "28 cm",
            "22 cm",
            "4 cm"
          ],
          "answer": 0,
          "hint": "Aplica Pitágoras: √(12² + 16²).",
          "explain": "h = √(144 + 256) = √400 = 20 cm."
        },
        {
          "q": "En un triángulo rectángulo de catetos 15 cm y 20 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "25 cm",
            "35 cm",
            "27 cm",
            "5 cm"
          ],
          "answer": 0,
          "hint": "Aplica Pitágoras: √(15² + 20²).",
          "explain": "h = √(225 + 400) = √625 = 25 cm."
        },
        {
          "q": "En un triángulo rectángulo de catetos 12 cm y 35 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "37 cm",
            "47 cm",
            "39 cm",
            "23 cm"
          ],
          "answer": 0,
          "hint": "Aplica Pitágoras: √(12² + 35²).",
          "explain": "h = √(144 + 1225) = √1369 = 37 cm."
        },
        {
          "q": "En un triángulo rectángulo de catetos 20 cm y 21 cm, ¿cuánto mide la hipotenusa?",
          "options": [
            "29 cm",
            "41 cm",
            "31 cm",
            "1 cm"
          ],
          "answer": 0,
          "hint": "Aplica Pitágoras: √(20² + 21²).",
          "explain": "h = √(400 + 441) = √841 = 29 cm."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar exactamente un 6?",
          "options": [
            "1/6",
            "5/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 1 casos favorables de 6 posibles → 1/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar exactamente un 6?",
          "options": [
            "1/6",
            "5/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 1 casos favorables de 6 posibles → 1/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar exactamente un 6?",
          "options": [
            "1/6",
            "5/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 1 casos favorables de 6 posibles → 1/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar exactamente un 6?",
          "options": [
            "1/6",
            "5/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 1 casos favorables de 6 posibles → 1/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número mayor que 4?",
          "options": [
            "2/6",
            "4/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 2 casos favorables de 6 posibles → 2/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número mayor que 4?",
          "options": [
            "2/6",
            "4/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 2 casos favorables de 6 posibles → 2/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número mayor que 4?",
          "options": [
            "2/6",
            "4/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 2 casos favorables de 6 posibles → 2/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número mayor que 4?",
          "options": [
            "2/6",
            "4/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 2 casos favorables de 6 posibles → 2/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número impar?",
          "options": [
            "3/6",
            "3/6",
            "1/6",
            "1/3"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 3 casos favorables de 6 posibles → 3/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número impar?",
          "options": [
            "3/6",
            "3/6",
            "1/6",
            "1/3"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 3 casos favorables de 6 posibles → 3/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número impar?",
          "options": [
            "3/6",
            "3/6",
            "1/6",
            "1/3"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 3 casos favorables de 6 posibles → 3/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número impar?",
          "options": [
            "3/6",
            "3/6",
            "1/6",
            "1/3"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 3 casos favorables de 6 posibles → 3/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número menor que 5?",
          "options": [
            "4/6",
            "2/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 4 casos favorables de 6 posibles → 4/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número menor que 5?",
          "options": [
            "4/6",
            "2/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 4 casos favorables de 6 posibles → 4/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número menor que 5?",
          "options": [
            "4/6",
            "2/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 4 casos favorables de 6 posibles → 4/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de sacar un número menor que 5?",
          "options": [
            "4/6",
            "2/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 4 casos favorables de 6 posibles → 4/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de no sacar un 1?",
          "options": [
            "5/6",
            "1/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 5 casos favorables de 6 posibles → 5/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de no sacar un 1?",
          "options": [
            "5/6",
            "1/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 5 casos favorables de 6 posibles → 5/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de no sacar un 1?",
          "options": [
            "5/6",
            "1/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 5 casos favorables de 6 posibles → 5/6."
        },
        {
          "q": "Al lanzar un dado cúbico equilibrado, ¿cuál es la probabilidad de no sacar un 1?",
          "options": [
            "5/6",
            "1/6",
            "1/6",
            "1/2"
          ],
          "answer": 0,
          "hint": "Regla de Laplace: casos favorables entre 6 posibles.",
          "explain": "Hay 5 casos favorables de 6 posibles → 5/6."
        }
      ]
    }
  ]
};
window.SUBJECTS_DATA.matematicas.topics[0].generator = () => {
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
