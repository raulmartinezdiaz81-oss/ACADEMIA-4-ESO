window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.biologia = {
  "id": "biologia",
  "name": "Biología y Geología",
  "shortTag": "4.º ESO · Genética, Evolución y Tierra",
  "icon": "🧬",
  "color": "#34d399",
  "description": "Célula, división celular, genética mendeliana, ADN, evolución, ecología y tectónica de placas.",
  "topics": [
    {
      "id": "genetica_adn",
      "title": "1. Genética Mendeliana, Célula y ADN",
      "summary": "Mitosis y meiosis, alelos dominantes/recesivos, genotipo/fenotipo y replicación del ADN.",
      "flashcards": [
        {
          "concept": "Genotipo vs. Fenotipo",
          "detail": "Genotipo: alelos (Aa). Fenotipo: rasgo observable."
        },
        {
          "concept": "Emparejamiento ADN",
          "detail": "A con T, C con G. En ARN: A con U."
        }
      ],
      "questions": [
        {
          "q": "Si cruzamos dos individuos heterocigotos (Aa × Aa) donde 'A' domina sobre 'a', ¿qué proporción fenotípica se espera?",
          "options": [
            "3 dominantes : 1 recesivo",
            "100 % dominantes",
            "1 dominante : 3 recesivos",
            "2 dominantes : 2 recesivos"
          ],
          "answer": 0,
          "hint": "Cuadro de Punnett: AA, Aa, Aa, aa.",
          "explain": "Tres de los cuatro casos muestran fenotipo dominante y uno recesivo (3:1)."
        },
        {
          "q": "En una hebra de ADN, si frente a una Adenina (A) se sitúa su complementaria, ¿cuál es?",
          "options": [
            "Timina (T)",
            "Uracilo (U)",
            "Guanina (G)",
            "Citosina (C)"
          ],
          "answer": 0,
          "hint": "Regla A-T y C-G.",
          "explain": "En el ADN, Adenina se empareja con Timina."
        },
        {
          "q": "¿Qué base nitrogenada aparece en el ARN en lugar de la Timina?",
          "options": [
            "Uracilo (U)",
            "Adenina (A)",
            "Guanina (G)",
            "Citosina (C)"
          ],
          "answer": 0,
          "hint": "A-U en el ARN.",
          "explain": "El ARN sustituye la Timina por Uracilo (U)."
        },
        {
          "q": "¿Cuál es la finalidad biológica de la meiosis?",
          "options": [
            "Formar gametos haploides (n) con variabilidad genética",
            "Producir dos células hijas idénticas diploides",
            "Duplicar la pared celular",
            "Realizar la respiración celular"
          ],
          "answer": 0,
          "hint": "Reduce a la mitad el número de cromosomas.",
          "explain": "La meiosis genera 4 células haploides (gametos) genéticamente distintas."
        },
        {
          "q": "¿Cómo se denomina el conjunto de genes o alelos que posee un organismo?",
          "options": [
            "Genotipo",
            "Fenotipo",
            "Cariotipo",
            "Mutación"
          ],
          "answer": 0,
          "hint": "Ej. AA, Aa o aa.",
          "explain": "El genotipo es la dotación genética; el fenotipo es su expresión observable."
        },
        {
          "q": "[Genética #6] Cruce homocigoto dominante × homocigoto recesivo (AA × aa): porcentaje de descendencia con fenotipo dominante:",
          "options": [
            "100 % (todos Aa)",
            "50 %",
            "25 %",
            "75 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Todos los hijos heredan A de un progenitor y a del otro (100 % Aa)."
        },
        {
          "q": "[Genética #7] Cruce heterocigoto × homocigoto recesivo (Aa × aa): probabilidad de descendencia recesiva (aa):",
          "options": [
            "50 % (1/2)",
            "25 % (1/4)",
            "75 % (3/4)",
            "0 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los gametos de Aa son A y a; al cruzarse con a dan 50 % Aa y 50 % aa."
        },
        {
          "q": "[Genética #8] Si la secuencia de una cadena molde de ADN es 3'-TAC GGA-5', su cadena complementaria de ADN es:",
          "options": [
            "5'-ATG CCT-3'",
            "5'-AUG CCU-3'",
            "5'-TAC GGA-3'",
            "5'-GCA TTC-3'"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "A→T, T→A, C→G, G→C en el ADN."
        },
        {
          "q": "[Genética #9] ¿En qué fase del ciclo celular se duplica el ADN antes de la división?",
          "options": [
            "Fase S (Interfase)",
            "Metafase",
            "Anafase",
            "Telofase"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Durante la fase S de la interfase ocurre la replicación del ADN."
        },
        {
          "q": "[Genética #10] ¿En qué fase de la mitosis los cromosomas se alinean en el ecuador de la célula?",
          "options": [
            "Metafase",
            "Profase",
            "Anafase",
            "Citocinesis"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "En metafase forman la placa ecuatorial."
        },
        {
          "q": "[Genética #11] ¿Cuántos cromosomas tiene una célula somática humana normal?",
          "options": [
            "46 (23 pares)",
            "23",
            "48",
            "44"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Las células somáticas humanas son diploides (2n = 46)."
        },
        {
          "q": "[Genética #12] ¿Qué orgánulo celular realiza la síntesis de proteínas leyendo el ARNm?",
          "options": [
            "Ribosoma",
            "Lisosoma",
            "Aparato de Golgi",
            "Centriolo"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los ribosomas traducen el ARNm en cadenas de aminoácidos."
        },
        {
          "q": "[Genética #13] ¿Qué tipo de herencia determina el grupo sanguíneo AB en humanos?",
          "options": [
            "Codominancia",
            "Herencia recesiva ligada al X",
            "Dominancia completa de O",
            "Herencia mitocondrial"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los alelos IA e IB son codominantes entre sí y dominan sobre i."
        },
        {
          "q": "[Genética #14] Cruce homocigoto dominante × homocigoto recesivo (AA × aa): porcentaje de descendencia con fenotipo dominante:",
          "options": [
            "100 % (todos Aa)",
            "50 %",
            "25 %",
            "75 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Todos los hijos heredan A de un progenitor y a del otro (100 % Aa)."
        },
        {
          "q": "[Genética #15] Cruce heterocigoto × homocigoto recesivo (Aa × aa): probabilidad de descendencia recesiva (aa):",
          "options": [
            "50 % (1/2)",
            "25 % (1/4)",
            "75 % (3/4)",
            "0 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los gametos de Aa son A y a; al cruzarse con a dan 50 % Aa y 50 % aa."
        },
        {
          "q": "[Genética #16] Si la secuencia de una cadena molde de ADN es 3'-TAC GGA-5', su cadena complementaria de ADN es:",
          "options": [
            "5'-ATG CCT-3'",
            "5'-AUG CCU-3'",
            "5'-TAC GGA-3'",
            "5'-GCA TTC-3'"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "A→T, T→A, C→G, G→C en el ADN."
        },
        {
          "q": "[Genética #17] ¿En qué fase del ciclo celular se duplica el ADN antes de la división?",
          "options": [
            "Fase S (Interfase)",
            "Metafase",
            "Anafase",
            "Telofase"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Durante la fase S de la interfase ocurre la replicación del ADN."
        },
        {
          "q": "[Genética #18] ¿En qué fase de la mitosis los cromosomas se alinean en el ecuador de la célula?",
          "options": [
            "Metafase",
            "Profase",
            "Anafase",
            "Citocinesis"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "En metafase forman la placa ecuatorial."
        },
        {
          "q": "[Genética #19] ¿Cuántos cromosomas tiene una célula somática humana normal?",
          "options": [
            "46 (23 pares)",
            "23",
            "48",
            "44"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Las células somáticas humanas son diploides (2n = 46)."
        },
        {
          "q": "[Genética #20] ¿Qué orgánulo celular realiza la síntesis de proteínas leyendo el ARNm?",
          "options": [
            "Ribosoma",
            "Lisosoma",
            "Aparato de Golgi",
            "Centriolo"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los ribosomas traducen el ARNm en cadenas de aminoácidos."
        },
        {
          "q": "[Genética #21] ¿Qué tipo de herencia determina el grupo sanguíneo AB en humanos?",
          "options": [
            "Codominancia",
            "Herencia recesiva ligada al X",
            "Dominancia completa de O",
            "Herencia mitocondrial"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los alelos IA e IB son codominantes entre sí y dominan sobre i."
        },
        {
          "q": "[Genética #22] Cruce homocigoto dominante × homocigoto recesivo (AA × aa): porcentaje de descendencia con fenotipo dominante:",
          "options": [
            "100 % (todos Aa)",
            "50 %",
            "25 %",
            "75 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Todos los hijos heredan A de un progenitor y a del otro (100 % Aa)."
        },
        {
          "q": "[Genética #23] Cruce heterocigoto × homocigoto recesivo (Aa × aa): probabilidad de descendencia recesiva (aa):",
          "options": [
            "50 % (1/2)",
            "25 % (1/4)",
            "75 % (3/4)",
            "0 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los gametos de Aa son A y a; al cruzarse con a dan 50 % Aa y 50 % aa."
        },
        {
          "q": "[Genética #24] Si la secuencia de una cadena molde de ADN es 3'-TAC GGA-5', su cadena complementaria de ADN es:",
          "options": [
            "5'-ATG CCT-3'",
            "5'-AUG CCU-3'",
            "5'-TAC GGA-3'",
            "5'-GCA TTC-3'"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "A→T, T→A, C→G, G→C en el ADN."
        },
        {
          "q": "[Genética #25] ¿En qué fase del ciclo celular se duplica el ADN antes de la división?",
          "options": [
            "Fase S (Interfase)",
            "Metafase",
            "Anafase",
            "Telofase"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Durante la fase S de la interfase ocurre la replicación del ADN."
        },
        {
          "q": "[Genética #26] ¿En qué fase de la mitosis los cromosomas se alinean en el ecuador de la célula?",
          "options": [
            "Metafase",
            "Profase",
            "Anafase",
            "Citocinesis"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "En metafase forman la placa ecuatorial."
        },
        {
          "q": "[Genética #27] ¿Cuántos cromosomas tiene una célula somática humana normal?",
          "options": [
            "46 (23 pares)",
            "23",
            "48",
            "44"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Las células somáticas humanas son diploides (2n = 46)."
        },
        {
          "q": "[Genética #28] ¿Qué orgánulo celular realiza la síntesis de proteínas leyendo el ARNm?",
          "options": [
            "Ribosoma",
            "Lisosoma",
            "Aparato de Golgi",
            "Centriolo"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los ribosomas traducen el ARNm en cadenas de aminoácidos."
        },
        {
          "q": "[Genética #29] ¿Qué tipo de herencia determina el grupo sanguíneo AB en humanos?",
          "options": [
            "Codominancia",
            "Herencia recesiva ligada al X",
            "Dominancia completa de O",
            "Herencia mitocondrial"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los alelos IA e IB son codominantes entre sí y dominan sobre i."
        },
        {
          "q": "[Genética #30] Cruce homocigoto dominante × homocigoto recesivo (AA × aa): porcentaje de descendencia con fenotipo dominante:",
          "options": [
            "100 % (todos Aa)",
            "50 %",
            "25 %",
            "75 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Todos los hijos heredan A de un progenitor y a del otro (100 % Aa)."
        },
        {
          "q": "[Genética #31] Cruce heterocigoto × homocigoto recesivo (Aa × aa): probabilidad de descendencia recesiva (aa):",
          "options": [
            "50 % (1/2)",
            "25 % (1/4)",
            "75 % (3/4)",
            "0 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los gametos de Aa son A y a; al cruzarse con a dan 50 % Aa y 50 % aa."
        },
        {
          "q": "[Genética #32] Si la secuencia de una cadena molde de ADN es 3'-TAC GGA-5', su cadena complementaria de ADN es:",
          "options": [
            "5'-ATG CCT-3'",
            "5'-AUG CCU-3'",
            "5'-TAC GGA-3'",
            "5'-GCA TTC-3'"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "A→T, T→A, C→G, G→C en el ADN."
        },
        {
          "q": "[Genética #33] ¿En qué fase del ciclo celular se duplica el ADN antes de la división?",
          "options": [
            "Fase S (Interfase)",
            "Metafase",
            "Anafase",
            "Telofase"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Durante la fase S de la interfase ocurre la replicación del ADN."
        },
        {
          "q": "[Genética #34] ¿En qué fase de la mitosis los cromosomas se alinean en el ecuador de la célula?",
          "options": [
            "Metafase",
            "Profase",
            "Anafase",
            "Citocinesis"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "En metafase forman la placa ecuatorial."
        },
        {
          "q": "[Genética #35] ¿Cuántos cromosomas tiene una célula somática humana normal?",
          "options": [
            "46 (23 pares)",
            "23",
            "48",
            "44"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Las células somáticas humanas son diploides (2n = 46)."
        },
        {
          "q": "[Genética #36] ¿Qué orgánulo celular realiza la síntesis de proteínas leyendo el ARNm?",
          "options": [
            "Ribosoma",
            "Lisosoma",
            "Aparato de Golgi",
            "Centriolo"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los ribosomas traducen el ARNm en cadenas de aminoácidos."
        },
        {
          "q": "[Genética #37] ¿Qué tipo de herencia determina el grupo sanguíneo AB en humanos?",
          "options": [
            "Codominancia",
            "Herencia recesiva ligada al X",
            "Dominancia completa de O",
            "Herencia mitocondrial"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los alelos IA e IB son codominantes entre sí y dominan sobre i."
        },
        {
          "q": "[Genética #38] Cruce homocigoto dominante × homocigoto recesivo (AA × aa): porcentaje de descendencia con fenotipo dominante:",
          "options": [
            "100 % (todos Aa)",
            "50 %",
            "25 %",
            "75 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Todos los hijos heredan A de un progenitor y a del otro (100 % Aa)."
        },
        {
          "q": "[Genética #39] Cruce heterocigoto × homocigoto recesivo (Aa × aa): probabilidad de descendencia recesiva (aa):",
          "options": [
            "50 % (1/2)",
            "25 % (1/4)",
            "75 % (3/4)",
            "0 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los gametos de Aa son A y a; al cruzarse con a dan 50 % Aa y 50 % aa."
        },
        {
          "q": "[Genética #40] Si la secuencia de una cadena molde de ADN es 3'-TAC GGA-5', su cadena complementaria de ADN es:",
          "options": [
            "5'-ATG CCT-3'",
            "5'-AUG CCU-3'",
            "5'-TAC GGA-3'",
            "5'-GCA TTC-3'"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "A→T, T→A, C→G, G→C en el ADN."
        },
        {
          "q": "[Genética #41] ¿En qué fase del ciclo celular se duplica el ADN antes de la división?",
          "options": [
            "Fase S (Interfase)",
            "Metafase",
            "Anafase",
            "Telofase"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Durante la fase S de la interfase ocurre la replicación del ADN."
        },
        {
          "q": "[Genética #42] ¿En qué fase de la mitosis los cromosomas se alinean en el ecuador de la célula?",
          "options": [
            "Metafase",
            "Profase",
            "Anafase",
            "Citocinesis"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "En metafase forman la placa ecuatorial."
        },
        {
          "q": "[Genética #43] ¿Cuántos cromosomas tiene una célula somática humana normal?",
          "options": [
            "46 (23 pares)",
            "23",
            "48",
            "44"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Las células somáticas humanas son diploides (2n = 46)."
        },
        {
          "q": "[Genética #44] ¿Qué orgánulo celular realiza la síntesis de proteínas leyendo el ARNm?",
          "options": [
            "Ribosoma",
            "Lisosoma",
            "Aparato de Golgi",
            "Centriolo"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los ribosomas traducen el ARNm en cadenas de aminoácidos."
        },
        {
          "q": "[Genética #45] ¿Qué tipo de herencia determina el grupo sanguíneo AB en humanos?",
          "options": [
            "Codominancia",
            "Herencia recesiva ligada al X",
            "Dominancia completa de O",
            "Herencia mitocondrial"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los alelos IA e IB son codominantes entre sí y dominan sobre i."
        },
        {
          "q": "[Genética #46] Cruce homocigoto dominante × homocigoto recesivo (AA × aa): porcentaje de descendencia con fenotipo dominante:",
          "options": [
            "100 % (todos Aa)",
            "50 %",
            "25 %",
            "75 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Todos los hijos heredan A de un progenitor y a del otro (100 % Aa)."
        },
        {
          "q": "[Genética #47] Cruce heterocigoto × homocigoto recesivo (Aa × aa): probabilidad de descendencia recesiva (aa):",
          "options": [
            "50 % (1/2)",
            "25 % (1/4)",
            "75 % (3/4)",
            "0 %"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Los gametos de Aa son A y a; al cruzarse con a dan 50 % Aa y 50 % aa."
        },
        {
          "q": "[Genética #48] Si la secuencia de una cadena molde de ADN es 3'-TAC GGA-5', su cadena complementaria de ADN es:",
          "options": [
            "5'-ATG CCT-3'",
            "5'-AUG CCU-3'",
            "5'-TAC GGA-3'",
            "5'-GCA TTC-3'"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "A→T, T→A, C→G, G→C en el ADN."
        },
        {
          "q": "[Genética #49] ¿En qué fase del ciclo celular se duplica el ADN antes de la división?",
          "options": [
            "Fase S (Interfase)",
            "Metafase",
            "Anafase",
            "Telofase"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "Durante la fase S de la interfase ocurre la replicación del ADN."
        },
        {
          "q": "[Genética #50] ¿En qué fase de la mitosis los cromosomas se alinean en el ecuador de la célula?",
          "options": [
            "Metafase",
            "Profase",
            "Anafase",
            "Citocinesis"
          ],
          "answer": 0,
          "hint": "Repasa las leyes de Mendel, el ciclo celular y los ácidos nucleicos.",
          "explain": "En metafase forman la placa ecuatorial."
        }
      ]
    },
    {
      "id": "evolucion_ecologia",
      "title": "2. Evolución, Ecosistemas y Tectónica",
      "summary": "Selección natural, pruebas evolutivas, niveles tróficos y dinámica de placas.",
      "flashcards": [
        {
          "concept": "Selección natural",
          "detail": "Supervivencia y reproducción diferencial de los mejor adaptados."
        },
        {
          "concept": "Regla del 10 %",
          "detail": "Solo ~10 % de la energía pasa de un nivel trófico al siguiente."
        }
      ],
      "questions": [
        {
          "q": "¿Qué papel cumplen los descomponedores en un ecosistema?",
          "options": [
            "Transforman materia orgánica en inorgánica reutilizable",
            "Realizan la fotosíntesis",
            "Son consumidores primarios",
            "Destruyen el suelo fértil"
          ],
          "answer": 0,
          "hint": "Hongos y bacterias.",
          "explain": "Cierran el ciclo de la materia devolviendo sales minerales al medio."
        },
        {
          "q": "¿Qué científico propuso la teoría de la evolución por selección natural?",
          "options": [
            "Charles Darwin (junto a Alfred Wallace)",
            "Jean-Baptiste Lamarck",
            "Gregor Mendel",
            "Louis Pasteur"
          ],
          "answer": 0,
          "hint": "Autor de 'El origen de las especies' (1859).",
          "explain": "Darwin explicó la evolución mediante variabilidad y selección natural."
        },
        {
          "q": "¿Qué porcentaje aproximado de energía pasa de un nivel trófico al siguiente (regla del 10 %)?",
          "options": [
            "10 %",
            "50 %",
            "90 %",
            "100 %"
          ],
          "answer": 0,
          "hint": "El resto se disipa en metabolismo y calor.",
          "explain": "Solo alrededor del 10 % de la energía se transfiere al nivel trófico superior."
        },
        {
          "q": "¿Cómo se denominan los órganos que tienen distinto origen evolutivo pero realizan la misma función (ej. ala de ave y ala de insecto)?",
          "options": [
            "Órganos análogos",
            "Órganos homólogos",
            "Órganos vestigiales",
            "Fósiles vivientes"
          ],
          "answer": 0,
          "hint": "Evolución convergente.",
          "explain": "Los órganos análogos comparten función pero no ancestro común cercano."
        },
        {
          "q": "¿Qué son las placas litosféricas?",
          "options": [
            "Fragmentos rígidos de litosfera que se desplazan sobre la astenosfera",
            "Capas de la atmósfera",
            "Nubes de ceniza volcánica",
            "Corrientes marinas profundas"
          ],
          "answer": 0,
          "hint": "Tectónica de placas.",
          "explain": "La litosfera está dividida en placas cuyo movimiento origina terremotos, volcanes y cordilleras."
        },
        {
          "q": "[Evolución/Tierra #6] Órganos con mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena):",
          "options": [
            "Órganos homólogos",
            "Órganos análogos",
            "Órganos vestigiales",
            "Estructuras artificiales"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Indican evolución divergente a partir de un ancestro común."
        },
        {
          "q": "[Evolución/Tierra #7] Borde de placa donde dos placas litosféricas se separan y se crea nueva litosfera oceánica:",
          "options": [
            "Borde divergente (dorsal oceánica)",
            "Borde convergente (fosa)",
            "Falla transformante",
            "Zona de subducción"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En las dorsales asciende magma y forma corteza oceánica."
        },
        {
          "q": "[Evolución/Tierra #8] Relación interespecífica en la que ambas especies salen beneficiadas (+/+):",
          "options": [
            "Mutualismo / Simbiosis",
            "Parasitismo",
            "Depredación",
            "Comensalismo"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En el mutualismo ambos organismos obtienen beneficio."
        },
        {
          "q": "[Evolución/Tierra #9] Organismos autótrofos capaces de fabricar materia orgánica a partir de inorgánica:",
          "options": [
            "Productores",
            "Consumidores primarios",
            "Descomponedores",
            "Carroñeros"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Plantas, algas y cianobacterias forman la base trófica."
        },
        {
          "q": "[Evolución/Tierra #10] ¿Qué gas es el principal responsable del efecto invernadero intensificado por actividad humana?",
          "options": [
            "Dióxido de carbono (CO₂)",
            "Nitrógeno (N₂)",
            "Argón (Ar)",
            "Helio (He)"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "El aumento de CO₂ retiene radiación infrarroja en la atmósfera."
        },
        {
          "q": "[Evolución/Tierra #11] Órganos con mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena):",
          "options": [
            "Órganos homólogos",
            "Órganos análogos",
            "Órganos vestigiales",
            "Estructuras artificiales"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Indican evolución divergente a partir de un ancestro común."
        },
        {
          "q": "[Evolución/Tierra #12] Borde de placa donde dos placas litosféricas se separan y se crea nueva litosfera oceánica:",
          "options": [
            "Borde divergente (dorsal oceánica)",
            "Borde convergente (fosa)",
            "Falla transformante",
            "Zona de subducción"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En las dorsales asciende magma y forma corteza oceánica."
        },
        {
          "q": "[Evolución/Tierra #13] Relación interespecífica en la que ambas especies salen beneficiadas (+/+):",
          "options": [
            "Mutualismo / Simbiosis",
            "Parasitismo",
            "Depredación",
            "Comensalismo"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En el mutualismo ambos organismos obtienen beneficio."
        },
        {
          "q": "[Evolución/Tierra #14] Organismos autótrofos capaces de fabricar materia orgánica a partir de inorgánica:",
          "options": [
            "Productores",
            "Consumidores primarios",
            "Descomponedores",
            "Carroñeros"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Plantas, algas y cianobacterias forman la base trófica."
        },
        {
          "q": "[Evolución/Tierra #15] ¿Qué gas es el principal responsable del efecto invernadero intensificado por actividad humana?",
          "options": [
            "Dióxido de carbono (CO₂)",
            "Nitrógeno (N₂)",
            "Argón (Ar)",
            "Helio (He)"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "El aumento de CO₂ retiene radiación infrarroja en la atmósfera."
        },
        {
          "q": "[Evolución/Tierra #16] Órganos con mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena):",
          "options": [
            "Órganos homólogos",
            "Órganos análogos",
            "Órganos vestigiales",
            "Estructuras artificiales"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Indican evolución divergente a partir de un ancestro común."
        },
        {
          "q": "[Evolución/Tierra #17] Borde de placa donde dos placas litosféricas se separan y se crea nueva litosfera oceánica:",
          "options": [
            "Borde divergente (dorsal oceánica)",
            "Borde convergente (fosa)",
            "Falla transformante",
            "Zona de subducción"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En las dorsales asciende magma y forma corteza oceánica."
        },
        {
          "q": "[Evolución/Tierra #18] Relación interespecífica en la que ambas especies salen beneficiadas (+/+):",
          "options": [
            "Mutualismo / Simbiosis",
            "Parasitismo",
            "Depredación",
            "Comensalismo"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En el mutualismo ambos organismos obtienen beneficio."
        },
        {
          "q": "[Evolución/Tierra #19] Organismos autótrofos capaces de fabricar materia orgánica a partir de inorgánica:",
          "options": [
            "Productores",
            "Consumidores primarios",
            "Descomponedores",
            "Carroñeros"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Plantas, algas y cianobacterias forman la base trófica."
        },
        {
          "q": "[Evolución/Tierra #20] ¿Qué gas es el principal responsable del efecto invernadero intensificado por actividad humana?",
          "options": [
            "Dióxido de carbono (CO₂)",
            "Nitrógeno (N₂)",
            "Argón (Ar)",
            "Helio (He)"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "El aumento de CO₂ retiene radiación infrarroja en la atmósfera."
        },
        {
          "q": "[Evolución/Tierra #21] Órganos con mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena):",
          "options": [
            "Órganos homólogos",
            "Órganos análogos",
            "Órganos vestigiales",
            "Estructuras artificiales"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Indican evolución divergente a partir de un ancestro común."
        },
        {
          "q": "[Evolución/Tierra #22] Borde de placa donde dos placas litosféricas se separan y se crea nueva litosfera oceánica:",
          "options": [
            "Borde divergente (dorsal oceánica)",
            "Borde convergente (fosa)",
            "Falla transformante",
            "Zona de subducción"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En las dorsales asciende magma y forma corteza oceánica."
        },
        {
          "q": "[Evolución/Tierra #23] Relación interespecífica en la que ambas especies salen beneficiadas (+/+):",
          "options": [
            "Mutualismo / Simbiosis",
            "Parasitismo",
            "Depredación",
            "Comensalismo"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En el mutualismo ambos organismos obtienen beneficio."
        },
        {
          "q": "[Evolución/Tierra #24] Organismos autótrofos capaces de fabricar materia orgánica a partir de inorgánica:",
          "options": [
            "Productores",
            "Consumidores primarios",
            "Descomponedores",
            "Carroñeros"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Plantas, algas y cianobacterias forman la base trófica."
        },
        {
          "q": "[Evolución/Tierra #25] ¿Qué gas es el principal responsable del efecto invernadero intensificado por actividad humana?",
          "options": [
            "Dióxido de carbono (CO₂)",
            "Nitrógeno (N₂)",
            "Argón (Ar)",
            "Helio (He)"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "El aumento de CO₂ retiene radiación infrarroja en la atmósfera."
        },
        {
          "q": "[Evolución/Tierra #26] Órganos con mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena):",
          "options": [
            "Órganos homólogos",
            "Órganos análogos",
            "Órganos vestigiales",
            "Estructuras artificiales"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Indican evolución divergente a partir de un ancestro común."
        },
        {
          "q": "[Evolución/Tierra #27] Borde de placa donde dos placas litosféricas se separan y se crea nueva litosfera oceánica:",
          "options": [
            "Borde divergente (dorsal oceánica)",
            "Borde convergente (fosa)",
            "Falla transformante",
            "Zona de subducción"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En las dorsales asciende magma y forma corteza oceánica."
        },
        {
          "q": "[Evolución/Tierra #28] Relación interespecífica en la que ambas especies salen beneficiadas (+/+):",
          "options": [
            "Mutualismo / Simbiosis",
            "Parasitismo",
            "Depredación",
            "Comensalismo"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En el mutualismo ambos organismos obtienen beneficio."
        },
        {
          "q": "[Evolución/Tierra #29] Organismos autótrofos capaces de fabricar materia orgánica a partir de inorgánica:",
          "options": [
            "Productores",
            "Consumidores primarios",
            "Descomponedores",
            "Carroñeros"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Plantas, algas y cianobacterias forman la base trófica."
        },
        {
          "q": "[Evolución/Tierra #30] ¿Qué gas es el principal responsable del efecto invernadero intensificado por actividad humana?",
          "options": [
            "Dióxido de carbono (CO₂)",
            "Nitrógeno (N₂)",
            "Argón (Ar)",
            "Helio (He)"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "El aumento de CO₂ retiene radiación infrarroja en la atmósfera."
        },
        {
          "q": "[Evolución/Tierra #31] Órganos con mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena):",
          "options": [
            "Órganos homólogos",
            "Órganos análogos",
            "Órganos vestigiales",
            "Estructuras artificiales"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Indican evolución divergente a partir de un ancestro común."
        },
        {
          "q": "[Evolución/Tierra #32] Borde de placa donde dos placas litosféricas se separan y se crea nueva litosfera oceánica:",
          "options": [
            "Borde divergente (dorsal oceánica)",
            "Borde convergente (fosa)",
            "Falla transformante",
            "Zona de subducción"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En las dorsales asciende magma y forma corteza oceánica."
        },
        {
          "q": "[Evolución/Tierra #33] Relación interespecífica en la que ambas especies salen beneficiadas (+/+):",
          "options": [
            "Mutualismo / Simbiosis",
            "Parasitismo",
            "Depredación",
            "Comensalismo"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En el mutualismo ambos organismos obtienen beneficio."
        },
        {
          "q": "[Evolución/Tierra #34] Organismos autótrofos capaces de fabricar materia orgánica a partir de inorgánica:",
          "options": [
            "Productores",
            "Consumidores primarios",
            "Descomponedores",
            "Carroñeros"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Plantas, algas y cianobacterias forman la base trófica."
        },
        {
          "q": "[Evolución/Tierra #35] ¿Qué gas es el principal responsable del efecto invernadero intensificado por actividad humana?",
          "options": [
            "Dióxido de carbono (CO₂)",
            "Nitrógeno (N₂)",
            "Argón (Ar)",
            "Helio (He)"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "El aumento de CO₂ retiene radiación infrarroja en la atmósfera."
        },
        {
          "q": "[Evolución/Tierra #36] Órganos con mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena):",
          "options": [
            "Órganos homólogos",
            "Órganos análogos",
            "Órganos vestigiales",
            "Estructuras artificiales"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Indican evolución divergente a partir de un ancestro común."
        },
        {
          "q": "[Evolución/Tierra #37] Borde de placa donde dos placas litosféricas se separan y se crea nueva litosfera oceánica:",
          "options": [
            "Borde divergente (dorsal oceánica)",
            "Borde convergente (fosa)",
            "Falla transformante",
            "Zona de subducción"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En las dorsales asciende magma y forma corteza oceánica."
        },
        {
          "q": "[Evolución/Tierra #38] Relación interespecífica en la que ambas especies salen beneficiadas (+/+):",
          "options": [
            "Mutualismo / Simbiosis",
            "Parasitismo",
            "Depredación",
            "Comensalismo"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En el mutualismo ambos organismos obtienen beneficio."
        },
        {
          "q": "[Evolución/Tierra #39] Organismos autótrofos capaces de fabricar materia orgánica a partir de inorgánica:",
          "options": [
            "Productores",
            "Consumidores primarios",
            "Descomponedores",
            "Carroñeros"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Plantas, algas y cianobacterias forman la base trófica."
        },
        {
          "q": "[Evolución/Tierra #40] ¿Qué gas es el principal responsable del efecto invernadero intensificado por actividad humana?",
          "options": [
            "Dióxido de carbono (CO₂)",
            "Nitrógeno (N₂)",
            "Argón (Ar)",
            "Helio (He)"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "El aumento de CO₂ retiene radiación infrarroja en la atmósfera."
        },
        {
          "q": "[Evolución/Tierra #41] Órganos con mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena):",
          "options": [
            "Órganos homólogos",
            "Órganos análogos",
            "Órganos vestigiales",
            "Estructuras artificiales"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Indican evolución divergente a partir de un ancestro común."
        },
        {
          "q": "[Evolución/Tierra #42] Borde de placa donde dos placas litosféricas se separan y se crea nueva litosfera oceánica:",
          "options": [
            "Borde divergente (dorsal oceánica)",
            "Borde convergente (fosa)",
            "Falla transformante",
            "Zona de subducción"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En las dorsales asciende magma y forma corteza oceánica."
        },
        {
          "q": "[Evolución/Tierra #43] Relación interespecífica en la que ambas especies salen beneficiadas (+/+):",
          "options": [
            "Mutualismo / Simbiosis",
            "Parasitismo",
            "Depredación",
            "Comensalismo"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En el mutualismo ambos organismos obtienen beneficio."
        },
        {
          "q": "[Evolución/Tierra #44] Organismos autótrofos capaces de fabricar materia orgánica a partir de inorgánica:",
          "options": [
            "Productores",
            "Consumidores primarios",
            "Descomponedores",
            "Carroñeros"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Plantas, algas y cianobacterias forman la base trófica."
        },
        {
          "q": "[Evolución/Tierra #45] ¿Qué gas es el principal responsable del efecto invernadero intensificado por actividad humana?",
          "options": [
            "Dióxido de carbono (CO₂)",
            "Nitrógeno (N₂)",
            "Argón (Ar)",
            "Helio (He)"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "El aumento de CO₂ retiene radiación infrarroja en la atmósfera."
        },
        {
          "q": "[Evolución/Tierra #46] Órganos con mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena):",
          "options": [
            "Órganos homólogos",
            "Órganos análogos",
            "Órganos vestigiales",
            "Estructuras artificiales"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Indican evolución divergente a partir de un ancestro común."
        },
        {
          "q": "[Evolución/Tierra #47] Borde de placa donde dos placas litosféricas se separan y se crea nueva litosfera oceánica:",
          "options": [
            "Borde divergente (dorsal oceánica)",
            "Borde convergente (fosa)",
            "Falla transformante",
            "Zona de subducción"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En las dorsales asciende magma y forma corteza oceánica."
        },
        {
          "q": "[Evolución/Tierra #48] Relación interespecífica en la que ambas especies salen beneficiadas (+/+):",
          "options": [
            "Mutualismo / Simbiosis",
            "Parasitismo",
            "Depredación",
            "Comensalismo"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "En el mutualismo ambos organismos obtienen beneficio."
        },
        {
          "q": "[Evolución/Tierra #49] Organismos autótrofos capaces de fabricar materia orgánica a partir de inorgánica:",
          "options": [
            "Productores",
            "Consumidores primarios",
            "Descomponedores",
            "Carroñeros"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "Plantas, algas y cianobacterias forman la base trófica."
        },
        {
          "q": "[Evolución/Tierra #50] ¿Qué gas es el principal responsable del efecto invernadero intensificado por actividad humana?",
          "options": [
            "Dióxido de carbono (CO₂)",
            "Nitrógeno (N₂)",
            "Argón (Ar)",
            "Helio (He)"
          ],
          "answer": 0,
          "hint": "Relaciona evolución, ecología y dinámica terrestre.",
          "explain": "El aumento de CO₂ retiene radiación infrarroja en la atmósfera."
        }
      ]
    }
  ]
};
window.SUBJECTS_DATA.biologia.topics[0].generator = () => {
      const bases = ["A", "T", "C", "G"];
      const comp = { A: "T", T: "A", C: "G", G: "C" };
      let seq = "";
      let ans = "";
      for (let i = 0; i < 6; i++) {
        const b = bases[Math.floor(Math.random() * 4)];
        seq += b;
        ans += comp[b];
      }
      const wrong1 = seq.split("").reverse().join("");
      const wrong2 = ans.replace(/T/g, "U");
      const wrong3 = seq;
      return {
        q: `Dada la secuencia de ADN 5'-${seq}-3', ¿cuál es su hebra complementaria de ADN?`,
        options: [`3'-${ans}-5'`, `3'-${wrong2}-5' (con Uracilo)`, `3'-${wrong1}-5'`, `3'-${wrong3}-5'`],
        answer: 0,
        hint: "En el ADN: A↔T y C↔G.",
        explain: `La complementaria de ${seq} en ADN es ${ans} (A-T y C-G).`
      };
    };
