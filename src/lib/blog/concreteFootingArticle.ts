import type { ArticleDefinition } from './types';

const HERO = {
  src: '/images/blog/sonotube-concrete-footing-guide.webp',
  alt: 'Architectural cutaway of 8-inch, 10-inch and 12-inch Sonotube concrete piers beside a rebar-reinforced trench footing',
  width: 1200,
  height: 800,
} as const;

export const concreteFootingArticle: ArticleDefinition = {
  lang: 'en',
  slug: 'concrete-footing-depth-and-bags-guide',
  category: 'concrete',
  title: 'Concrete Footing Depth and Bag Count Guide',
  description:
    'Learn how deep concrete footings should be, how to size Sonotube piers and trench footings, and how many bags of concrete each footing needs.',
  excerpt:
    'A practical footing guide: frost depth basics, common Sonotube and trench sizes, volume formulas and a worked bag count example for four piers.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 8,
  image: HERO,
  ogImage: HERO,
  relatedCalculatorViews: ['concrete-footing-calculator', 'concrete-bag-calculator', 'concrete-slab-calculator'],
  relatedArticleSlugs: [
    'sonotube-and-concrete-footing-calculator-guide',
    'how-many-bags-of-concrete-for-a-fence-post',
    'how-many-bags-of-concrete-do-i-need',
  ],
  includeFaqSchema: true,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Quick answer: footing depth and concrete quantity' },
    {
      type: 'paragraph',
      text: 'Concrete footings must reach below the local frost line and bear on firm, undisturbed soil. In many cold regions that means 36 to 48 inches deep, while mild climates often use 12 to 24 inches. Always confirm the required depth with your local building department or a structural engineer. For concrete quantity, a 10 inch Sonotube pier 4 ft deep holds about 2.18 cubic feet, which takes 4 bags of 80 lb or 5 bags of 60 lb concrete before waste. Four such piers need about 16 bags of 80 lb with a 10 percent allowance.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Depth is a code question, not a guess',
      body: 'Frost depth, soil bearing capacity and uplift vary by location. Use the depth on your approved plans or confirm it with the local building department before you dig.',
    },
    { type: 'heading', level: 2, id: 'footing-depth', text: 'How deep should concrete footings be?' },
    {
      type: 'paragraph',
      text: 'A footing spreads the load of a post, pier or wall over enough soil to prevent settling. Its bottom must sit below the frost line so freezing ground does not lift it, and on stable soil that has not been disturbed by the excavation. Common details include a wider bell or pad at the base to increase bearing area, and a rebar cage or vertical rebar to resist cracking and uplift. Local code sets the minimum depth and size for decks, porches, fences and additions.',
    },
    {
      type: 'table',
      headers: ['Footing type', 'Typical size', 'Typical depth'],
      rows: [
        ['Deck post on Sonotube', '10 to 12 in diameter', 'Below frost line, often 36 to 48 in'],
        ['Fence post hole', '8 to 12 in diameter', '24 to 36 in, or one-third of post height'],
        ['Trench footing for a wall', '12 to 24 in wide', '12 to 24 in below grade'],
        ['Pad footing', 'Square or round pad', 'Set by structural design and soil'],
      ],
    },
    {
      type: 'paragraph',
      text: 'In warm climates, a 12 inch deep footing may satisfy code for a small deck, while northern areas often require 42 to 48 inches or more. Heavy clay, loose fill and sloping ground can require a deeper or wider footing, engineered fill or drainage. Never place a footing on topsoil, roots or soft fill; dig until you reach firm, undisturbed ground and remove loose material from the bottom of the hole.',
    },
    { type: 'heading', level: 2, id: 'worked-example', text: 'Worked example: bags for four Sonotube piers' },
    {
      type: 'paragraph',
      text: 'Suppose a deck plan calls for four round Sonotube piers, each 10 inches in diameter and 4 ft deep. The volume of a cylinder is pi divided by 4, times diameter squared, times depth. Convert the 10 inch diameter to feet first, then calculate one pier, multiply by four and add 10 percent for waste. The final step divides the total volume by 0.60 cubic feet, the yield of an 80 lb bag.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Convert diameter: 10 in ÷ 12 = 0.833 ft.',
        'One pier: π ÷ 4 × 0.833² × 4 ft = 2.18 ft³.',
        'Four piers: 2.18 ft³ × 4 = 8.72 ft³.',
        'Add 10 percent waste: 8.72 × 1.10 = 9.59 ft³.',
        'Divide by 80 lb yield: 9.59 ÷ 0.60 = 16 bags.',
      ],
    },
    { type: 'heading', level: 2, id: 'trench-footing', text: 'Trench footings: volume and bag counts' },
    {
      type: 'paragraph',
      text: 'A rectangular trench footing is calculated as length times width times depth, with width and depth converted to feet when you work in imperial units. For a 20 ft long footing, 18 in wide and 12 in deep, the volume is 20 × 1.5 × 1 = 30 cubic feet. With 10 percent waste that becomes 33 cubic feet, which takes 55 bags of 80 lb concrete. For multiple footings, calculate one run and multiply by the number of identical runs.',
    },
    {
      type: 'list',
      items: [
        'Convert dimensions before multiplying: width ÷ 12 and depth ÷ 12 for inches to feet.',
        'Split L-shaped or stepped footings into straight rectangles and add each volume.',
        'Add a slightly larger waste allowance for rough trenches, uneven bottoms or flared sides.',
        'Keep bag counts for 60 lb and 80 lb separate so you can buy whichever size is in stock.',
      ],
    },
    { type: 'heading', level: 2, id: 'common-mistakes', text: 'Common mistakes with footing concrete' },
    {
      type: 'list',
      items: [
        'Using the post height above ground instead of the actual hole depth below grade.',
        'Forgetting that a Sonotube diameter is measured in inches while depth is usually in feet.',
        'Adding too much water to bagged mix so the footing becomes weak and porous.',
        'Ordering exactly the calculated volume and running short while filling several piers.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How deep should concrete footings be?',
          answer: 'Footings must extend below the local frost line and rest on firm, undisturbed soil. Common depths are 12 to 24 inches in mild areas and 36 to 48 inches or more in cold climates. Confirm the required depth with your building code or engineer.',
        },
        {
          question: 'How much concrete does a 10 inch Sonotube need?',
          answer: 'A 10 inch Sonotube at 4 ft deep holds about 2.18 cubic feet of concrete. That takes 4 bags of 80 lb or 5 bags of 60 lb concrete, plus a small waste allowance.',
        },
        {
          question: 'How many bags of concrete for a 12 inch by 36 inch footing hole?',
          answer: 'A 12 in by 36 in hole holds about 2.36 cubic feet. That needs 4 bags of 80 lb or 6 bags of 60 lb concrete. Add about 10 percent for an uneven hole bottom.',
        },
        {
          question: 'How do I calculate concrete for a trench footing?',
          answer: 'Multiply length × width × depth in the same unit. A 20 ft footing 18 in wide and 12 in deep is 30 cubic feet, or 1.11 cubic yards. Multiply by the number of footings and add waste.',
        },
        {
          question: 'Do I need rebar in concrete footings?',
          answer: 'Many footings and piers require vertical rebar or a rebar cage to resist cracking and uplift. Follow the structural plan or local code for bar size, spacing and embedment depth.',
        },
      ],
    },
    { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calculate footing concrete now' },
    {
      type: 'calculator-cta',
      view: 'concrete-footing-calculator',
      title: 'Concrete Footing Calculator',
      body: 'Choose a round Sonotube pier or rectangular trench footing, enter diameter or width and depth, quantity and waste to get total volume and bag counts for 60 lb and 80 lb bags.',
    },
  ],
  localized: {
    es: {
      imageAlt: 'Corte arquitectónico de pilares redondos de sonotubo de 20, 25 y 30 cm junto a una zapata corrida con refuerzo',
      ogImageAlt: 'Corte arquitectónico de pilares redondos de sonotubo de 20, 25 y 30 cm junto a una zapata corrida con refuerzo',
      title: 'Profundidad de zapatas y cantidad de sacos de concreto',
      description:
        'Aprende qué profundidad deben tener las zapatas, cómo dimensionar pilares con sonotubo y zanjas, y cuántos sacos de concreto necesita cada zapata.',
      excerpt:
        'Guía práctica de zapatas: profundidad por heladas, medidas comunes de sonotubo y zanja, fórmulas de volumen y ejemplo con cuatro pilares.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Respuesta rápida: profundidad de zapata y concreto necesario' },
        {
          type: 'paragraph',
          text: 'Las zapatas de concreto deben llegar por debajo de la línea de heladas y apoyarse en suelo firme y sin alterar. En muchas regiones frías eso significa entre 90 y 120 cm de profundidad, mientras que en climas templados suelen bastar de 30 a 60 cm. Confirma siempre la profundidad con tu departamento de obras o un ingeniero estructural. Para el concreto, un pilar de sonotubo de 25 cm y 1,2 m de profundidad contiene unos 0,059 m³, es decir 6 sacos de 25 kg antes de la merma. Cuatro pilares así necesitan unos 24 sacos de 25 kg con un 10 % de merma.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'La profundidad es una norma, no una suposición',
          body: 'La línea de heladas, la capacidad del suelo y el levantamiento varían por zona. Usa la profundidad de los planos aprobados o confírmala con la oficina de obras antes de excavar.',
        },
        { type: 'heading', level: 2, id: 'footing-depth', text: '¿Qué profundidad deben tener las zapatas de concreto?' },
        {
          type: 'paragraph',
          text: 'Una zapata reparte la carga de un poste, pilar o muro sobre suficiente suelo para evitar asentamientos. Su base debe quedar bajo la línea de heladas para que el suelo congelado no la levante, y apoyarse en terreno estable no removido por la excavación. Los detalles comunes incluyen una base más ancha para aumentar la superficie de apoyo y una jaula o barras verticales de refuerzo contra grietas y levantamiento. La norma local fija la profundidad y el tamaño mínimos para terrazas, pórticos, cercas y ampliaciones.',
        },
        {
          type: 'table',
          headers: ['Tipo de zapata', 'Medida típica', 'Profundidad típica'],
          rows: [
            ['Poste de terraza con sonotubo', '25 a 30 cm de diámetro', 'Bajo la línea de heladas, a menudo 90 a 120 cm'],
            ['Hoyo para poste de cerca', '20 a 30 cm de diámetro', '60 a 90 cm, o un tercio de la altura del poste'],
            ['Zapata corrida para muro', '30 a 60 cm de ancho', '30 a 60 cm bajo el nivel del suelo'],
            ['Zapata aislada', 'Cuadrada o redonda', 'Según diseño estructural y suelo'],
          ],
        },
        {
          type: 'paragraph',
          text: 'En climas cálidos, una zapata de 30 cm puede cumplir la norma para una terraza pequeña, mientras que en zonas del norte suelen exigirse 105 a 120 cm o más. Las arcillas pesadas, los rellenos sueltos y el terreno inclinado pueden requerir mayor profundidad, relleno compactado o drenaje. Nunca apoyes una zapata sobre tierra vegetal, raíces o relleno blando; excava hasta suelo firme y retira el material suelto del fondo del hoyo.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Ejemplo resuelto: sacos para cuatro pilares de sonotubo' },
        {
          type: 'paragraph',
          text: 'Supongamos que el plano de una terraza pide cuatro pilares redondos de sonotubo de 25 cm de diámetro y 1,2 m de profundidad. El volumen de un cilindro es pi dividido por 4, por el diámetro al cuadrado, por la profundidad. Convierte primero el diámetro a metros, calcula un pilar, multiplica por cuatro y agrega un 10 % de merma. El último paso divide el volumen total entre 0,011 m³, el rendimiento de un saco de 25 kg.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Convierte el diámetro: 25 cm ÷ 100 = 0,25 m.',
            'Un pilar: π ÷ 4 × 0,25² × 1,2 m = 0,059 m³.',
            'Cuatro pilares: 0,059 m³ × 4 = 0,236 m³.',
            'Agrega 10 % de merma: 0,236 × 1,10 = 0,26 m³.',
            'Divide entre el rendimiento: 0,26 ÷ 0,011 = 24 sacos de 25 kg.',
          ],
        },
        { type: 'heading', level: 2, id: 'trench-footing', text: 'Zapatas corridas: volumen y número de sacos' },
        {
          type: 'paragraph',
          text: 'Una zapata corrida rectangular se calcula como largo por ancho por profundidad, con todas las medidas en la misma unidad. Para una zapata de 6 m de largo, 45 cm de ancho y 30 cm de profundidad, el volumen es 6 × 0,45 × 0,30 = 0,81 m³. Con un 10 % de merma son 0,89 m³, que necesitan 81 sacos de 25 kg de concreto. Si hay varias zapatas iguales, calcula una y multiplica por el número de tramos.',
        },
        {
          type: 'list',
          items: [
            'Convierte las medidas antes de multiplicar: ancho y profundidad de centímetros a metros.',
            'Divide las zapatas en L o escalonadas en rectángulos y suma cada volumen.',
            'Usa una merma algo mayor en zanjas irregulares, fondos desiguales o lados abiertos.',
            'Calcula por separado los sacos de 20 kg y 25 kg para comprar la medida disponible.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Errores frecuentes con el concreto de zapatas' },
        {
          type: 'list',
          items: [
            'Usar la altura del poste sobre el suelo en lugar de la profundidad real del hoyo.',
            'Olvidar que el diámetro del sonotubo se mide en centímetros y la profundidad en metros.',
            'Agregar demasiada agua a la mezcla en sacos, lo que debilita y vuelve porosa la zapata.',
            'Pedir exactamente el volumen calculado y quedarse corto al llenar varios pilares.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
        {
          type: 'faq',
          items: [
            {
              question: '¿Qué profundidad deben tener las zapatas de concreto?',
              answer: 'Deben quedar por debajo de la línea de heladas y apoyarse en suelo firme. Son comunes 30 a 60 cm en zonas templadas y 90 a 120 cm o más en climas fríos. Confirma la profundidad con la norma local o un ingeniero.',
            },
            {
              question: '¿Cuánto concreto necesita un sonotubo de 25 cm?',
              answer: 'Un sonotubo de 25 cm de diámetro y 1,2 m de profundidad contiene unos 0,059 m³. Eso equivale a 6 sacos de 25 kg o 7 sacos de 20 kg, más una pequeña merma.',
            },
            {
              question: '¿Cuántos sacos de concreto para un hoyo de 30 por 90 cm?',
              answer: 'Un hoyo de 30 cm por 90 cm contiene unos 0,064 m³. Necesita alrededor de 6 sacos de 25 kg o 8 sacos de 20 kg. Agrega un 10 % si el fondo está irregular.',
            },
            {
              question: '¿Cómo calculo el concreto de una zapata corrida?',
              answer: 'Multiplica largo por ancho por profundidad en la misma unidad. Una zapata de 6 m de largo, 45 cm de ancho y 30 cm de profundidad tiene 0,81 m³. Multiplica por el número de zapatas y agrega la merma.',
            },
            {
              question: '¿Se necesita refuerzo en las zapatas de concreto?',
              answer: 'Muchas zapatas y pilares requieren barras verticales o una jaula de refuerzo contra grietas y levantamiento. Sigue el plano estructural o la norma local para diámetro, separación y profundidad de anclaje.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calcula el concreto de tu zapata ahora' },
        {
          type: 'calculator-cta',
          view: 'concrete-footing-calculator',
          title: 'Calculadora de zapatas y sonotubos',
          body: 'Elige un pilar redondo con sonotubo o una zapata corrida rectangular, ingresa diámetro o ancho y profundidad, cantidad y merma para ver el volumen total y los sacos de 20 y 25 kg.',
        },
      ],
    },
    pt: {
      imageAlt: 'Corte arquitetônico de pilares redondos com tubo de 20, 25 e 30 cm ao lado de uma sapata corrida com armadura',
      ogImageAlt: 'Corte arquitetônico de pilares redondos com tubo de 20, 25 e 30 cm ao lado de uma sapata corrida com armadura',
      title: 'Profundidade de sapatas e quantidade de sacos de concreto',
      description:
        'Aprenda a profundidade das sapatas, como dimensionar pilares com tubo e valas, e quantos sacos de concreto cada sapata precisa.',
      excerpt:
        'Guia prático de sapatas: profundidade por geada, medidas comuns de tubo e vala, fórmulas de volume e exemplo com quatro pilares.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Resposta rápida: profundidade da sapata e concreto necessário' },
        {
          type: 'paragraph',
          text: 'As sapatas de concreto devem ficar abaixo da linha de geada e apoiar em solo firme e não revolvido. Em muitas regiões frias isso significa de 90 a 120 cm de profundidade, enquanto em climas amenos costumam bastar 30 a 60 cm. Confirme sempre a profundidade com o órgão de obras local ou um engenheiro estrutural. Para o concreto, um pilar de tubo com 25 cm de diâmetro e 1,2 m de profundidade contém cerca de 0,059 m³, ou seja, 6 sacos de 25 kg antes da perda. Quatro pilares assim precisam de cerca de 24 sacos de 25 kg com 10 % de perda.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Profundidade é uma norma, não um palpite',
          body: 'Linha de geada, capacidade do solo e levantamento variam por região. Use a profundidade dos projetos aprovados ou confirme com o órgão de obras antes de escavar.',
        },
        { type: 'heading', level: 2, id: 'footing-depth', text: 'Qual deve ser a profundidade das sapatas de concreto?' },
        {
          type: 'paragraph',
          text: 'Uma sapata espalha a carga de um poste, pilar ou parede sobre solo suficiente para evitar recalques. Sua base deve ficar abaixo da linha de geada para que o solo congelado não a levante, e apoiar em terreno estável não revolvido pela escavação. Detalhes comuns incluem base mais larga para aumentar a área de apoio e gaiola ou barras verticais contra fissuras e levantamento. A norma local define profundidade e tamanho mínimos para decks, varandas, cercas e ampliações.',
        },
        {
          type: 'table',
          headers: ['Tipo de sapata', 'Medida típica', 'Profundidade típica'],
          rows: [
            ['Poste de deck com tubo', '25 a 30 cm de diâmetro', 'Abaixo da linha de geada, geralmente 90 a 120 cm'],
            ['Buraco para poste de cerca', '20 a 30 cm de diâmetro', '60 a 90 cm, ou um terço da altura do poste'],
            ['Sapata corrida para parede', '30 a 60 cm de largura', '30 a 60 cm abaixo do nível do solo'],
            ['Sapata isolada', 'Quadrada ou redonda', 'Conforme projeto estrutural e solo'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Em climas quentes, uma sapata de 30 cm pode atender à norma para um deck pequeno, enquanto em áreas do norte costumam ser exigidos 105 a 120 cm ou mais. Argilas pesadas, aterros soltos e terrenos inclinados podem exigir maior profundidade, aterro compactado ou drenagem. Nunca apoie uma sapata sobre matéria orgânica, raízes ou aterro mole; escave até o solo firme e remova o material solto do fundo do buraco.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Exemplo resolvido: sacos para quatro pilares com tubo' },
        {
          type: 'paragraph',
          text: 'Suponha que o projeto de um deck peça quatro pilares redondos com tubo de 25 cm de diâmetro e 1,2 m de profundidade. O volume de um cilindro é pi dividido por 4, vezes o diâmetro ao quadrado, vezes a profundidade. Converta primeiro o diâmetro para metros, calcule um pilar, multiplique por quatro e acrescente 10 % de perda. O último passo divide o volume total por 0,011 m³, o rendimento de um saco de 25 kg.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Converta o diâmetro: 25 cm ÷ 100 = 0,25 m.',
            'Um pilar: π ÷ 4 × 0,25² × 1,2 m = 0,059 m³.',
            'Quatro pilares: 0,059 m³ × 4 = 0,236 m³.',
            'Acrescente 10 % de perda: 0,236 × 1,10 = 0,26 m³.',
            'Divida pelo rendimento: 0,26 ÷ 0,011 = 24 sacos de 25 kg.',
          ],
        },
        { type: 'heading', level: 2, id: 'trench-footing', text: 'Sapatas corridas: volume e número de sacos' },
        {
          type: 'paragraph',
          text: 'Uma sapata corrida retangular é calculada como comprimento por largura por profundidade, com todas as medidas na mesma unidade. Para uma sapata de 6 m de comprimento, 45 cm de largura e 30 cm de profundidade, o volume é 6 × 0,45 × 0,30 = 0,81 m³. Com 10 % de perda são 0,89 m³, que pedem 81 sacos de 25 kg de concreto. Se houver várias sapatas iguais, calcule uma e multiplique pelo número de trechos.',
        },
        {
          type: 'list',
          items: [
            'Converta as medidas antes de multiplicar: largura e profundidade de centímetros para metros.',
            'Divida sapatas em L ou escalonadas em retângulos e some cada volume.',
            'Use uma perda um pouco maior em valas irregulares, fundos desiguais ou laterais abertas.',
            'Calcule separadamente os sacos de 20 kg e 25 kg para comprar a medida disponível.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Erros comuns com o concreto das sapatas' },
        {
          type: 'list',
          items: [
            'Usar a altura do poste acima do solo em vez da profundidade real do buraco.',
            'Esquecer que o diâmetro do tubo é medido em centímetros e a profundidade em metros.',
            'Adicionar água demais à mistura em sacos, o que enfraquece e torna a sapata porosa.',
            'Pedir exatamente o volume calculado e faltar concreto ao encher vários pilares.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
        {
          type: 'faq',
          items: [
            {
              question: 'Qual deve ser a profundidade das sapatas de concreto?',
              answer: 'Devem ficar abaixo da linha de geada e apoiar em solo firme. São comuns 30 a 60 cm em zonas amenas e 90 a 120 cm ou mais em climas frios. Confirme a profundidade com a norma local ou um engenheiro.',
            },
            {
              question: 'Quanto concreto precisa um tubo de 25 cm?',
              answer: 'Um tubo de 25 cm de diâmetro e 1,2 m de profundidade contém cerca de 0,059 m³. Isso equivale a 6 sacos de 25 kg ou 7 sacos de 20 kg, mais uma pequena perda.',
            },
            {
              question: 'Quantos sacos de concreto para um buraco de 30 por 90 cm?',
              answer: 'Um buraco de 30 cm por 90 cm contém cerca de 0,064 m³. Precisa de aproximadamente 6 sacos de 25 kg ou 8 sacos de 20 kg. Acrescente 10 % se o fundo estiver irregular.',
            },
            {
              question: 'Como calculo o concreto de uma sapata corrida?',
              answer: 'Multiplique comprimento por largura por profundidade na mesma unidade. Uma sapata de 6 m de comprimento, 45 cm de largura e 30 cm de profundidade tem 0,81 m³. Multiplique pelo número de sapatas e acrescente a perda.',
            },
            {
              question: 'As sapatas de concreto precisam de armadura?',
              answer: 'Muitas sapatas e pilares exigem barras verticais ou gaiola de armadura contra fissuras e levantamento. Siga o projeto estrutural ou a norma local para diâmetro, espaçamento e profundidade de ancoragem.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calcule o concreto da sua sapata agora' },
        {
          type: 'calculator-cta',
          view: 'concrete-footing-calculator',
          title: 'Calculadora de sapatas e tubos',
          body: 'Escolha um pilar redondo com tubo ou uma sapata corrida retangular, informe diâmetro ou largura e profundidade, quantidade e perda para ver o volume total e os sacos de 20 e 25 kg.',
        },
      ],
    },
    fr: {
      imageAlt: 'Coupe architecturale de poteaux ronds en tube de 20, 25 et 30 cm à côté d’une semelle filante armée',
      ogImageAlt: 'Coupe architecturale de poteaux ronds en tube de 20, 25 et 30 cm à côté d’une semelle filante armée',
      title: 'Profondeur des semelles et nombre de sacs de béton',
      description:
        'Découvrez la profondeur des semelles béton, le dimensionnement des poteaux en tube et semelles filantes, et le nombre de sacs nécessaires.',
      excerpt:
        'Guide pratique des semelles : profondeur hors gel, dimensions courantes des tubes et tranchées, formules de volume et exemple pour quatre poteaux.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Réponse rapide : profondeur de semelle et béton nécessaire' },
        {
          type: 'paragraph',
          text: 'Les semelles en béton doivent descendre sous la ligne de gel et reposer sur un sol ferme et non remanié. Dans beaucoup de régions froides, cela signifie 90 à 120 cm de profondeur, tandis que les climats doux se contentent souvent de 30 à 60 cm. Confirmez toujours la profondeur auprès du service d’urbanisme ou d’un ingénieur structure. Pour le béton, un poteau en tube de 25 cm de diamètre sur 1,2 m de profondeur contient environ 0,059 m³, soit 6 sacs de 25 kg avant marge. Quatre poteaux de ce type demandent environ 24 sacs de 25 kg avec 10 % de marge.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'La profondeur relève de la réglementation',
          body: 'La profondeur hors gel, la portance du sol et la soulèvement varient selon le lieu. Reprenez la profondeur des plans approuvés ou faites-la confirmer avant de creuser.',
        },
        { type: 'heading', level: 2, id: 'footing-depth', text: 'Quelle profondeur pour les semelles en béton ?' },
        {
          type: 'paragraph',
          text: 'Une semelle répartit la charge d’un poteau, d’un pilier ou d’un mur sur une surface de sol suffisante pour éviter les tassements. Sa base doit se trouver sous la ligne de gel pour que le sol gelé ne la soulève pas, et reposer sur un terrain stable non remanié par l’excavation. Les dispositions courantes comprennent une base élargie pour augmenter la portance et une cage ou des barres verticales contre la fissuration et le soulèvement. La réglementation locale fixe la profondeur et la taille minimales pour terrasses, porches, clôtures et extensions.',
        },
        {
          type: 'table',
          headers: ['Type de semelle', 'Dimension typique', 'Profondeur typique'],
          rows: [
            ['Poteau de terrasse en tube', '25 à 30 cm de diamètre', 'Sous la ligne de gel, souvent 90 à 120 cm'],
            ['Trou de poteau de clôture', '20 à 30 cm de diamètre', '60 à 90 cm, ou un tiers de la hauteur du poteau'],
            ['Semelle filante de mur', '30 à 60 cm de large', '30 à 60 cm sous le niveau du sol'],
            ['Semelle isolée', 'Carrée ou ronde', 'Selon l’étude structurelle et le sol'],
          ],
        },
        {
          type: 'paragraph',
          text: 'En climat chaud, une semelle de 30 cm peut suffire pour une petite terrasse, alors que les régions froides exigent souvent 105 à 120 cm ou plus. Les argiles lourdes, les remblais meubles et les terrains en pente peuvent demander plus de profondeur, un remblai compacté ou un drainage. N’appuyez jamais une semelle sur de la terre végétale, des racines ou un remblai mou ; creusez jusqu’au sol ferme et retirez les matériaux meubles au fond du trou.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Exemple résolu : sacs pour quatre poteaux en tube' },
        {
          type: 'paragraph',
          text: 'Supposons qu’un plan de terrasse prévoie quatre poteaux ronds en tube de 25 cm de diamètre et 1,2 m de profondeur. Le volume d’un cylindre est pi divisé par 4, multiplié par le diamètre au carré et par la profondeur. Convertissez d’abord le diamètre en mètres, calculez un poteau, multipliez par quatre et ajoutez 10 % de marge. La dernière étape divise le volume total par 0,011 m³, le rendement d’un sac de 25 kg.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Convertissez le diamètre : 25 cm ÷ 100 = 0,25 m.',
            'Un poteau : π ÷ 4 × 0,25² × 1,2 m = 0,059 m³.',
            'Quatre poteaux : 0,059 m³ × 4 = 0,236 m³.',
            'Ajoutez 10 % de marge : 0,236 × 1,10 = 0,26 m³.',
            'Divisez par le rendement : 0,26 ÷ 0,011 = 24 sacs de 25 kg.',
          ],
        },
        { type: 'heading', level: 2, id: 'trench-footing', text: 'Semelles filantes : volume et nombre de sacs' },
        {
          type: 'paragraph',
          text: 'Une semelle filante rectangulaire se calcule par longueur × largeur × profondeur, avec toutes les mesures dans la même unité. Pour une semelle de 6 m de long, 45 cm de large et 30 cm de profondeur, le volume vaut 6 × 0,45 × 0,30 = 0,81 m³. Avec 10 % de marge, on obtient 0,89 m³, soit 81 sacs de 25 kg de béton. S’il y a plusieurs semelles identiques, calculez-en une puis multipliez par le nombre de tronçons.',
        },
        {
          type: 'list',
          items: [
            'Convertissez les mesures avant de multiplier : largeur et profondeur de centimètres en mètres.',
            'Décomposez les semelles en L ou en gradins en rectangles et additionnez chaque volume.',
            'Prévoyez une marge un peu plus forte pour les tranchées irrégulières, les fonds inégaux ou les côtés évasés.',
            'Calculez séparément les sacs de 20 kg et de 25 kg pour acheter la taille disponible.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Erreurs fréquentes avec le béton des semelles' },
        {
          type: 'list',
          items: [
            'Utiliser la hauteur du poteau au-dessus du sol au lieu de la profondeur réelle du trou.',
            'Oublier que le diamètre du tube se mesure en centimètres et la profondeur en mètres.',
            'Ajouter trop d’eau au mélange en sacs, ce qui affaiblit la semelle et la rend poreuse.',
            'Commander exactement le volume calculé et manquer de béton en remplissant plusieurs poteaux.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Questions fréquentes' },
        {
          type: 'faq',
          items: [
            {
              question: 'Quelle profondeur pour les semelles en béton ?',
              answer: 'Elles doivent descendre sous la ligne de gel et reposer sur un sol ferme. On compte souvent 30 à 60 cm en zone douce et 90 à 120 cm ou plus en climat froid. Confirmez la profondeur avec la réglementation locale ou un ingénieur.',
            },
            {
              question: 'Quel volume de béton pour un tube de 25 cm ?',
              answer: 'Un tube de 25 cm de diamètre sur 1,2 m de profondeur contient environ 0,059 m³. Cela correspond à 6 sacs de 25 kg ou 7 sacs de 20 kg, plus une petite marge.',
            },
            {
              question: 'Combien de sacs de béton pour un trou de 30 sur 90 cm ?',
              answer: 'Un trou de 30 cm sur 90 cm contient environ 0,064 m³. Il faut environ 6 sacs de 25 kg ou 8 sacs de 20 kg. Ajoutez 10 % si le fond est irrégulier.',
            },
            {
              question: 'Comment calculer le béton d’une semelle filante ?',
              answer: 'Multipliez longueur × largeur × profondeur dans la même unité. Une semelle de 6 m de long, 45 cm de large et 30 cm de profondeur représente 0,81 m³. Multipliez par le nombre de semelles et ajoutez la marge.',
            },
            {
              question: 'Faut-il une armature dans les semelles en béton ?',
              answer: 'De nombreuses semelles et poteaux exigent des barres verticales ou une cage d’armature contre la fissuration et le soulèvement. Suivez le plan structurel ou la réglementation locale pour le diamètre, l’espacement et l’ancrage.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calculez le béton de votre semelle maintenant' },
        {
          type: 'calculator-cta',
          view: 'concrete-footing-calculator',
          title: 'Calculateur de semelles et tubes',
          body: 'Choisissez un poteau rond en tube ou une semelle filante rectangulaire, entrez diamètre ou largeur et profondeur, quantité et marge pour obtenir le volume total et les sacs de 20 et 25 kg.',
        },
      ],
    },
    de: {
      imageAlt: 'Architektonischer Schnitt von runden Sonotube-Pfosten mit 20, 25 und 30 cm neben einem bewehrten Streifenfundament',
      ogImageAlt: 'Architektonischer Schnitt von runden Sonotube-Pfosten mit 20, 25 und 30 cm neben einem bewehrten Streifenfundament',
      title: 'Fundamenttiefe und Betonsack-Anzahl Ratgeber',
      description:
        'Erfahren Sie, wie tief Betonfundamente sein müssen, wie Sie Sonotube-Pfosten und Streifenfundamente bemessen und wie viele Betonsäcke nötig sind.',
      excerpt:
        'Praxisratgeber Fundamente: Frosttiefe, übliche Maße für Sonotube und Gräben, Volumenformeln und ein Rechenbeispiel für vier Pfosten.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Kurzantwort: Fundamenttiefe und Betonmenge' },
        {
          type: 'paragraph',
          text: 'Betonfundamente müssen unter die Frostgrenze reichen und auf festem, ungestörtem Boden stehen. In vielen kalten Regionen bedeutet das 90 bis 120 cm Tiefe, während milde Regionen oft mit 30 bis 60 cm auskommen. Lassen Sie die nötige Tiefe immer vom Bauamt oder einem Statiker bestätigen. Für den Beton fasst ein Sonotube-Pfosten mit 25 cm Durchmesser und 1,2 m Tiefe etwa 0,059 m³, also 6 Säcke à 25 kg ohne Reserve. Vier solcher Pfosten brauchen mit 10 % Reserve rund 24 Säcke à 25 kg.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Die Tiefe ist eine Bauordnungsfrage',
          body: 'Frostgrenze, Tragfähigkeit und Auftrieb unterscheiden sich je nach Ort. Nehmen Sie die Tiefe aus den genehmigten Plänen oder lassen Sie sie vor dem Aushub bestätigen.',
        },
        { type: 'heading', level: 2, id: 'footing-depth', text: 'Wie tief müssen Betonfundamente sein?' },
        {
          type: 'paragraph',
          text: 'Ein Fundament verteilt die Last eines Pfostens, Pfeilers oder einer Wand auf ausreichend Boden, damit sich das Bauwerk nicht setzt. Die Sohle muss unter der Frostgrenze liegen, damit gefrorener Boden sie nicht hebt, und auf stabilem, nicht durch den Aushub gestörtem Boden ruhen. Übliche Details sind ein verbreiterter Fuß für mehr Auflagefläche und ein Bewehrungskorb oder senkrechte Stäbe gegen Risse und Auftrieb. Die örtliche Bauordnung legt Mindesttiefe und -größe für Terrassen, Vordächer, Zäune und Anbauten fest.',
        },
        {
          type: 'table',
          headers: ['Fundamenttyp', 'Typische Größe', 'Typische Tiefe'],
          rows: [
            ['Terrassenpfosten im Sonotube', '25 bis 30 cm Durchmesser', 'Unter der Frostgrenze, oft 90 bis 120 cm'],
            ['Loch für Zaunpfosten', '20 bis 30 cm Durchmesser', '60 bis 90 cm oder ein Drittel der Pfostenhöhe'],
            ['Streifenfundament für Wand', '30 bis 60 cm breit', '30 bis 60 cm unter Gelände'],
            ['Einzelfundament', 'Quadratisch oder rund', 'Nach Statik und Bodenbeschaffenheit'],
          ],
        },
        {
          type: 'paragraph',
          text: 'In warmen Regionen kann ein 30 cm tiefes Fundament für eine kleine Terrasse ausreichen, während nördliche Gebiete oft 105 bis 120 cm oder mehr verlangen. Schwerer Lehm, lockerer Auffüllboden und Hanglagen können größere Tiefe, verdichtete Verfüllung oder Drainage erfordern. Setzen Sie Fundamente nie auf Mutterboden, Wurzeln oder weichen Füllboden; graben Sie bis zum festen Boden und entfernen Sie loses Material von der Sohle.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Rechenbeispiel: Säcke für vier Sonotube-Pfosten' },
        {
          type: 'paragraph',
          text: 'Nehmen wir an, ein Terrassenplan sieht vier runde Sonotube-Pfosten mit 25 cm Durchmesser und 1,2 m Tiefe vor. Das Volumen eines Zylinders ist pi geteilt durch 4, mal Durchmesser zum Quadrat, mal Tiefe. Rechnen Sie zuerst den Durchmesser in Meter um, berechnen Sie einen Pfosten, multiplizieren Sie mit vier und geben Sie 10 % Reserve dazu. Der letzte Schritt teilt das Gesamtvolumen durch 0,011 m³, die Ergiebigkeit eines 25-kg-Sacks.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Durchmesser umrechnen: 25 cm ÷ 100 = 0,25 m.',
            'Ein Pfosten: π ÷ 4 × 0,25² × 1,2 m = 0,059 m³.',
            'Vier Pfosten: 0,059 m³ × 4 = 0,236 m³.',
            '10 % Reserve zugeben: 0,236 × 1,10 = 0,26 m³.',
            'Durch die Ergiebigkeit teilen: 0,26 ÷ 0,011 = 24 Säcke à 25 kg.',
          ],
        },
        { type: 'heading', level: 2, id: 'trench-footing', text: 'Streifenfundamente: Volumen und Sackzahl' },
        {
          type: 'paragraph',
          text: 'Ein rechteckiges Streifenfundament wird als Länge mal Breite mal Tiefe berechnet, alle Maße in derselben Einheit. Für ein Fundament mit 6 m Länge, 45 cm Breite und 30 cm Tiefe ergibt sich 6 × 0,45 × 0,30 = 0,81 m³. Mit 10 % Reserve sind es 0,89 m³, also 81 Säcke à 25 kg Beton. Bei mehreren gleichen Fundamenten berechnen Sie eines und multiplizieren mit der Anzahl der Abschnitte.',
        },
        {
          type: 'list',
          items: [
            'Rechnen Sie die Maße vor dem Multiplizieren um: Breite und Tiefe von Zentimetern in Meter.',
            'Teilen Sie L-förmige oder abgestufte Fundamente in Rechtecke und addieren Sie jedes Volumen.',
            'Planen Sie bei unregelmäßigen Gräben, unebenem Boden oder geböschten Seiten etwas mehr Reserve ein.',
            'Berechnen Sie Säcke à 20 kg und 25 kg getrennt, um die verfügbare Größe kaufen zu können.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Häufige Fehler beim Beton für Fundamente' },
        {
          type: 'list',
          items: [
            'Die Pfostenhöhe über dem Boden statt der tatsächlichen Lochtippe verwenden.',
            'Vergessen, dass der Sonotube-Durchmesser in Zentimetern und die Tiefe in Metern gemessen wird.',
            'Zu viel Wasser zur Sackmischung geben, wodurch das Fundament schwach und porös wird.',
            'Genau das berechnete Volumen bestellen und beim Füllen mehrerer Pfosten knapp werden.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
        {
          type: 'faq',
          items: [
            {
              question: 'Wie tief müssen Betonfundamente sein?',
              answer: 'Sie müssen unter die Frostgrenze reichen und auf festem Boden stehen. Üblich sind 30 bis 60 cm in milden Gebieten und 90 bis 120 cm oder mehr in kalten Klimazonen. Lassen Sie die Tiefe durch Bauordnung oder Statiker bestätigen.',
            },
            {
              question: 'Wie viel Beton braucht ein Sonotube mit 25 cm?',
              answer: 'Ein Rohr mit 25 cm Durchmesser und 1,2 m Tiefe fasst etwa 0,059 m³. Das entspricht 6 Säcken à 25 kg oder 7 Säcken à 20 kg, plus eine kleine Reserve.',
            },
            {
              question: 'Wie viele Betonsäcke für ein Loch mit 30 mal 90 cm?',
              answer: 'Ein Loch mit 30 cm mal 90 cm fasst etwa 0,064 m³. Es braucht rund 6 Säcke à 25 kg oder 8 Säcke à 20 kg. Geben Sie 10 % dazu, wenn der Boden uneben ist.',
            },
            {
              question: 'Wie berechne ich den Beton für ein Streifenfundament?',
              answer: 'Multiplizieren Sie Länge × Breite × Tiefe in derselben Einheit. Ein Fundament mit 6 m Länge, 45 cm Breite und 30 cm Tiefe hat 0,81 m³. Mit der Anzahl multiplizieren und Reserve zugeben.',
            },
            {
              question: 'Brauchen Betonfundamente eine Bewehrung?',
              answer: 'Viele Fundamente und Pfeiler benötigen senkrechte Stäbe oder einen Bewehrungskorb gegen Risse und Auftrieb. Folgen Sie dem Tragwerksplan oder der örtlichen Bauordnung für Durchmesser, Abstand und Verankerungstiefe.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Berechnen Sie jetzt den Beton für Ihr Fundament' },
        {
          type: 'calculator-cta',
          view: 'concrete-footing-calculator',
          title: 'Fundament- & Sonotub-Rechner',
          body: 'Wählen Sie einen runden Sonotube-Pfosten oder ein rechteckiges Streifenfundament, geben Sie Durchmesser oder Breite und Tiefe, Menge und Reserve ein und sehen Sie Gesamtvolumen sowie Säcke à 20 und 25 kg.',
        },
      ],
    },
  },
};
