window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.biologia = {
  "id": "biologia",
  "name": "Biología y Geología",
  "shortTag": "4.º ESO · Temario Completo (109 preguntas)",
  "icon": "🧬",
  "color": "#34d399",
  "description": "Célula, genética mendeliana y molecular, origen de la vida, evolución, geología histórica, ecología, sostenibilidad y tectónica de placas.",
  "topics": [
    {
      "id": "genetica_adn",
      "title": "1. Célula, Genética Mendeliana y ADN",
      "summary": "Célula procariota y eucariota, mitosis y meiosis, leyes de Mendel, herencia humana, replicación, expresión génica, mutaciones y biotecnología.",
      "flashcards": [
        {
          "concept": "Genotipo vs. Fenotipo",
          "detail": "Genotipo: alelos (Aa). Fenotipo: rasgo observable."
        },
        {
          "concept": "Emparejamiento ADN y ARN",
          "detail": "ADN: A-T y C-G. ARN: A-U y C-G."
        },
        {
          "concept": "Mitosis vs. Meiosis",
          "detail": "Mitosis: 2 células 2n idénticas. Meiosis: 4 gametos n con variabilidad."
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
          "q": "En un cruce homocigoto dominante × homocigoto recesivo (AA × aa), ¿qué porcentaje de descendencia presenta fenotipo dominante?",
          "options": [
            "100 % (todos Aa)",
            "50 %",
            "25 %",
            "75 %"
          ],
          "answer": 0,
          "hint": "Primera ley de Mendel (uniformidad).",
          "explain": "Todos los hijos heredan A de un progenitor y a del otro (100 % Aa)."
        },
        {
          "q": "En un cruce heterocigoto × homocigoto recesivo (Aa × aa), ¿qué probabilidad hay de obtener descendencia recesiva (aa)?",
          "options": [
            "50 % (1/2)",
            "25 % (1/4)",
            "75 % (3/4)",
            "0 %"
          ],
          "answer": 0,
          "hint": "Cruce prueba o retrocruzamiento.",
          "explain": "Los gametos de Aa son A y a; al cruzarse con a dan 50 % Aa y 50 % aa."
        },
        {
          "q": "Si la secuencia de una cadena molde de ADN es 3'-TAC GGA-5', ¿cuál es su cadena complementaria de ADN?",
          "options": [
            "5'-ATG CCT-3'",
            "5'-AUG CCU-3'",
            "5'-TAC GGA-3'",
            "5'-GCA TTC-3'"
          ],
          "answer": 0,
          "hint": "Complementariedad antiparalela en ADN: A-T y C-G.",
          "explain": "A→T, T→A, C→G, G→C en el ADN."
        },
        {
          "q": "¿En qué fase del ciclo celular se duplica el ADN antes de la división?",
          "options": [
            "Fase S (Interfase)",
            "Metafase",
            "Anafase",
            "Telofase"
          ],
          "answer": 0,
          "hint": "S significa síntesis.",
          "explain": "Durante la fase S de la interfase ocurre la replicación del ADN."
        },
        {
          "q": "¿En qué fase de la mitosis los cromosomas se alinean en el ecuador de la célula?",
          "options": [
            "Metafase",
            "Profase",
            "Anafase",
            "Citocinesis"
          ],
          "answer": 0,
          "hint": "Forman la placa ecuatorial.",
          "explain": "En metafase forman la placa ecuatorial."
        },
        {
          "q": "¿Cuántos cromosomas tiene una célula somática humana normal?",
          "options": [
            "46 (23 pares)",
            "23",
            "48",
            "44"
          ],
          "answer": 0,
          "hint": "Dotación diploide (2n) en nuestra especie.",
          "explain": "Las células somáticas humanas son diploides (2n = 46)."
        },
        {
          "q": "¿Qué orgánulo celular realiza la síntesis de proteínas leyendo el ARNm?",
          "options": [
            "Ribosoma",
            "Lisosoma",
            "Aparato de Golgi",
            "Centriolo"
          ],
          "answer": 0,
          "hint": "Carece de membrana y puede estar libre o en el retículo rugoso.",
          "explain": "Los ribosomas traducen el ARNm en cadenas de aminoácidos."
        },
        {
          "q": "¿Qué tipo de herencia determina el grupo sanguíneo AB en humanos?",
          "options": [
            "Codominancia",
            "Herencia recesiva ligada al X",
            "Dominancia completa de O",
            "Herencia mitocondrial"
          ],
          "answer": 0,
          "hint": "Ambos alelos IA e IB se expresan simultáneamente.",
          "explain": "Los alelos IA e IB son codominantes entre sí y dominan sobre i."
        },
        {
          "q": "¿Cuál es la diferencia estructural principal entre una célula procariota y una eucariota?",
          "options": [
            "La procariota carece de membrana nuclear y el ADN está libre en el nucleoide",
            "La procariota tiene mitocondrias pero no ribosomas",
            "La eucariota no tiene membrana plasmática",
            "La procariota realiza siempre la meiosis"
          ],
          "answer": 0,
          "hint": "Piensa en bacterias frente a células animales o vegetales.",
          "explain": "Las células procariotas no tienen núcleo delimitado por membrana ni orgánulos membranosos."
        },
        {
          "q": "¿Qué orgánulo celular se encarga de obtener energía (ATP) mediante la respiración celular?",
          "options": [
            "Mitocondria",
            "Cloroplasto",
            "Vacuola",
            "Retículo endoplasmático liso"
          ],
          "answer": 0,
          "hint": "Presente tanto en células animales como vegetales.",
          "explain": "Las mitocondrias oxidan materia orgánica para sintetizar ATP."
        },
        {
          "q": "¿Qué estructura es exclusiva de las células vegetales frente a las animales?",
          "options": [
            "Pared celular de celulosa y cloroplastos",
            "Mitocondrias y ribosomas",
            "Núcleo y aparato de Golgi",
            "Membrana plasmática y citoesqueleto"
          ],
          "answer": 0,
          "hint": "Permite la fotosíntesis y aporta rigidez.",
          "explain": "Las células vegetales poseen cloroplastos, pared celular de celulosa y una gran vacuola central."
        },
        {
          "q": "¿Cuál es la función principal de los lisosomas en la célula animal?",
          "options": [
            "La digestión celular mediante enzimas hidrolíticas",
            "La síntesis de lípidos de membrana",
            "El transporte de oxígeno",
            "La replicación del ADN nuclear"
          ],
          "answer": 0,
          "hint": "Actúan como el sistema digestivo de la célula.",
          "explain": "Los lisosomas contienen enzimas digestivas que degradan moléculas y orgánulos envejecidos."
        },
        {
          "q": "¿Qué orgánulo modifica, empaqueta y distribuye proteínas y lípidos en vesículas de secreción?",
          "options": [
            "Aparato de Golgi",
            "Nucleolo",
            "Centrosoma",
            "Peroxisoma"
          ],
          "answer": 0,
          "hint": "Está formado por sacos aplanados llamados dictiosomas.",
          "explain": "El aparato de Golgi recibe vesículas del retículo endoplasmático, las madura y las exporta."
        },
        {
          "q": "¿Qué diferencia a la cromatina de los cromosomas?",
          "options": [
            "Son distintos grados de condensación del mismo ADN asociado a histonas",
            "La cromatina es ARN y los cromosomas son proteínas",
            "La cromatina solo existe en bacterias",
            "Los cromosomas están presentes durante toda la interfase"
          ],
          "answer": 0,
          "hint": "Uno está desenrollado para leerse y el otro superenrollado para repartirse.",
          "explain": "En interfase el ADN está descondensado como cromatina; al dividirse la célula se compacta en cromosomas."
        },
        {
          "q": "¿Cómo se denomina la región estrecha donde se unen las dos cromátidas hermanas de un cromosoma metafásico?",
          "options": [
            "Centrómero",
            "Telómero",
            "Cinetocoro",
            "Satélite"
          ],
          "answer": 0,
          "hint": "Divide el cromosoma en brazos cortos y largos.",
          "explain": "El centrómero mantiene unidas las dos cromátidas hermanas hasta la anafase."
        },
        {
          "q": "¿Qué ocurre durante la anafase de la mitosis?",
          "options": [
            "Las cromátidas hermanas se separan y migran hacia polos opuestos",
            "Se forma la envoltura nuclear alrededor de cada grupo de cromosomas",
            "Se duplica el ADN en el núcleo",
            "Los cromosomas homólogos se aparean y sobrecruzan"
          ],
          "answer": 0,
          "hint": "Las fibras del huso acromático tiran de cada cromátida.",
          "explain": "En la anafase mitótica se rompen los centrómeros y cada cromátida hermana va a un polo."
        },
        {
          "q": "¿Cómo se realiza la citocinesis en una célula vegetal?",
          "options": [
            "Mediante la formación de un tabique llamado fragmoplasto en el centro",
            "Por estrangulamiento mediante un anillo contráctil de actina y miosina",
            "Por gemación de la membrana nuclear",
            "No existe citocinesis en vegetales"
          ],
          "answer": 0,
          "hint": "La pared celular rígida impide el estrangulamiento.",
          "explain": "Vesículas del aparato de Golgi se fusionan en el ecuador formando el fragmoplasto y la nueva pared."
        },
        {
          "q": "¿En qué fase de la meiosis ocurre el sobrecruzamiento (entrecruzamiento) entre cromosomas homólogos?",
          "options": [
            "Profase I",
            "Metafase II",
            "Anafase I",
            "Telofase II"
          ],
          "answer": 0,
          "hint": "Es clave para generar variabilidad genética en los gametos.",
          "explain": "Durante la profase I los cromosomas homólogos se aparean (tétradas) e intercambian fragmentos de ADN."
        },
        {
          "q": "¿Qué se separa durante la anafase I de la meiosis?",
          "options": [
            "Los cromosomas homólogos completos (cada uno con dos cromátidas)",
            "Las cromátidas hermanas",
            "Los ribosomas y mitocondrias",
            "Las bases nitrogenadas del ADN"
          ],
          "answer": 0,
          "hint": "Es la división reduccional que pasa de 2n a n.",
          "explain": "En la anafase I migran cromosomas homólogos enteros a polos opuestos, reduciendo a la mitad la dotación."
        },
        {
          "q": "¿Qué es un alelo y qué es el locus de un gen?",
          "options": [
            "Un alelo es una variante de un gen; el locus es el lugar físico que ocupa en el cromosoma",
            "El locus es una mutación; el alelo es el núcleo celular",
            "Ambos significan el conjunto de todos los cromosomas",
            "El alelo es un lípido y el locus es un ARN"
          ],
          "answer": 0,
          "hint": "Cada cromosoma homólogo lleva un alelo en el mismo locus.",
          "explain": "El locus es la posición del gen y los alelos son las distintas formas alternativas de ese gen."
        },
        {
          "q": "¿Qué proporción fenotípica se obtiene en la F2 de un cruce dihíbrido (AaBb × AaBb) con dominancia completa e independencia de genes?",
          "options": [
            "9 : 3 : 3 : 1",
            "3 : 1",
            "1 : 2 : 1",
            "1 : 1 : 1 : 1"
          ],
          "answer": 0,
          "hint": "Tercera Ley de Mendel (transmisión independiente).",
          "explain": "De 16 combinaciones posibles, 9 muestran ambos rasgos dominantes, 3 y 3 uno dominante y otro recesivo, y 1 ambos recesivos."
        },
        {
          "q": "En la herencia intermedia (rojo RR, blanco BB, rosa RB), ¿qué fenotipos aparecen al cruzar dos plantas rosas (RB × RB)?",
          "options": [
            "25 % rojas, 50 % rosas y 25 % blancas",
            "75 % rojas y 25 % blancas",
            "100 % rosas",
            "50 % rojas y 50 % blancas"
          ],
          "answer": 0,
          "hint": "En herencia intermedia, el heterocigoto muestra un fenotipo intermedio.",
          "explain": "La proporción genotípica y fenotípica coincide: 1 RR (roja) : 2 RB (rosa) : 1 BB (blanca)."
        },
        {
          "q": "¿Por qué las enfermedades recesivas ligadas al cromosoma X (como el daltonismo o la hemofilia) son más frecuentes en hombres que en mujeres?",
          "options": [
            "Porque los hombres solo tienen un cromosoma X (XY) y basta un alelo recesivo para manifestar la enfermedad",
            "Porque el cromosoma Y transmite directamente el alelo enfermo",
            "Porque las mujeres no tienen cromosoma X",
            "Porque son mutaciones exclusivas de los espermatozoides"
          ],
          "answer": 0,
          "hint": "Las mujeres (XX) necesitan dos copias recesivas para padecerla; con una son portadoras sanas.",
          "explain": "Al ser hemicigóticos para el cromosoma X, los varones expresan cualquier alelo presente en su único X."
        },
        {
          "q": "¿Cuál es la causa genética más habitual del síndrome de Down?",
          "options": [
            "Trisomía del par 21 (tres cromosomas 21 en lugar de dos)",
            "Monosomía del cromosoma X (45, X0)",
            "Trisomía del par sexual (47, XXY)",
            "Una mutación puntual en la hemoglobina"
          ],
          "answer": 0,
          "hint": "La célula tiene 47 cromosomas en total.",
          "explain": "Se produce por una no disyunción meiótica que deja tres copias del cromosoma 21."
        },
        {
          "q": "¿Por qué se dice que la replicación del ADN es semiconservativa?",
          "options": [
            "Porque cada molécula hija conserva una hebra original y sintetiza una hebra nueva complementaria",
            "Porque solo se copia la mitad de los genes de la célula",
            "Porque ocurre únicamente en las células sexuales",
            "Porque utiliza ARN como molde definitivo"
          ],
          "answer": 0,
          "hint": "Demostrado por Meselson y Stahl.",
          "explain": "Las dos hebras parentales se separan y cada una sirve de molde para una cadena nueva."
        },
        {
          "q": "Si un fragmento de ADN molde es 3'-TAC CGT-5', ¿qué secuencia de ARNm se transcribirá?",
          "options": [
            "5'-AUG GCA-3'",
            "5'-ATG GCA-3'",
            "5'-UAC CGU-3'",
            "5'-TAC CGT-3'"
          ],
          "answer": 0,
          "hint": "En el ARN no hay Timina; frente a A se coloca Uracilo (U).",
          "explain": "T→A, A→U, C→G, G→C; por tanto 3'-TAC CGT-5' transcribe 5'-AUG GCA-3'."
        },
        {
          "q": "¿Qué significa que el código genético sea degenerado (redundante) y casi universal?",
          "options": [
            "Que varios codones codifican el mismo aminoácido y que casi todos los seres vivos usan las mismas reglas",
            "Que cambia cada generación y solo sirve para animales",
            "Que no existen codones de inicio ni de parada",
            "Que el ADN se traduce directamente a lípidos"
          ],
          "answer": 0,
          "hint": "Hay 64 codones para 20 aminoácidos y permite transgénicos.",
          "explain": "La redundancia protege frente a algunas mutaciones y la universalidad apoya el origen común de la vida."
        },
        {
          "q": "¿Por qué las mutaciones por inserción o deleción de un nucleótido suelen alterar más la proteína que una sustitución?",
          "options": [
            "Porque desplazan la pauta de lectura de todos los codones posteriores",
            "Porque destruyen los ribosomas",
            "Porque convierten el ADN en lípidos",
            "Porque impiden la fotosíntesis"
          ],
          "answer": 0,
          "hint": "Cambian los tripletes a partir del punto afectado.",
          "explain": "Alterar el marco de lectura modifica los aminoácidos siguientes o introduce paradas prematuras."
        },
        {
          "q": "¿Para qué se utiliza la técnica de la PCR y qué es la tecnología CRISPR-Cas9?",
          "options": [
            "La PCR copia millones de veces un fragmento de ADN; CRISPR-Cas9 permite editar secuencias concretas del genoma",
            "La PCR tiñe células; CRISPR-Cas9 fabrica proteínas en el estómago",
            "La PCR mide terremotos; CRISPR-Cas9 clona plantas por esquejes",
            "Ambas sirven para contar cromosomas al microscopio"
          ],
          "answer": 0,
          "hint": "Dos herramientas clave de la biología molecular y biotecnología actual.",
          "explain": "La PCR amplifica ADN in vitro y CRISPR-Cas9 corta y edita genes de forma dirigida."
        },
        {
          "q": "Si una molécula de ADN bicatenario contiene un 20 % de Adenina (A), ¿qué porcentaje de Citosina (C) tendrá?",
          "options": [
            "30 %",
            "20 %",
            "40 %",
            "60 %"
          ],
          "answer": 0,
          "hint": "Ley de Chargaff: A = T y C = G, sumando 100 %.",
          "explain": "Si A = 20 %, entonces T = 20 % (40 % entre ambas). El 60 % restante se reparte a partes iguales: 30 % C y 30 % G."
        }
      ]
    },
    {
      "id": "evolucion_origen",
      "title": "2. Origen de la Vida, Evolución y Geología Histórica",
      "summary": "Hipótesis prebióticas, endosimbiosis, lamarckismo, darwinismo, neodarwinismo, deriva genética, pruebas evolutivas, estratigrafía y eras geológicas.",
      "flashcards": [
        {
          "concept": "Selección natural",
          "detail": "Supervivencia y reproducción diferencial de los mejor adaptados."
        },
        {
          "concept": "Homólogos vs. Análogos",
          "detail": "Homólogos: mismo origen evolutivo. Análogos: misma función, distinto origen."
        },
        {
          "concept": "Superposición de estratos",
          "detail": "En series no deformadas, los estratos inferiores son más antiguos."
        }
      ],
      "questions": [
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
          "q": "¿Cómo se denominan los órganos con el mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena)?",
          "options": [
            "Órganos homólogos",
            "Órganos análogos",
            "Órganos vestigiales",
            "Estructuras artificiales"
          ],
          "answer": 0,
          "hint": "Comparten estructura ósea básica heredada de un antepasado común.",
          "explain": "Indican evolución divergente a partir de un ancestro común."
        },
        {
          "q": "¿En qué se diferenciaba la teoría evolutiva de Lamarck de la de Darwin?",
          "options": [
            "Lamarck defendía que los caracteres adquiridos se heredan y la función crea el órgano; Darwin propuso la selección natural",
            "Lamarck negaba que las especies cambiaran con el tiempo",
            "Darwin creía que los organismos cambian por voluntad propia",
            "Lamarck descubrió las leyes de la genética mendeliana"
          ],
          "answer": 0,
          "hint": "El ejemplo clásico del cuello de las jirafas.",
          "explain": "Lamarck proponía la herencia de los caracteres adquiridos; Darwin, la selección natural sobre variaciones heredables."
        },
        {
          "q": "¿Qué aporta el neodarwinismo (teoría sintética) a la teoría original de Darwin?",
          "options": [
            "Integra la selección natural con la genética mendeliana, las mutaciones y la recombinación",
            "Sustituye la selección natural por el fijismo",
            "Afirma que la evolución solo ocurre en plantas",
            "Demuestra que el ambiente modifica directamente los genes según la necesidad"
          ],
          "answer": 0,
          "hint": "Explica el origen de la variabilidad que Darwin no conocía.",
          "explain": "El neodarwinismo explica que la variabilidad surge por mutaciones y meiosis, y evoluciona la población."
        },
        {
          "q": "¿Qué son los órganos vestigiales (como el coxis o las muelas del juicio en humanos)?",
          "options": [
            "Estructuras atrofiadas que fueron funcionales en antepasados evolutivos",
            "Órganos recién formados que aún no funcionan",
            "Órganos análogos fruto de la convergencia",
            "Estructuras exclusivas de embriones de peces"
          ],
          "answer": 0,
          "hint": "Constituyen una prueba anatómica de la evolución.",
          "explain": "Los órganos vestigiales evidencian el parentesco con ancestros en los que sí cumplían una función."
        },
        {
          "q": "¿Qué indican las pruebas bioquímicas y moleculares de la evolución?",
          "options": [
            "Que cuanto mayor es el parecido en secuencias de ADN y proteínas entre dos especies, más cercano es su ancestro común",
            "Que todas las especies tienen exactamente la misma secuencia de ADN",
            "Que los fósiles están hechos de proteínas intactas",
            "Que las bacterias son más complejas que los mamíferos"
          ],
          "answer": 0,
          "hint": "Se comparan moléculas como el citocromo c o la hemoglobina.",
          "explain": "La similitud molecular permite reconstruir árboles filogenéticos con gran precisión."
        },
        {
          "q": "¿Qué es la especiación?",
          "options": [
            "El proceso evolutivo por el que a partir de una especie ancestral surgen dos o más especies reproductivamente aisladas",
            "La extinción de todos los individuos de un ecosistema",
            "La adaptación individual de un animal al frío",
            "El cruce entre un caballo y un burro"
          ],
          "answer": 0,
          "hint": "Suele iniciarse con un aislamiento geográfico que impide el flujo génico.",
          "explain": "Cuando dos poblaciones quedan aisladas acumulan diferencias genéticas hasta no poder tener descendencia fértil entre sí."
        },
        {
          "q": "¿Qué son los fósiles guía (o fósiles característicos)?",
          "options": [
            "Fósiles de especies que vivieron durante un periodo geológico corto pero tuvieron amplia distribución geográfica",
            "Fósiles de especies que llevan cientos de millones de años sin cambiar",
            "Huellas actuales de animales en el barro",
            "Minerales brillantes usados para orientarse"
          ],
          "answer": 0,
          "hint": "Ejemplo: trilobites en el Paleozoico o ammonites en el Mesozoico.",
          "explain": "Los fósiles guía permiten datar con precisión relativa los estratos en los que aparecen."
        },
        {
          "q": "¿Qué principio geológico establece que, en una serie estratigráfica no deformada, los estratos inferiores son más antiguos que los superiores?",
          "options": [
            "Principio de superposición de los estratos",
            "Principio del actualismo",
            "Principio de isostasia",
            "Ley de Hardy-Weinberg"
          ],
          "answer": 0,
          "hint": "Los sedimentos se depositan capa sobre capa.",
          "explain": "El principio de superposición permite establecer el orden cronológico relativo de las rocas sedimentarias."
        },
        {
          "q": "¿En qué era geológica se diversificaron los dinosaurios y aparecieron las primeras aves y plantas con flores?",
          "options": [
            "Mesozoico",
            "Paleozoico",
            "Precámbrico",
            "Cenozoico"
          ],
          "answer": 0,
          "hint": "Comprende los periodos Triásico, Jurásico y Cretácico.",
          "explain": "El Mesozoico es conocido como la era de los reptiles y finalizó hace 66 millones de años."
        },
        {
          "q": "¿Qué evento marcó el límite entre el Mesozoico y el Cenozoico hace unos 66 millones de años?",
          "options": [
            "La extinción masiva que acabó con los dinosaurios no avianos, asociada al impacto de un gran asteroide",
            "La aparición de las primeras bacterias fotosintéticas",
            "La formación de Pangea",
            "El origen de la especie humana"
          ],
          "answer": 0,
          "hint": "El cráter de Chicxulub en Yucatán es una prueba clave.",
          "explain": "Esta extinción permitió la posterior radiación adaptativa de los mamíferos en el Cenozoico."
        },
        {
          "q": "¿Qué son los estromatolitos y cuál es su importancia en la historia de la Tierra?",
          "options": [
            "Estructuras rocosas formadas por cianobacterias fotosintéticas que liberaron el oxígeno primitivo a la atmósfera",
            "Meteoritos ricos en hierro caídos en el Cenozoico",
            "Fósiles de los primeros dinosaurios voladores",
            "Cristales volcánicos de obsidiana"
          ],
          "answer": 0,
          "hint": "Datan del Precámbrico y cambiaron la composición atmosférica terrestre.",
          "explain": "La fotosíntesis oxigénica de las cianobacterias permitió la acumulación de O₂ y la formación de la capa de ozono."
        },
        {
          "q": "¿Qué estudia la biogeografía como prueba evolutiva y qué es la radiación adaptativa?",
          "options": [
            "La biogeografía estudia la distribución geográfica de especies; la radiación adaptativa es la diversificación rápida hacia distintos nichos",
            "La biogeografía estudia los volcanes; la radiación adaptativa es la desintegración radiactiva",
            "Ambos términos se refieren solo a la flora polar",
            "La biogeografía estudia los fósiles de peces abisales únicamente"
          ],
          "answer": 0,
          "hint": "Pinzones de Galápagos y colonización de nuevos hábitats.",
          "explain": "El aislamiento geográfico y la disponibilidad de nichos impulsan radiaciones adaptativas."
        },
        {
          "q": "¿Qué diferencia hay entre selección natural y selección artificial?",
          "options": [
            "En la selección natural sobreviven y se reproducen más los mejor adaptados al entorno; en la artificial decide el ser humano",
            "La selección natural solo ocurre en laboratorio",
            "La selección artificial evita cualquier cambio genético",
            "Ambas dependen de las mareas"
          ],
          "answer": 0,
          "hint": "Razas de perros o variedades agrícolas frente a poblaciones silvestres.",
          "explain": "El ser humano selecciona rasgos deseables en la cría o cultivo; la naturaleza filtra según eficacia biológica."
        },
        {
          "q": "¿Qué plantea la hipótesis de Oparin y Haldane sobre el origen de la vida en la Tierra primitiva?",
          "options": [
            "Que compuestos inorgánicos reaccionaron en la atmósfera/océanos primitivos formando moléculas orgánicas complejas hasta dar coacervados/protocélulas",
            "Que la vida llegó en naves espaciales hace 10.000 años",
            "Que las plantas aparecieron antes que las moléculas orgánicas",
            "Que la vida se genera espontáneamente a partir de carne podrida en días"
          ],
          "answer": 0,
          "hint": "Experimentada posteriormente por Miller y Urey.",
          "explain": "Propone una evolución química previa a la evolución biológica a partir de gases y energía de la Tierra primitiva."
        },
        {
          "q": "¿Qué explica la teoría endosimbiótica sobre el origen de las mitocondrias y los cloroplastos?",
          "options": [
            "Que derivan de bacterias aerobias y cianobacterias fotosintéticas engullidas por una célula eucariota ancestral sin ser digeridas",
            "Que se formaron a partir del núcleo celular al dividirse",
            "Que son virus que invaden células vegetales",
            "Que aparecieron por cristalización de sales"
          ],
          "answer": 0,
          "hint": "Tienen su propio ADN circular y ribosomas similares a los bacterianos.",
          "explain": "La endosimbiosis explica el doble membrane-system y el genoma propio de mitocondrias y cloroplastos."
        },
        {
          "q": "¿Qué es la deriva genética?",
          "options": [
            "El cambio en la frecuencia de los alelos de una población debido al azar (como en cuellos de botella o efecto fundador)",
            "El desplazamiento de los continentes sobre el manto",
            "La migración estacional de las aves",
            "La fusión de dos gametos idénticos"
          ],
          "answer": 0,
          "hint": "Su efecto es especialmente notable en poblaciones pequeñas.",
          "explain": "A diferencia de la selección natural, la deriva genética actúa por muestreo aleatorio."
        },
        {
          "q": "¿Qué es el 'efecto cuello de botella' en una población?",
          "options": [
            "Una drástica reducción del tamaño poblacional (por catástrofe o caza) que reduce mucho la variabilidad genética",
            "Un aumento explosivo de individuos por falta de depredadores",
            "La adaptación de plantas a suelos salinos",
            "La formación de un nuevo océano"
          ],
          "answer": 0,
          "hint": "Quedan pocos supervivientes y solo una fracción de los alelos originales.",
          "explain": "El cuello de botella empobrece el acervo génico y aumenta el riesgo de endogamia y vulnerabilidad."
        },
        {
          "q": "¿Qué es una prueba embriológica de la evolución?",
          "options": [
            "La similitud en las primeras etapas del desarrollo embrionario entre vertebrados distintos",
            "La presencia de plumas en embriones de reptiles",
            "Que todos los embriones tienen el mismo número de células adultas",
            "La ausencia de genes en el embrión"
          ],
          "answer": 0,
          "hint": "Embriones de peces, anfibios, aves y mamíferos comparten rasgos tempranos.",
          "explain": "Compartir rutas básicas de desarrollo embrionario refleja un ancestro común."
        },
        {
          "q": "¿En qué era geológica surgieron los primeros animales con esqueleto duro (explosión cámbrica) y colonizaron la tierra las plantas y anfibios?",
          "options": [
            "Paleozoico",
            "Cenozoico",
            "Hádico",
            "Arcaico"
          ],
          "answer": 0,
          "hint": "Incluye periodos como Cámbrico, Ordovícico, Silúrico, Devónico, Carbonífero y Pérmico.",
          "explain": "Durante el Paleozoico hubo una gran diversificación marina y la conquista del medio terrestre."
        },
        {
          "q": "¿Qué es una discordancia estratigráfica?",
          "options": [
            "Una interrupción en el registro sedimentario debida a erosión o falta de depósito antes de formarse nuevos estratos",
            "Un pliegue simétrico en roca caliza",
            "Una falla normal con salto vertical de 2 metros",
            "Un mineral formado por enfriamiento rápido"
          ],
          "answer": 0,
          "hint": "Indica un 'vacío' de tiempo geológico entre dos conjuntos de rocas.",
          "explain": "Las discordancias ayudan a reconstruir episodios de emersión, erosión y deformación."
        },
        {
          "q": "¿Qué significa el principio del actualismo (o uniformismo) en geología?",
          "options": [
            "Que los procesos geológicos que actúan hoy en la Tierra son los mismos que actuaron en el pasado",
            "Que la Tierra actual no tiene procesos geológicos activos",
            "Que todos los fósiles tienen menos de un millón de años",
            "Que los continentes nunca se han movido"
          ],
          "answer": 0,
          "hint": "'El presente es la clave del pasado'.",
          "explain": "Permite interpretar rocas y relieves antiguos observando cómo actúan ríos, volcanes o glaciares hoy."
        },
        {
          "q": "¿Cuál es la diferencia entre datación relativa y datación absoluta?",
          "options": [
            "La relativa ordena sucesos o estratos (más antiguo/más joven); la absoluta calcula una edad numérica aproximada (ej. mediante isótopos radiactivos)",
            "La absoluta solo usa fósiles y la relativa usa radiocarbono",
            "La relativa da fechas exactas en años y la absoluta no",
            "No existe diferencia entre ambas"
          ],
          "answer": 0,
          "hint": "La desintegración radiactiva es clave en la datación absoluta.",
          "explain": "La estratigrafía y fósiles guía dan edades relativas; los métodos radiométricos aportan edades numéricas."
        }
      ]
    },
    {
      "id": "ecologia_sostenibilidad",
      "title": "3. Ecología, Dinámica de Ecosistemas y Sostenibilidad",
      "summary": "Biotopo y biocenosis, nicho ecológico, relaciones intra e interespecíficas, flujo de energía, ciclos de materia, sucesiones, impacto ambiental y sostenibilidad.",
      "flashcards": [
        {
          "concept": "Regla del 10 %",
          "detail": "Solo ~10 % de la energía pasa de un nivel trófico al siguiente."
        },
        {
          "concept": "Materia vs. Energía",
          "detail": "La materia se recicla en ciclo cerrado; la energía fluye de forma unidireccional."
        },
        {
          "concept": "Desarrollo sostenible",
          "detail": "Satisfacer necesidades presentes sin comprometer a generaciones futuras."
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
          "q": "¿Qué relación interespecífica beneficia a ambas especies (+/+)?",
          "options": [
            "Mutualismo / Simbiosis",
            "Parasitismo",
            "Depredación",
            "Comensalismo"
          ],
          "answer": 0,
          "hint": "Ejemplo: abejas y plantas con flor, o líquenes.",
          "explain": "En el mutualismo ambos organismos obtienen beneficio."
        },
        {
          "q": "¿Cómo se denominan los organismos autótrofos que fabrican materia orgánica a partir de inorgánica?",
          "options": [
            "Productores",
            "Consumidores primarios",
            "Descomponedores",
            "Carroñeros"
          ],
          "answer": 0,
          "hint": "Constituyen el primer nivel trófico.",
          "explain": "Plantas, algas y cianobacterias forman la base trófica."
        },
        {
          "q": "¿Qué gas es el principal responsable del efecto invernadero intensificado por actividad humana?",
          "options": [
            "Dióxido de carbono (CO₂)",
            "Nitrógeno (N₂)",
            "Argón (Ar)",
            "Helio (He)"
          ],
          "answer": 0,
          "hint": "Se libera masivamente al quemar combustibles fósiles.",
          "explain": "El aumento de CO₂ retiene radiación infrarroja en la atmósfera."
        },
        {
          "q": "¿Cuál es la diferencia entre biocenosis y biotopo en un ecosistema?",
          "options": [
            "La biocenosis es el conjunto de seres vivos y el biotopo es el medio físico y sus factores abióticos",
            "La biocenosis es el clima y el biotopo son los animales",
            "Ambos términos significan exactamente lo mismo",
            "El biotopo solo incluye el agua dulce"
          ],
          "answer": 0,
          "hint": "Ecosistema = Biotopo + Biocenosis + relaciones entre ambos.",
          "explain": "La biocenosis es la comunidad biológica y el biotopo el entorno físico-químico que habita."
        },
        {
          "q": "¿Qué es el nicho ecológico de una especie?",
          "options": [
            "La función o papel que desempeña una especie en el ecosistema (qué come, cuándo actúa, cómo se relaciona)",
            "Únicamente el lugar físico donde duerme",
            "El número total de individuos de la especie",
            "Una cueva excavada en la roca"
          ],
          "answer": 0,
          "hint": "Se suele comparar con la función de la especie, mientras el hábitat es el lugar donde vive.",
          "explain": "El nicho ecológico abarca todas las condiciones y recursos que utiliza una especie para sobrevivir."
        },
        {
          "q": "¿Cómo circula la materia y cómo fluye la energía en un ecosistema?",
          "options": [
            "La materia sigue un ciclo cerrado (se recicla) y la energía sigue un flujo abierto unidireccional",
            "Tanto la materia como la energía siguen ciclos cerrados",
            "La energía se recicla completamente y la materia se pierde al espacio",
            "Ambos fluyen únicamente de los carnívoros a las plantas"
          ],
          "answer": 0,
          "hint": "El Sol aporta energía continuamente y los descomponedores reciclan la materia.",
          "explain": "La energía entra como luz solar y se disipa en calor; los elementos químicos se reciclan constantemente."
        },
        {
          "q": "¿Qué relación interespecífica existe entre el tiburón y el pez rémora que aprovecha restos sin perjudicarle (+/0)?",
          "options": [
            "Comensalismo",
            "Parasitismo",
            "Mutualismo",
            "Competencia"
          ],
          "answer": 0,
          "hint": "Una especie obtiene beneficio y la otra ni gana ni pierde.",
          "explain": "En el comensalismo (+/0) el comensal aprovecha alimento o transporte sin causar daño al hospedador."
        },
        {
          "q": "¿Qué es una relación intraespecífica colonial?",
          "options": [
            "Individuos de la misma especie que viven físicamente unidos formando un organismo común, como los corales",
            "Individuos que se reúnen solo para migrar en invierno",
            "Un grupo familiar con un macho, una hembra y sus crías",
            "Dos especies diferentes que compiten por el agua"
          ],
          "answer": 0,
          "hint": "Proceden de un mismo progenitor por reproducción asexual.",
          "explain": "Las colonias (como corales o pólipos) están formadas por individuos unidos anatómicamente."
        },
        {
          "q": "¿Qué es la eutrofización de un lago o embalse?",
          "options": [
            "El exceso de nutrientes (nitratos y fosfatos) que provoca proliferación masiva de algas, agotamiento de oxígeno y muerte de fauna",
            "La congelación superficial del agua en invierno",
            "La purificación natural del agua por filtración en arena",
            "La evaporación completa por sequía"
          ],
          "answer": 0,
          "hint": "Suele deberse al vertido de fertilizantes agrícolas y detergentes.",
          "explain": "Al morir las algas proliferantes, las bacterias aerobias consumen el oxígeno disuelto provocando anoxia."
        },
        {
          "q": "¿Qué es la bioacumulación y biomagnificación en las cadenas tróficas?",
          "options": [
            "El aumento progresivo de la concentración de sustancias tóxicas no degradables (como mercurio o DDT) al subir de nivel trófico",
            "La acumulación de glucosa en las hojas durante la noche",
            "El aumento del tamaño de las plantas en bosques tropicales",
            "La reproducción acelerada de los descomponedores"
          ],
          "answer": 0,
          "hint": "Los superdepredadores sufren las mayores concentraciones de tóxicos.",
          "explain": "Al no excretarse ni degradarse, los contaminantes liposolubles se concentran en cada eslabón superior."
        },
        {
          "q": "¿Qué diferencia existe entre una sucesión ecológica primaria y una secundaria?",
          "options": [
            "La primaria parte de un sustrato sin suelo ni vida previa; la secundaria ocurre tras una perturbación donde ya existía suelo",
            "La primaria ocurre en el mar y la secundaria en tierra firme",
            "La primaria dura 1 año y la secundaria 10.000 años",
            "En la secundaria nunca vuelven a crecer plantas"
          ],
          "answer": 0,
          "hint": "La presencia previa de suelo desarrollado y semillas acelera mucho la secundaria.",
          "explain": "La sucesión primaria coloniza sustratos desnudos; la secundaria regenera ecosistemas alterados."
        },
        {
          "q": "¿Qué función cumple la capa de ozono estratosférica para los seres vivos?",
          "options": [
            "Absorbe la mayor parte de la radiación ultravioleta (UV) dañina procedente del Sol",
            "Produce el oxígeno que respiramos",
            "Evita las erupciones volcánicas",
            "Regula las mareas oceánicas"
          ],
          "answer": 0,
          "hint": "Los gases CFC provocaron su adelgazamiento.",
          "explain": "El ozono estratosférico filtra la radiación UV-B y UV-C que daña el ADN."
        },
        {
          "q": "¿Qué son las bacterias fijadoras de nitrógeno (como Rhizobium en raíces de leguminosas)?",
          "options": [
            "Bacterias capaces de transformar el nitrógeno atmosférico (N₂) en compuestos nitrogenados asimilables por las plantas",
            "Bacterias que destruyen toda la materia orgánica del bosque",
            "Algas que producen metano en los océanos",
            "Hongos parásitos de los cereales"
          ],
          "answer": 0,
          "hint": "Forman una simbiosis mutualista en los nódulos radicales de las leguminosas.",
          "explain": "El N₂ atmosférico es inerte para las plantas; estas bacterias lo convierten en formas asimilables."
        },
        {
          "q": "¿Qué es la huella ecológica?",
          "options": [
            "El área de territorio ecológicamente productivo necesaria para producir los recursos que consume una población y absorber sus residuos",
            "La marca fósil que deja un dinosaurio en el barro",
            "La cantidad de lluvia anual de una región",
            "El número de especies endémicas de una isla"
          ],
          "answer": 0,
          "hint": "Se mide en hectáreas globales por habitante y año.",
          "explain": "La huella ecológica mide el impacto ambiental de nuestro consumo frente a la biocapacidad."
        },
        {
          "q": "¿Qué es una especie invasora?",
          "options": [
            "Una especie exótica introducida fuera de su área natural que se establece, se expande y amenaza la biodiversidad nativa",
            "Cualquier especie autóctona que aumenta su población en primavera",
            "Una especie fósil descubierta recientemente",
            "Un animal doméstico en una granja"
          ],
          "answer": 0,
          "hint": "Ejemplo en España: el mejillón cebra, el galápago de Florida o el avispón asiático.",
          "explain": "Las especies invasoras son una de las principales causas de pérdida de biodiversidad."
        },
        {
          "q": "¿Por qué las pirámides tróficas de energía nunca pueden ser invertidas?",
          "options": [
            "Porque la energía disponible disminuye en cada nivel trófico al perderse ~90 % en cada paso",
            "Porque siempre hay más carnívoros que plantas",
            "Porque solo miden el peso seco de los descomponedores",
            "Porque solo existen en ecosistemas acuáticos"
          ],
          "answer": 0,
          "hint": "Reflejan el flujo energético y la pérdida de calor metabólico.",
          "explain": "Cada nivel trófico dispone siempre de menos energía que el inferior, por lo que la pirámide energética es siempre recta."
        },
        {
          "q": "¿Qué se entiende por desarrollo sostenible?",
          "options": [
            "Satisfacer las necesidades del presente sin comprometer la capacidad de las futuras generaciones para satisfacer las suyas",
            "Detener toda actividad económica e industrial",
            "Explotar todos los recursos fósiles antes de que se agoten",
            "Sustituir todos los bosques por cultivos intensivos"
          ],
          "answer": 0,
          "hint": "Equilibra progreso económico, bienestar social y conservación ambiental.",
          "explain": "Busca un uso responsable de recursos respetando los límites de regeneración del planeta."
        },
        {
          "q": "¿Qué diferencia hay entre el efecto invernadero natural y el calentamiento global antrópico?",
          "options": [
            "El natural mantiene una temperatura habitable en la Tierra; el antrópico es el calentamiento adicional por exceso de gases emitidos",
            "El efecto invernadero natural es tóxico y debe eliminarse",
            "El calentamiento global se debe solo a la órbita terrestre",
            "No existe relación entre ambos"
          ],
          "answer": 0,
          "hint": "Sin efecto invernadero natural la media terrestre sería mucho más fría.",
          "explain": "El problema actual es la intensificación acelerada del efecto invernadero por emisiones humanas."
        },
        {
          "q": "¿Cómo se denomina la relación en la que un organismo vive a expensas de otro causándole perjuicio sin matarlo de inmediato (+/-)?",
          "options": [
            "Parasitismo",
            "Depredación",
            "Mutualismo",
            "Inquilinismo"
          ],
          "answer": 0,
          "hint": "Ejemplos: garrapatas, tenias o el muérdago.",
          "explain": "El parásito obtiene alimento del hospedador debilitándolo, pero le conviene mantenerlo vivo."
        },
        {
          "q": "¿Qué es la biodiversidad y cuáles son sus tres niveles principales?",
          "options": [
            "La variedad de vida en la Tierra: diversidad genética, diversidad de especies y diversidad de ecosistemas",
            "Solo el número de especies de mamíferos y aves",
            "Únicamente las especies en peligro de extinción",
            "La cantidad de agua dulce en los glaciares"
          ],
          "answer": 0,
          "hint": "Abarca genes dentro de una especie, especies y hábitats.",
          "explain": "La biodiversidad incluye la variabilidad genética, la riqueza de especies y los ecosistemas."
        },
        {
          "q": "¿Qué factor abiótico es el principal limitante de la fotosíntesis en los ecosistemas marinos profundos (zona afótica)?",
          "options": [
            "La luz solar",
            "La salinidad",
            "La presencia de agua",
            "La gravedad"
          ],
          "answer": 0,
          "hint": "En profundidad la luz solar se atenúa hasta desaparecer.",
          "explain": "Sin luz solar no puede realizarse la fotosíntesis en la zona afótica."
        },
        {
          "q": "¿Qué es una red trófica y en qué se diferencia de una cadena trófica?",
          "options": [
            "Una red trófica interconecta varias cadenas tróficas reales de un ecosistema, mostrando que muchas especies tienen varias dietas",
            "Una red trófica es exclusiva de los ríos y una cadena de los bosques",
            "En una cadena trófica no hay productores",
            "No hay diferencia alguna"
          ],
          "answer": 0,
          "hint": "Representa de forma más realista las relaciones alimentarias.",
          "explain": "Los ecosistemas reales contienen múltiples interacciones cruzadas entre distintos organismos."
        },
        {
          "q": "¿Qué es un servicio ecosistémico de regulación (como los humedales o bosques de ribera)?",
          "options": [
            "Un beneficio natural como la filtración del agua, regulación climática o control de inundaciones",
            "La venta de madera o pesca comercial",
            "El turismo de aventura en montañas",
            "La construcción de carreteras"
          ],
          "answer": 0,
          "hint": "Ayudan a mantener el equilibrio ambiental y proteger poblaciones.",
          "explain": "Los ecosistemas regulan procesos clave como el ciclo hídrico, la erosión o la captura de carbono."
        }
      ]
    },
    {
      "id": "tectonica_riesgos",
      "title": "4. Dinámica Terrestre, Tectónica de Placas y Riesgos Geológicos",
      "summary": "Deriva continental, estructura interna de la Tierra, bordes divergentes, convergentes y transformantes, puntos calientes, ondas sísmicas, vulcanismo, relieve y prevención de riesgos.",
      "flashcards": [
        {
          "concept": "Bordes de placa",
          "detail": "Divergente (dorsal), convergente (subducción/colisión) y transformante (falla)."
        },
        {
          "concept": "Hipocentro vs. Epicentro",
          "detail": "Hipocentro: foco interior del seísmo. Epicentro: proyección en superficie."
        },
        {
          "concept": "Riesgo geológico",
          "detail": "Depende de peligrosidad, exposición y vulnerabilidad."
        }
      ],
      "questions": [
        {
          "q": "¿Qué son las placas litosféricas?",
          "options": [
            "Fragmentos rígidos de litosfera que se desplazan sobre el manto sublitosférico/astenosfera",
            "Capas de la atmósfera",
            "Nubes de ceniza volcánica",
            "Corrientes marinas profundas"
          ],
          "answer": 0,
          "hint": "Tectónica de placas.",
          "explain": "La litosfera está dividida en placas cuyo movimiento origina terremotos, volcanes y cordilleras."
        },
        {
          "q": "¿Qué ocurre en un borde divergente (como una dorsal oceánica)?",
          "options": [
            "Dos placas litosféricas se separan y asciende magma creando nueva litosfera oceánica",
            "Dos placas chocan formando una fosa profunda",
            "Dos placas se deslizan lateralmente sin cambiar su área",
            "Se detiene toda actividad térmica interna"
          ],
          "answer": 0,
          "hint": "También llamado borde constructivo.",
          "explain": "En las dorsales oceánicas se genera nueva corteza oceánica al separarse las placas."
        },
        {
          "q": "¿Qué pruebas aportó Alfred Wegener para formular su teoría de la Deriva Continental?",
          "options": [
            "Pruebas geográficas (encaje de continentes), paleontológicas (fósiles idénticos separados por océanos), geológicas y paleoclimáticas",
            "Imágenes de satélite del movimiento actual de las placas",
            "El estudio de las ondas sísmicas en el núcleo externo",
            "La datación del fondo oceánico con sonar"
          ],
          "answer": 0,
          "hint": "Wegener propuso que existió un supercontinente llamado Pangea.",
          "explain": "Wegener reunió múltiples evidencias en superficie, aunque no supo explicar el mecanismo motor."
        },
        {
          "q": "¿Cuál es la diferencia general entre la corteza continental y la corteza oceánica?",
          "options": [
            "La continental es más gruesa, menos densa y más antigua; la oceánica es más delgada, más densa y más joven",
            "La oceánica tiene 70 km de espesor y está formada por granito",
            "La continental se crea en las dorsales oceánicas",
            "Ambas tienen exactamente la misma densidad y antigüedad"
          ],
          "answer": 0,
          "hint": "Por su mayor densidad, la litosfera oceánica suele subducir.",
          "explain": "La corteza oceánica es más delgada y densa que la continental, y se renueva en las dorsales."
        },
        {
          "q": "¿Qué capa interna de la Tierra es líquida y genera el campo magnético terrestre?",
          "options": [
            "Núcleo externo",
            "Núcleo interno",
            "Manto superior",
            "Corteza continental"
          ],
          "answer": 0,
          "hint": "Está compuesto principalmente por hierro y níquel fundidos.",
          "explain": "Las ondas sísmicas S no atraviesan el núcleo externo, demostrando su estado líquido."
        },
        {
          "q": "¿Qué ocurre en una zona de subducción (borde convergente)?",
          "options": [
            "Una placa litosférica densa se hunde bajo otra hacia el manto, generando fosas, terremotos y vulcanismo",
            "Dos placas se separan formando un valle de rift",
            "Dos placas se deslizan lateralmente sin destruir litosfera",
            "Se forma un atolón de coral sin actividad sísmica"
          ],
          "answer": 0,
          "hint": "Ejemplo: la fosa de Perú-Chile y la cordillera de los Andes.",
          "explain": "En la subducción se destruye litosfera oceánica y se produce intensa sismicidad y magmatismo."
        },
        {
          "q": "¿Cómo se formó la cordillera del Himalaya?",
          "options": [
            "Por la colisión continental entre la placa Índica y la placa Euroasiática",
            "Por la separación de dos placas oceánicas",
            "Por una falla transformante como la de San Andrés",
            "Por un punto caliente submarino"
          ],
          "answer": 0,
          "hint": "Choque entre dos masas continentales de baja densidad.",
          "explain": "El choque entre dos litosferas continentales pliega y eleva materiales formando grandes cordilleras."
        },
        {
          "q": "¿Qué caracteriza a una falla transformante (borde pasivo o conservativo), como la falla de San Andrés?",
          "options": [
            "Dos placas se desplazan lateralmente en sentidos opuestos, generando terremotos sin crear ni destruir litosfera",
            "Asciende magma continuamente formando islas volcánicas",
            "Se forman grandes fosas oceánicas",
            "No existe actividad sísmica"
          ],
          "answer": 0,
          "hint": "El rozamiento entre bloques acumula tensión que se libera bruscamente.",
          "explain": "En los bordes transformantes hay desplazamiento horizontal con sismos."
        },
        {
          "q": "¿Cómo se originan archipiélagos volcánicos intraplaca como las islas Hawái?",
          "options": [
            "Por el desplazamiento de una placa litosférica sobre un punto caliente (pluma térmica profunda del manto)",
            "Por la subducción de África bajo Europa",
            "Por la erosión glaciar del fondo marino",
            "Por el impacto de meteoritos"
          ],
          "answer": 0,
          "hint": "El punto caliente permanece fijo mientras la placa se mueve sobre él.",
          "explain": "El punto caliente perfora la placa en movimiento formando una cadena de volcanes de distinta edad."
        },
        {
          "q": "¿Qué diferencia hay entre el hipocentro (foco) y el epicentro de un terremoto?",
          "options": [
            "El hipocentro es el punto interior donde se origina la rotura; el epicentro es el punto de la superficie situado en su vertical",
            "El epicentro está en el núcleo y el hipocentro en la atmósfera",
            "El hipocentro mide los daños y el epicentro la energía",
            "Son exactamente el mismo punto"
          ],
          "answer": 0,
          "hint": "Epi- significa 'sobre' o 'encima'.",
          "explain": "Las ondas sísmicas parten del hipocentro subterráneo y llegan primero al epicentro en superficie."
        },
        {
          "q": "¿Qué diferencia a la magnitud de un terremoto de su intensidad (escala macrosísmica)?",
          "options": [
            "La magnitud mide la energía liberada en el foco; la intensidad mide los efectos y daños observados en superficie",
            "La intensidad usa sismógrafos y la magnitud encuestas a vecinos",
            "La magnitud se expresa en números romanos y la intensidad en julios",
            "Ambas miden exactamente lo mismo"
          ],
          "answer": 0,
          "hint": "Un seísmo tiene una única magnitud, pero su intensidad varía según el lugar.",
          "explain": "La magnitud cuantifica la energía en el origen; la intensidad evalúa el impacto local."
        },
        {
          "q": "¿Qué tipo de erupción volcánica suele ser más explosiva?",
          "options": [
            "La de magmas viscosos y ricos en sílice y gases",
            "La de magmas muy fluidos y pobres en gases",
            "Las erupciones submarinas tranquilas",
            "Los géiseres de agua caliente"
          ],
          "answer": 0,
          "hint": "La alta viscosidad dificulta la salida suave de los gases.",
          "explain": "Los magmas viscosos retienen gases y favorecen erupciones más explosivas."
        },
        {
          "q": "¿Cuál es el motor principal que impulsa el movimiento de las placas litosféricas?",
          "options": [
            "El calor interno de la Tierra (corrientes de convección en el manto y arrastre de la placa que subduce)",
            "La fuerza del viento sobre los océanos",
            "La rotación de la Luna alrededor del Sol",
            "La presión atmosférica"
          ],
          "answer": 0,
          "hint": "Procede del calor interno terrestre.",
          "explain": "La energía geotérmica genera convección en el manto y fuerzas de arrastre en las placas."
        },
        {
          "q": "¿Qué son las ondas sísmicas P y S?",
          "options": [
            "Ondas internas; las P (primarias) son más rápidas y atraviesan sólidos y fluidos, mientras las S (secundarias) solo atraviesan sólidos",
            "Ondas marinas provocadas por huracanes",
            "Ondas superficiales que solo viajan por el aire",
            "Las S son más rápidas que las P y atraviesan el núcleo líquido"
          ],
          "answer": 0,
          "hint": "Su comportamiento permitió conocer el interior terrestre.",
          "explain": "Las ondas P viajan por sólidos y líquidos; las S no se propagan por líquidos como el núcleo externo."
        },
        {
          "q": "¿Qué es el bandeado magnético simétrico del fondo oceánico?",
          "options": [
            "Franjas paralelas a las dorsales con polaridad magnética normal e invertida registradas en las rocas al enfriarse",
            "Zonas donde las brújulas dejan de funcionar por completo",
            "Cables submarinos instalados en los océanos",
            "Corrientes de agua fría en los polos"
          ],
          "answer": 0,
          "hint": "Apoyó la expansión del fondo oceánico.",
          "explain": "La simetría magnética a ambos lados de las dorsales muestra que el fondo oceánico se forma allí y se separa."
        },
        {
          "q": "¿Qué es un cratón o escudo continental?",
          "options": [
            "Una región continental muy antigua y geológicamente estable que no ha sufrido deformaciones orogénicas recientes",
            "Un volcán en erupción continua",
            "La fosa más profunda del océano Pacífico",
            "Una placa oceánica recién formada"
          ],
          "answer": 0,
          "hint": "Constituyen núcleos antiguos de los continentes.",
          "explain": "Los cratones conservan rocas continentales antiguas y estables."
        },
        {
          "q": "¿Qué fenómeno ocurre en un rift continental (como el Gran Valle del Rift en África oriental)?",
          "options": [
            "El adelgazamiento y fractura de la litosfera continental por extensión, primer paso hacia la apertura de un nuevo océano",
            "El choque frontal de dos continentes",
            "La desaparición de una dorsal oceánica",
            "La formación de un glaciar permanente"
          ],
          "answer": 0,
          "hint": "Marca el inicio de la fragmentación continental.",
          "explain": "Un rift intracontinental puede evolucionar hasta formar una cuenca oceánica."
        },
        {
          "q": "¿Por qué en los márgenes continentales pasivos suele haber menor actividad sísmica y volcánica que en los activos?",
          "options": [
            "Porque el continente y el fondo oceánico adyacente pertenecen a la misma placa litosférica",
            "Porque allí la corteza es líquida",
            "Porque el agua del océano enfría el manto",
            "Porque no existen sedimentos marinos"
          ],
          "answer": 0,
          "hint": "No coinciden con un límite activo de placa.",
          "explain": "Al no estar en un borde de placa activo, carecen de subducción o colisión directa."
        },
        {
          "q": "¿Qué es el ciclo de Wilson en tectónica de placas?",
          "options": [
            "El ciclo geológico de fragmentación de un supercontinente, apertura de un océano, posterior subducción y nueva colisión continental",
            "El ciclo diario de las mareas",
            "El ciclo del agua entre océanos y continentes",
            "La rotación del núcleo interno"
          ],
          "answer": 0,
          "hint": "Explica la apertura y cierre de océanos a lo largo del tiempo geológico.",
          "explain": "El ciclo de Wilson describe cómo se abren y cierran cuencas oceánicas y se reúnen continentes."
        },
        {
          "q": "¿Qué diferencia hay entre erosión, transporte y sedimentación en el modelado del relieve?",
          "options": [
            "La erosión desgasta y arranca materiales; el transporte los desplaza; la sedimentación los deposita cuando pierde energía el agente",
            "La sedimentación ocurre antes que la meteorización",
            "Son procesos internos impulsados por el magma",
            "Solo ocurren en los desiertos"
          ],
          "answer": 0,
          "hint": "Procesos geológicos externos.",
          "explain": "Los agentes externos modelan el relieve erosionando, transportando y sedimentando materiales."
        },
        {
          "q": "¿Qué es la isostasia?",
          "options": [
            "El equilibrio gravitatorio por el cual la litosfera 'flota' sobre el manto ajustando su altura según su espesor y densidad",
            "La temperatura constante del núcleo terrestre",
            "La alineación de los planetas del sistema solar",
            "Un tipo de roca metamórfica"
          ],
          "answer": 0,
          "hint": "Comparable a un bloque flotando en equilibrio.",
          "explain": "Cambios de carga (como erosión o deshielo glaciar) provocan ajustes verticales isostáticos."
        },
        {
          "q": "¿Qué diferencia hay entre peligrosidad (peligro geológico), vulnerabilidad y riesgo geológico?",
          "options": [
            "La peligrosidad es la probabilidad de que ocurra un fenómeno; la vulnerabilidad es el grado de daño posible; el riesgo combina ambos y la exposición",
            "Significan exactamente lo mismo",
            "El riesgo solo depende de la magnitud del terremoto",
            "La vulnerabilidad es la fuerza del magma"
          ],
          "answer": 0,
          "hint": "Si no hay personas ni bienes expuestos, el riesgo es nulo aunque haya peligro.",
          "explain": "Riesgo = Peligrosidad × Exposición × Vulnerabilidad."
        },
        {
          "q": "¿Qué medida es preventiva (no estructural) frente a riesgos geológicos como inundaciones o deslizamientos?",
          "options": [
            "La ordenación del territorio evitando construir en zonas inundables o laderas inestables",
            "Construir un dique tras una inundación",
            "Reparar carreteras rotas después de un seísmo",
            "Medir la temperatura del agua de mar"
          ],
          "answer": 0,
          "hint": "Evita situar poblaciones y infraestructuras en zonas de peligro.",
          "explain": "La planificación territorial y los mapas de peligrosidad son esenciales para prevenir daños."
        },
        {
          "q": "¿Qué es una falla geológica y cómo se diferencia de un pliegue?",
          "options": [
            "Una falla es una fractura con desplazamiento de bloques en rocas rígidas; un pliegue es una deformación ondulada en rocas plásticas",
            "Un pliegue es una fractura con magma y una falla es un fósil",
            "Ambos ocurren solo en el núcleo terrestre",
            "Una falla siempre forma un volcán"
          ],
          "answer": 0,
          "hint": "Depende del comportamiento mecánico de la roca y condiciones de presión/temperatura.",
          "explain": "Ante esfuerzos tectónicos, las rocas plásticas se pliegan y las rígidas se fracturan en fallas."
        },
        {
          "q": "¿Qué es la meteorización y cuáles son sus dos tipos principales?",
          "options": [
            "La alteración y disgregación de las rocas en superficie; puede ser física (mecánica) o química",
            "El transporte de arena por el viento",
            "La fusión de las rocas en el manto",
            "La formación de un tsunami"
          ],
          "answer": 0,
          "hint": "Ocurre in situ sin transporte previo.",
          "explain": "La meteorización física fragmenta la roca y la química altera su composición mineralógica."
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
