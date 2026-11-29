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
      "summary": "Célula eucariota y procariota, mitosis y meiosis, leyes de Mendel, herencia humana, ADN y biotecnología.",
      "flashcards": [
        {
          "concept": "Genotipo vs. Fenotipo",
          "detail": "Genotipo: alelos (Aa). Fenotipo: rasgo observable."
        },
        {
          "concept": "Emparejamiento ADN",
          "detail": "A con T, C con G. En ARN: A con U."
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
          "q": "Cruce homocigoto dominante × homocigoto recesivo (AA × aa): porcentaje de descendencia con fenotipo dominante:",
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
          "q": "Cruce heterocigoto × homocigoto recesivo (Aa × aa): probabilidad de descendencia recesiva (aa):",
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
          "q": "Si la secuencia de una cadena molde de ADN es 3'-TAC GGA-5', su cadena complementaria de ADN es:",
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
          "hint": "Ambos alelos A y B se expresan simultáneamente.",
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
          "hint": "Actúan como el 'estómago' de la célula.",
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
          "q": "¿Cuántas células hijas se obtienen al final de la meiosis a partir de una célula madre diploide (2n)?",
          "options": [
            "4 células haploides (n) genéticamente diferentes",
            "2 células diploides (2n) idénticas",
            "4 células diploides (2n) idénticas",
            "2 células haploides (n) idénticas"
          ],
          "answer": 0,
          "hint": "Hay dos divisiones sucesivas sin duplicación intermedia de ADN.",
          "explain": "La meiosis consta de dos divisiones consecutivas que producen 4 gametos haploides únicos."
        },
        {
          "q": "¿Qué son los cromosomas homólogos?",
          "options": [
            "Pareja de cromosomas (uno paterno y otro materno) con genes para los mismos caracteres",
            "Las dos copias idénticas de un cromosoma unidas por el centrómero",
            "Los cromosomas sexuales X e Y únicamente",
            "Cromosomas que han sufrido una mutación"
          ],
          "answer": 0,
          "hint": "En humanos hay 23 parejas de este tipo.",
          "explain": "Los cromosomas homólogos tienen igual tamaño y forma y portan alelos para los mismos rasgos."
        },
        {
          "q": "¿Qué es un alelo?",
          "options": [
            "Cada una de las formas alternativas que puede presentar un mismo gen",
            "El lugar físico que ocupa un gen en el cromosoma",
            "El conjunto de todos los cromosomas de una especie",
            "Una proteína que acelera las reacciones químicas"
          ],
          "answer": 0,
          "hint": "Por ejemplo, el alelo para semilla amarilla (A) o verde (a).",
          "explain": "Los alelos son variantes de un gen que determinan distintas expresiones de un mismo carácter."
        },
        {
          "q": "¿Cómo se llama el lugar específico que ocupa un gen dentro de un cromosoma?",
          "options": [
            "Locus (en plural, loci)",
            "Quinetocoro",
            "Codón",
            "Intrón"
          ],
          "answer": 0,
          "hint": "Palabra latina que significa 'lugar'.",
          "explain": "El locus es la posición física fija de un gen en un cromosoma determinado."
        },
        {
          "q": "¿Qué enuncia la Segunda Ley de Mendel (Ley de la segregación)?",
          "options": [
            "Los dos alelos de un carácter se separan durante la formación de gametos y se reúnen al azar en la fecundación",
            "Al cruzar dos razas puras, todos los descendientes F1 son iguales",
            "Los genes situados en el mismo cromosoma nunca se separan",
            "Las mutaciones siempre son beneficiosas"
          ],
          "answer": 0,
          "hint": "Explica por qué reaparece el carácter recesivo en la F2 en proporción 3:1.",
          "explain": "Cada gameto recibe solo uno de los dos alelos de cada progenitor."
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
          "q": "En la herencia intermedia (como el color de flores del dondiego de noche: rojo RR, blanco BB, rosa RB), ¿qué fenotipos aparecen al cruzar dos plantas rosas (RB × RB)?",
          "options": [
            "25 % rojas, 50 % rosas y 25 % blancas",
            "75 % rojas y 25 % blancas",
            "100 % rosas",
            "50 % rojas y 50 % blancas"
          ],
          "answer": 0,
          "hint": "En herencia intermedia, cada genotipo tiene un fenotipo distinto.",
          "explain": "La proporción genotípica y fenotípica coincide: 1 RR (roja) : 2 RB (rosa) : 1 BB (blanca)."
        },
        {
          "q": "¿Para qué sirve realizar un cruzamiento prueba?",
          "options": [
            "Para averiguar si un individuo con fenotipo dominante es homocigoto (AA) o heterocigoto (Aa)",
            "Para saber si dos especies distintas pueden tener descendencia fértil",
            "Para determinar el grupo sanguíneo Rh",
            "Para inducir mutaciones en bacterias"
          ],
          "answer": 0,
          "hint": "Se cruza el individuo problema con un homocigoto recesivo (aa).",
          "explain": "Si aparece algún descendiente recesivo (aa), el progenitor problema era heterocigoto (Aa)."
        },
        {
          "q": "Un padre de grupo sanguíneo A (genotipo IAi) y una madre de grupo B (genotipo IBi) tienen hijos. ¿Qué grupos sanguíneos pueden presentar sus hijos?",
          "options": [
            "A, B, AB y O (cualquiera de los cuatro)",
            "Solo A y B",
            "Solo AB",
            "Solo A, B y AB, nunca O"
          ],
          "answer": 0,
          "hint": "Combina los gametos IA, i con IB, i.",
          "explain": "Las combinaciones posibles son IAIB (AB), IAi (A), IBi (B) e ii (O), un 25 % cada una."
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
          "q": "Una mujer portadora de hemofilia (XHXh) tiene hijos con un hombre sano (XHY). ¿Cuál es la probabilidad de que un hijo varón padezca hemofilia?",
          "options": [
            "50 % de los hijos varones (25 % del total de descendientes)",
            "100 % de los hijos varones",
            "0 % de los hijos varones",
            "75 % de los hijos varones"
          ],
          "answer": 0,
          "hint": "El padre aporta el cromosoma Y al varón; la madre aporta XH o Xh al 50 %.",
          "explain": "La mitad de los gametos femeninos llevan Xh, por lo que el 50 % de los varones serán XhY."
        },
        {
          "q": "¿Qué es el cariotipo humano?",
          "options": [
            "La representación ordenada de todos los cromosomas de una célula según su tamaño y forma",
            "La secuencia completa de aminoácidos de una proteína",
            "El conjunto de rasgos físicos externos de una persona",
            "El árbol genealógico de una familia"
          ],
          "answer": 0,
          "hint": "Consta de 22 pares de autosomas y 1 par de cromosomas sexuales.",
          "explain": "El cariotipo permite detectar anomalías cromosómicas numéricas o estructurales."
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
          "q": "¿Qué molécula actúa como azúcar pentosa en los nucleótidos del ADN?",
          "options": [
            "Desoxirribosa",
            "Ribosa",
            "Glucosa",
            "Fructosa"
          ],
          "answer": 0,
          "hint": "De ahí viene la 'D' de ADN.",
          "explain": "El ADN contiene desoxirribosa, mientras que el ARN contiene ribosa."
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
          "q": "¿Qué enzima sintetiza la nueva cadena de ADN añadiendo nucleótidos complementarios durante la replicación?",
          "options": [
            "ADN polimerasa",
            "ARN polimerasa",
            "Amilasa",
            "Lipasa"
          ],
          "answer": 0,
          "hint": "Construye polímeros de desoxirribonucleótidos.",
          "explain": "La ADN polimerasa lee la cadena molde y une los nucleótidos complementarios en sentido 5'→3'."
        },
        {
          "q": "¿Cómo se denomina el proceso mediante el cual se sintetiza ARN mensajero a partir de un molde de ADN?",
          "options": [
            "Transcripción",
            "Traducción",
            "Replicación",
            "Mutación"
          ],
          "answer": 0,
          "hint": "Ocurre en el núcleo de las células eucariotas.",
          "explain": "La transcripción copia la información genética de un gen de ADN a una molécula de ARNm."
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
          "q": "¿Qué es un codón?",
          "options": [
            "Un triplete de nucleótidos del ARNm que codifica para un aminoácido o señal de parada",
            "El extremo de un cromosoma eucariota",
            "Una proteína que empaqueta el ADN",
            "Un tipo de bacteria transgénica"
          ],
          "answer": 0,
          "hint": "Por ejemplo, AUG es el codón de inicio.",
          "explain": "Cada grupo de tres bases consecutivas en el ARNm constituye un codón."
        },
        {
          "q": "¿Qué molécula transporta los aminoácidos específicos hasta el ribosoma y posee un anticodón?",
          "options": [
            "ARN de transferencia (ARNt)",
            "ARN ribosómico (ARNr)",
            "ADN mitocondrial",
            "ATP sintasa"
          ],
          "answer": 0,
          "hint": "Tiene forma de trébol y reconoce cada codón del ARNm.",
          "explain": "El ARNt empareja su anticodón con el codón del ARNm y aporta el aminoácido correspondiente."
        },
        {
          "q": "¿Qué significa que el código genético sea 'degenerado' (o redundante)?",
          "options": [
            "Que varios codones distintos pueden codificar para el mismo aminoácido",
            "Que cambia constantemente de una especie a otra",
            "Que un mismo codón significa aminoácidos diferentes según el día",
            "Que solo sirve para bacterias"
          ],
          "answer": 0,
          "hint": "Hay 64 codones posibles para solo 20 aminoácidos.",
          "explain": "Al existir 61 codones con sentido para 20 aminoácidos, la mayoría de aminoácidos tienen varios codones sinónimos."
        },
        {
          "q": "¿Qué significa que el código genético sea casi universal?",
          "options": [
            "Que prácticamente todos los seres vivos usan las mismas equivalencias entre codones y aminoácidos",
            "Que todos los seres vivos tienen exactamente el mismo número de cromosomas",
            "Que el ADN solo existe en el planeta Tierra",
            "Que todas las proteínas tienen la misma longitud"
          ],
          "answer": 0,
          "hint": "Esto permite introducir un gen humano en una bacteria y que fabrique insulina humana.",
          "explain": "La universalidad del código genético es una prueba clave del origen común de los seres vivos."
        },
        {
          "q": "¿Qué es una mutación génica (o puntual)?",
          "options": [
            "Una alteración en la secuencia de nucleótidos de un gen concreto",
            "La pérdida de un cromosoma entero",
            "La fusión de dos núcleos celulares",
            "Un cambio temporal en la alimentación"
          ],
          "answer": 0,
          "hint": "Puede ocurrir por sustitución, inserción o deleción de bases.",
          "explain": "Las mutaciones génicas modifican la secuencia de bases del ADN de un gen."
        },
        {
          "q": "¿Por qué las mutaciones por inserción o deleción de un nucleótido suelen ser más graves que una sustitución?",
          "options": [
            "Porque desplazan la pauta de lectura de todos los codones posteriores",
            "Porque destruyen los ribosomas",
            "Porque convierten el ADN en lípidos",
            "Porque impiden la fotosíntesis"
          ],
          "answer": 0,
          "hint": "Se leen tripletes distintos a partir del punto de mutación.",
          "explain": "Alterar el marco de lectura cambia todos los aminoácidos siguientes o crea codones de parada prematuros."
        },
        {
          "q": "¿Qué mutaciones se transmiten a la descendencia?",
          "options": [
            "Las mutaciones germinales (en gametos o células precursoras de gametos)",
            "Las mutaciones somáticas en células de la piel",
            "Las mutaciones en neuronas adultas",
            "Ninguna mutación es heredable"
          ],
          "answer": 0,
          "hint": "Solo pasan a los hijos las alteraciones presentes en óvulos o espermatozoides.",
          "explain": "Las mutaciones somáticas afectan solo al individuo, mientras que las germinales pueden heredarse."
        },
        {
          "q": "¿Qué papel juegan las mutaciones en la evolución biológica?",
          "options": [
            "Son la fuente primaria de nuevos alelos y variabilidad genética sobre la que actúa la selección natural",
            "Siempre provocan la extinción inmediata de la especie",
            "Evitan que las especies cambien con el tiempo",
            "Solo ocurren cuando el individuo desea adaptarse"
          ],
          "answer": 0,
          "hint": "Ocurren al azar, no dirigidas por la necesidad.",
          "explain": "Sin mutaciones no habría nuevos alelos ni variabilidad genética heredable."
        },
        {
          "q": "¿Qué herramienta molecular actúa como 'tijeras' para cortar el ADN en secuencias específicas en ingeniería genética?",
          "options": [
            "Enzimas de restricción",
            "ADN ligasas",
            "Histonas",
            "Hemoglobina"
          ],
          "answer": 0,
          "hint": "Reconocen secuencias palindrómicas cortas de ADN.",
          "explain": "Las endonucleasas de restricción cortan el ADN en puntos concretos para aislar o insertar genes."
        },
        {
          "q": "¿Para qué se utiliza la técnica de la PCR (Reacción en Cadena de la Polimerasa)?",
          "options": [
            "Para obtener millones de copias de un fragmento específico de ADN en poco tiempo",
            "Para observar orgánulos celulares al microscopio óptico",
            "Para separar proteínas según su densidad",
            "Para fecundar óvulos in vitro"
          ],
          "answer": 0,
          "hint": "Muy usada en medicina forense, diagnóstico y paleontología.",
          "explain": "La PCR amplifica exponencialmente secuencias concretas de ADN mediante ciclos térmicos."
        },
        {
          "q": "¿Qué es un organismo transgénico (OMG)?",
          "options": [
            "Un organismo al que se le ha introducido artificialmente un gen procedente de otra especie",
            "Un organismo que ha sufrido una mutación natural por radiación solar",
            "Un híbrido estéril como la mula",
            "Un clon obtenido por bipartición"
          ],
          "answer": 0,
          "hint": "Ejemplo: bacterias que producen insulina humana.",
          "explain": "Los transgénicos portan ADN recombinante con genes exógenos expresables."
        },
        {
          "q": "¿Qué es la tecnología CRISPR-Cas9?",
          "options": [
            "Una técnica precisa de edición genética que permite cortar y modificar secuencias concretas de ADN",
            "Un microscopio electrónico de barrido",
            "Un método de datación radiactiva de rocas",
            "Una vacuna contra virus respiratorios"
          ],
          "answer": 0,
          "hint": "Inspirada en el sistema inmunitario de las bacterias frente a virus.",
          "explain": "CRISPR-Cas9 utiliza un ARN guía para dirigir una nucleasa al punto exacto del genoma que se desea editar."
        },
        {
          "q": "¿Cuál es la diferencia entre clonación reproductiva y clonación terapéutica?",
          "options": [
            "La reproductiva busca crear un individuo completo idéntico; la terapéutica busca obtener células madre y tejidos para curar enfermedades",
            "La reproductiva se hace solo en plantas y la terapéutica solo en bacterias",
            "La terapéutica crea gemelos idénticos adultos",
            "No existe ninguna diferencia"
          ],
          "answer": 0,
          "hint": "La oveja Dolly fue un ejemplo de clonación reproductiva.",
          "explain": "La clonación terapéutica genera células madre embrionarias compatibles sin implantar el embrión."
        },
        {
          "q": "¿Qué función tienen las ADN ligasas en la tecnología del ADN recombinante?",
          "options": [
            "Unir los extremos de distintos fragmentos de ADN formando enlaces fosfodiéster",
            "Cortar el ADN en fragmentos pequeños",
            "Destruir el ARN mensajero",
            "Duplicar los centríolos"
          ],
          "answer": 0,
          "hint": "Actúan como el 'pegamento' molecular tras cortar con enzimas de restricción.",
          "explain": "Las ligasas sellan el gen de interés dentro del vector (como un plásmido bacteriano)."
        },
        {
          "q": "¿Qué son los plásmidos bacterianos y por qué se usan en biotecnología?",
          "options": [
            "Pequeñas moléculas circulares de ADN extracromosómico que sirven como vectores de clonación",
            "Orgánulos fotosintéticos de las bacterias",
            "Flagelos para el movimiento",
            "Esporas de resistencia al calor"
          ],
          "answer": 0,
          "hint": "Se replican independientemente del cromosoma bacteriano.",
          "explain": "Los plásmidos permiten introducir genes foráneos en bacterias para que los expresen."
        },
        {
          "q": "¿En qué consiste la terapia génica?",
          "options": [
            "Introducir copias funcionales de un gen en células de un paciente para corregir una enfermedad genética",
            "Administrar antibióticos de amplio espectro",
            "Seleccionar semillas mediante cruces tradicionales",
            "Extraer sangre para realizar un análisis bioquímico"
          ],
          "answer": 0,
          "hint": "Busca tratar la causa genética en lugar de solo los síntomas.",
          "explain": "La terapia génica repara o sustituye genes defectuosos en células diana del paciente."
        },
        {
          "q": "¿Qué nombre recibe el conjunto completo de ADN de un organismo o especie?",
          "options": [
            "Genoma",
            "Proteoma",
            "Fenotipo",
            "Cariograma"
          ],
          "answer": 0,
          "hint": "El Proyecto Genoma Humano secuenció sus aproximadamente 3.200 millones de pares de bases.",
          "explain": "El genoma abarca toda la información genética contenida en los cromosomas (y orgánulos) de un ser vivo."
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
        },
        {
          "q": "¿Qué diferencia a los espermatozoides de los óvulos tras la meiosis en humanos?",
          "options": [
            "De cada célula precursora salen 4 espermatozoides funcionales, mientras que en la ovogénesis se forma 1 óvulo y 3 corpúsculos polares",
            "Los espermatozoides son diploides y los óvulos haploides",
            "Los óvulos se forman por mitosis y los espermatozoides por meiosis",
            "Los espermatozoides tienen 46 cromosomas"
          ],
          "answer": 0,
          "hint": "El reparto del citoplasma en la ovogénesis es desigual para concentrar reservas en el óvulo.",
          "explain": "La espermatogénesis produce 4 gametos útiles; la ovogénesis concentra el citoplasma en 1 único óvulo."
        },
        {
          "q": "¿Qué determina el sexo cromosómico en la especie humana?",
          "options": [
            "El espermatozoide, ya que puede aportar un cromosoma X o un cromosoma Y",
            "El óvulo, ya que puede aportar X o Y",
            "La temperatura durante la gestación",
            "El número total de autosomas"
          ],
          "answer": 0,
          "hint": "Todos los óvulos normales llevan un cromosoma X.",
          "explain": "La madre siempre aporta X; si el espermatozoide aporta X será niña (XX) y si aporta Y será niño (XY)."
        },
        {
          "q": "¿Qué son los caracteres poligénicos (o herencia cuantitativa), como la estatura o el color de la piel en humanos?",
          "options": [
            "Caracteres determinados por la acción aditiva de varios genes y modulados por el ambiente",
            "Caracteres controlados por un único gen con dos alelos",
            "Caracteres exclusivos de las bacterias",
            "Rasgos que nunca se heredan"
          ],
          "answer": 0,
          "hint": "Presentan variación continua en la población, no categorías aisladas.",
          "explain": "La herencia poligénica produce una graduación continua de fenotipos (campana de Gauss)."
        }
      ]
    },
    {
      "id": "evolucion_ecologia",
      "title": "2. Evolución, Ecosistemas y Tectónica",
      "summary": "Darwinismo y neodarwinismo, pruebas evolutivas, historia de la Tierra, ecosistemas y tectónica de placas.",
      "flashcards": [
        {
          "concept": "Selección natural",
          "detail": "Supervivencia y reproducción diferencial de los mejor adaptados."
        },
        {
          "concept": "Regla del 10 %",
          "detail": "Solo ~10 % de la energía pasa de un nivel trófico al siguiente."
        },
        {
          "concept": "Bordes de placa",
          "detail": "Divergente (dorsal), convergente (subducción/colisión) y transformante (falla)."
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
          "q": "Órganos con mismo origen evolutivo pero distinta función (ej. brazo humano y aleta de ballena):",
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
          "q": "Borde de placa donde dos placas litosféricas se separan y se crea nueva litosfera oceánica:",
          "options": [
            "Borde divergente (dorsal oceánica)",
            "Borde convergente (fosa)",
            "Falla transformante",
            "Zona de subducción"
          ],
          "answer": 0,
          "hint": "También llamados bordes constructivos.",
          "explain": "En las dorsales asciende magma y forma corteza oceánica."
        },
        {
          "q": "Relación interespecífica en la que ambas especies salen beneficiadas (+/+):",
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
          "q": "Organismos autótrofos capaces de fabricar materia orgánica a partir de inorgánica:",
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
          "q": "¿En qué se diferenciaba la teoría evolutiva de Lamarck de la de Darwin?",
          "options": [
            "Lamarck defendía que los caracteres adquiridos durante la vida se heredan y que la función crea el órgano",
            "Lamarck negaba que las especies cambiaran con el tiempo",
            "Darwin creía que los organismos cambian por voluntad propia",
            "Lamarck descubrió las leyes de la genética mendeliana"
          ],
          "answer": 0,
          "hint": "El ejemplo clásico del cuello de las jirafas.",
          "explain": "Lamarck proponía la herencia de los caracteres adquiridos; Darwin, la selección natural sobre variaciones heredables preexistentes."
        },
        {
          "q": "¿Qué aporta el neodarwinismo (o teoría sintética) a la teoría original de Darwin?",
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
          "q": "¿Qué indican las pruebas bioquímicas de la evolución?",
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
            "El proceso evolutivo por el que a partir de una especie ancestral surgen dos o más especies distintas reproductivamente aisladas",
            "La extinción de todos los individuos de un ecosistema",
            "La adaptación individual de un animal al frío",
            "El cruce entre un caballo y un burro"
          ],
          "answer": 0,
          "hint": "Suele iniciarse con un aislamiento geográfico que impide el flujo génico.",
          "explain": "Cuando dos poblaciones quedan aisladas acumulan diferencias genéticas hasta que ya no pueden tener descendencia fértil entre sí."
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
            "Principio de superposición de los estratos (Steno)",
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
          "explain": "El Mesozoico es conocida como la 'era de los reptiles' y finalizó hace 66 millones de años."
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
          "hint": "Se suele comparar con la 'profesión' de la especie, mientras el hábitat es su 'dirección'.",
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
          "q": "¿Qué relación interespecífica existe entre el tiburón y el pez rémora que viaja pegado a él aprovechando restos de comida sin perjudicarle (+/0)?",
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
          "q": "¿Qué es la bioacumulación (y biomagnificación) en las cadenas tróficas?",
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
            "La primaria parte de un terreno virgen sin suelo ni vida previa (ej. isla volcánica nueva); la secundaria ocurre tras una perturbación donde ya existía suelo (ej. incendio)",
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
          "q": "¿Cuál es la diferencia entre la corteza continental y la corteza oceánica?",
          "options": [
            "La continental es más gruesa, menos densa y más antigua (predomina el granito); la oceánica es más delgada, densa y joven (predomina el basalto)",
            "La oceánica está formada por granito y tiene 70 km de espesor",
            "La continental se crea en las dorsales oceánicas",
            "Ambas tienen exactamente la misma densidad y antigüedad"
          ],
          "answer": 0,
          "hint": "Por su mayor densidad, la litosfera oceánica subduce bajo la continental.",
          "explain": "La corteza oceánica (5-10 km, basáltica) se renueva continuamente; la continental (30-70 km) persiste."
        },
        {
          "q": "¿Qué capa interna de la Tierra es líquida y genera el campo magnético terrestre mediante corrientes de convección metálicas?",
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
            "Una placa litosférica densa (generalmente oceánica) se hunde bajo otra placa hacia el manto, generando fosas, terremotos y volcanes",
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
            "Por la colisión continental (obducción) entre la placa Índica y la placa Euroasiática",
            "Por la separación de dos placas oceánicas",
            "Por una falla transformante como la de San Andrés",
            "Por un punto caliente submarino"
          ],
          "answer": 0,
          "hint": "Ninguna de las dos placas continentales subduce fácilmente por su baja densidad.",
          "explain": "El choque entre dos litosferas continentales pliega y eleva los sedimentos formando grandes cordilleras intracontinentales."
        },
        {
          "q": "¿Qué caracteriza a una falla transformante (borde pasivo o conservativo), como la falla de San Andrés?",
          "options": [
            "Dos placas se desplazan lateralmente en sentidos opuestos, generando frecuentes terremotos pero sin crear ni destruir litosfera",
            "Asciende magma continuamente formando islas volcánicas",
            "Se forman grandes fosas oceánicas de 11 km de profundidad",
            "No existe actividad sísmica"
          ],
          "answer": 0,
          "hint": "El rozamiento entre bloques acumula tensión que se libera bruscamente.",
          "explain": "En los bordes transformantes hay cizalla horizontal con sismos superficiales intensos."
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
          "hint": "Las islas forman una cadena alineada donde la más joven tiene vulcanismo activo.",
          "explain": "El punto caliente permanece fijo en el manto mientras la placa se mueve encima perforándola sucesivamente."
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
          "q": "¿Qué diferencia a la escala de Richter (o magnitud momento) de la escala Mercalli (EMS)?",
          "options": [
            "La magnitud mide la energía liberada por el seísmo; la intensidad (Mercalli) mide los daños y efectos observados en superficie",
            "La escala Mercalli usa sismógrafos y la de Richter encuestas a vecinos",
            "La de Richter va del I al XII en números romanos",
            "Ambas miden exactamente lo mismo"
          ],
          "answer": 0,
          "hint": "Un terremoto tiene una única magnitud, pero su intensidad varía según la distancia y construcciones.",
          "explain": "La magnitud cuantifica la energía en el foco; la intensidad evalúa el impacto destructivo local."
        },
        {
          "q": "¿Qué tipo de erupción volcánica es más explosiva y peligrosa?",
          "options": [
            "La de magmas viscosos y ricos en sílice y gases (erupciones plinianas o peleanas)",
            "La de magmas muy fluidos y pobres en gases (erupciones hawaianas)",
            "Las erupciones submarinas profundas a 4.000 metros",
            "Los géiseres de agua caliente"
          ],
          "answer": 0,
          "hint": "La alta viscosidad impide escapar los gases suavemente, acumulando presión.",
          "explain": "Los magmas ácidos viscosos retienen gases y originan explosiones violentas y nubes ardientes."
        },
        {
          "q": "¿Cuál es el motor principal que impulsa el movimiento de las placas litosféricas?",
          "options": [
            "El calor interno de la Tierra (corrientes de convección en el manto y el tirón gravitatorio de la placa que subduce)",
            "La fuerza del viento sobre los océanos",
            "La rotación de la Luna alrededor del Sol",
            "La presión atmosférica"
          ],
          "answer": 0,
          "hint": "Procede del calor residual de formación y de la desintegración radiactiva en el interior terrestre.",
          "explain": "La energía geotérmica genera convección en el manto y arrastre en las zonas de subducción."
        },
        {
          "q": "¿Qué son las ondas sísmicas P y S?",
          "options": [
            "Ondas internas; las P (primarias) son más rápidas y atraviesan sólidos y líquidos, mientras las S (secundarias) solo atraviesan sólidos",
            "Ondas marinas provocadas por huracanes",
            "Ondas superficiales que solo viajan por el aire",
            "Las S son más rápidas que las P y atraviesan el núcleo líquido"
          ],
          "answer": 0,
          "hint": "Gracias a su comportamiento se dedujo la estructura interna de la Tierra.",
          "explain": "Las ondas P son longitudinales (sólidos y fluidos) y las S transversales (únicamente medios sólidos)."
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
          "explain": "El N₂ atmosférico es inerte para las plantas; estas bacterias lo convierten en amonio/nitratos."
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
          "explain": "La huella ecológica mide el impacto ambiental de nuestro modo de vida frente a la biocapacidad del planeta."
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
          "explain": "Las especies invasoras son una de las principales causas de pérdida de biodiversidad mundial."
        },
        {
          "q": "¿Qué son las pirámides tróficas de energía y por qué nunca pueden ser invertidas?",
          "options": [
            "Representan la energía disponible en cada nivel trófico y siempre se estrechan hacia arriba porque se pierde ~90 % en cada paso",
            "Representan el número de individuos y siempre tienen más carnívoros que plantas",
            "Miden únicamente el peso seco de los descomponedores",
            "Pueden invertirse en los bosques caducifolios"
          ],
          "answer": 0,
          "hint": "Cumplen las leyes de la termodinámica.",
          "explain": "Cada nivel trófico dispone siempre de menos energía que el inferior, por lo que la pirámide energética es siempre recta."
        },
        {
          "q": "¿Qué es la selección artificial?",
          "options": [
            "La cría selectiva realizada por el ser humano eligiendo individuos con rasgos deseables para reproducirlos",
            "La supervivencia del más apto en la selva sin intervención humana",
            "La fabricación de animales robóticos",
            "La mutación espontánea en bacterias"
          ],
          "answer": 0,
          "hint": "Dio origen a las razas de perros, ganado y variedades agrícolas como el maíz o la col.",
          "explain": "Darwin utilizó la selección artificial como analogía para explicar la selección natural."
        },
        {
          "q": "¿Qué estudia la biogeografía como prueba de la evolución?",
          "options": [
            "La distribución geográfica de las especies, mostrando que especies próximas viven en regiones cercanas o aisladas de un mismo tronco",
            "La composición química de las estrellas",
            "El desarrollo embrionario de los anfibios",
            "La estructura interna de las mitocondrias"
          ],
          "answer": 0,
          "hint": "Los pinzones de las islas Galápagos son el ejemplo más famoso.",
          "explain": "El aislamiento geográfico en islas o continentes separados explica la divergencia evolutiva de grupos emparentados."
        },
        {
          "q": "¿Qué es la radiación adaptativa?",
          "options": [
            "La rápida diversificación de una especie ancestral en múltiples especies adaptadas a distintos nichos ecológicos",
            "La emisión de rayos gamma por rocas de granito",
            "La extinción simultánea de todos los mamíferos",
            "El calentamiento de la piel al sol"
          ],
          "answer": 0,
          "hint": "Ocurre cuando se colonizan nuevos hábitats con nichos vacíos.",
          "explain": "A partir de un ancestro común surgen especies con distintas adaptaciones tróficas o morfológicas."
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
          "explain": "Definición del Informe Brundtland: uso racional de recursos respetando los límites de regeneración."
        },
        {
          "q": "¿Qué diferencia hay entre el efecto invernadero natural y el calentamiento global antrópico?",
          "options": [
            "El natural es beneficioso y mantiene la temperatura media terrestre en ~15 °C; el antrópico es el sobrecalentamiento por exceso de gases emitidos",
            "El efecto invernadero natural es tóxico y debería eliminarse por completo",
            "El calentamiento global se debe únicamente a la cercanía al Sol",
            "No existe ninguna relación entre ambos"
          ],
          "answer": 0,
          "hint": "Sin efecto invernadero natural la Tierra estaría helada a unos -18 °C.",
          "explain": "El problema actual no es el fenómeno en sí, sino su intensificación acelerada por emisiones humanas."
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
          "q": "¿Qué es el bandeado magnético simétrico del fondo oceánico?",
          "options": [
            "Franjas paralelas a las dorsales con polaridad magnética normal e invertida registradas en el basalto al enfriarse",
            "Zonas donde las brújulas dejan de funcionar por completo",
            "Cables submarinos instalados en los océanos",
            "Corrientes de agua fría en los polos"
          ],
          "answer": 0,
          "hint": "Demostró la expansión del fondo oceánico (Hess, Vine y Matthews).",
          "explain": "La simetría magnética a ambos lados de las dorsales prueba que la corteza oceánica se crea allí y se separa."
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
          "hint": "Constituyen los núcleos primitivos de los continentes.",
          "explain": "Los cratones conservan las rocas más antiguas de la corteza continental (miles de millones de años)."
        },
        {
          "q": "¿Qué fenómeno ocurre en un rift continental (como el Gran Valle del Rift en África oriental)?",
          "options": [
            "El abombamiento y fractura de la litosfera continental por ascenso térmico, primer paso hacia la apertura de un nuevo océano",
            "El choque frontal de dos continentes",
            "La desaparición de una dorsal oceánica",
            "La formación de un glaciar permanente"
          ],
          "answer": 0,
          "hint": "Si el proceso continúa, el mar acabará inundando el valle como ocurrió en el mar Rojo.",
          "explain": "Un rift intracontinental marca el inicio de la fragmentación de una placa continental."
        },
        {
          "q": "¿Por qué en los márgenes continentales pasivos (como las costas atlánticas de España o Brasil) apenas hay terremotos ni volcanes?",
          "options": [
            "Porque el continente y el fondo oceánico adyacente pertenecen a la misma placa litosférica (no hay límite de placa)",
            "Porque allí la corteza es líquida",
            "Porque el agua del Atlántico enfría el núcleo terrestre",
            "Porque no existen sedimentos marinos"
          ],
          "answer": 0,
          "hint": "La placa Euroasiática incluye tanto la península ibérica como parte del fondo atlántico.",
          "explain": "Al estar en el interior de una placa y no en un borde activo, la actividad sísmica y volcánica es mínima."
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
          "q": "¿Qué es la biodiversidad y cuáles son sus tres niveles principales?",
          "options": [
            "La variedad de vida en la Tierra, que abarca diversidad genética, diversidad de especies y diversidad de ecosistemas",
            "El número total de animales domésticos de un país",
            "Únicamente las especies en peligro de extinción",
            "La cantidad de agua dulce disponible en los ríos"
          ],
          "answer": 0,
          "hint": "No solo incluye especies, sino también genes dentro de cada especie y hábitats.",
          "explain": "La biodiversidad comprende la variabilidad genética intraespecífica, la riqueza de especies y los ecosistemas."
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
          "hint": "Por debajo de unos 200 metros de profundidad apenas penetra la radiación luminosa.",
          "explain": "Sin luz no pueden vivir organismos fotosintéticos en la zona afótica."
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
          "hint": "Explica la formación y ruptura periódica de supercontinentes como Rodinia o Pangea.",
          "explain": "El ciclo de Wilson integra la apertura y cierre de cuencas oceánicas a lo largo de cientos de millones de años."
        },
        {
          "q": "¿Qué diferencia hay entre erosión, transporte y sedimentación en el modelado del relieve?",
          "options": [
            "La erosión desgasta y arranca materiales; el transporte los desplaza; la sedimentación los deposita cuando el agente pierde energía",
            "La sedimentación ocurre antes que la meteorización",
            "Son procesos internos impulsados por el magma",
            "Solo ocurren en los desiertos"
          ],
          "answer": 0,
          "hint": "Son procesos geológicos externos impulsados por la energía solar y la gravedad.",
          "explain": "Los agentes externos (ríos, glaciares, viento, mar) esculpen el relieve mediante erosión, transporte y depósito."
        },
        {
          "q": "¿Qué es la isostasia?",
          "options": [
            "El equilibrio gravitatorio por el cual la litosfera 'flota' sobre el manto plástico ajustando su altura según su espesor y densidad",
            "La temperatura constante del núcleo terrestre",
            "La alineación de los planetas del sistema solar",
            "Un tipo de roca metamórfica"
          ],
          "answer": 0,
          "hint": "Funciona de manera similar a un iceberg flotando en el agua.",
          "explain": "Cuando una cordillera se erosiona o se funde un casquete glaciar, la litosfera asciende para recuperar el equilibrio isostático."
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
