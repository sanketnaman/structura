import type { ArticleDefinition } from './types';

const HERO = {
  src: '/images/blog/ready-mix-vs-bagged-concrete.webp',
  alt: 'Split illustration comparing a ready-mix truck with stacked pre-mix concrete bags and a drum mixer',
  width: 1200,
  height: 900,
} as const;

export const concreteBagArticle: ArticleDefinition = {
  lang: 'en',
  slug: 'how-many-bags-of-concrete-do-i-need',
  category: 'concrete',
  title: 'How Many Bags of Concrete Do I Need? Bag Yield Guide',
  description:
    'Find how many 40, 60 or 80 lb concrete bags you need from slab volume, bag yield, waste allowance and a worked slab and footing example.',
  excerpt:
    'Learn how many bags of pre-mix concrete to buy for a slab, pad or footing, using bag yields, a worked example and a simple waste allowance.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 7,
  image: HERO,
  ogImage: HERO,
  relatedCalculatorViews: ['concrete-bag-calculator', 'concrete-slab-calculator', 'concrete-footing-calculator'],
  relatedArticleSlugs: [
    'how-to-calculate-yards-of-concrete',
    'how-much-concrete-do-i-need-for-a-10x10-slab',
    'how-many-bags-of-concrete-for-a-fence-post',
  ],
  includeFaqSchema: true,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Quick answer: bags equal volume divided by bag yield' },
    {
      type: 'paragraph',
      text: 'To find how many bags of concrete you need, first calculate the volume of the pour in cubic feet, then divide that volume by the yield of one bag. An 80 lb bag yields about 0.60 cubic feet, a 60 lb bag yields about 0.45 cubic feet, and a 40 lb bag yields about 0.30 cubic feet. Always round up to a whole bag and add a small waste allowance. For a typical 10 ft by 10 ft slab at 4 in thick, the pour is 33.33 cubic feet, so you need 56 bags of 80 lb concrete before waste, or about 62 bags with a 10 percent allowance.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Calculate volume before you shop',
      body: 'Bag counts are only as accurate as the volume you start with. Measure length, width and thickness in consistent units, then divide by the yield printed on the bag you plan to buy.',
    },
    { type: 'heading', level: 2, id: 'bag-yields', text: 'Concrete bag yields and coverage' },
    {
      type: 'paragraph',
      text: 'Yield means the volume of wet concrete one bag makes after you add water and mix it. Manufacturers print a yield on every bag, and small differences exist between brands and mix types. The values below are common planning figures for standard pre-mix concrete. Check your bag label before ordering, especially for fast-setting, high-strength or lightweight mixes.',
    },
    {
      type: 'table',
      headers: ['Bag size', 'Approximate yield', 'Bags per cubic yard'],
      rows: [
        ['40 lb bag', '0.30 cubic feet', '90 bags'],
        ['60 lb bag', '0.45 cubic feet', '60 bags'],
        ['80 lb bag', '0.60 cubic feet', '45 bags'],
        ['25 kg bag (metric)', '0.011 cubic meters', 'About 91 bags per m³'],
        ['20 kg bag (metric)', '0.009 cubic meters', 'About 112 bags per m³'],
      ],
    },
    {
      type: 'paragraph',
      text: 'A cubic yard holds 27 cubic feet. Dividing 27 by the bag yield gives the number of bags per yard: 45 bags of 80 lb, 60 bags of 60 lb, or 90 bags of 40 lb. In metric projects, one cubic meter needs roughly 91 bags of 25 kg or 112 bags of 20 kg. Once a pour grows past about one cubic yard, delivered ready-mix concrete is usually cheaper and much faster than mixing dozens of bags by hand.',
    },
    { type: 'heading', level: 2, id: 'worked-example', text: 'Worked example: a 10 ft by 10 ft slab' },
    {
      type: 'paragraph',
      text: 'Suppose you are pouring a 10 ft by 10 ft patio slab at 4 in thick. Convert thickness to feet by dividing by 12, then multiply length, width and thickness. The result is 33.33 cubic feet. Add a waste allowance if the subgrade is uneven or the forms are shallow. The steps below show the full calculation with a 10 percent allowance and 80 lb bags.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Convert thickness: 4 in ÷ 12 = 0.3333 ft.',
        'Find volume: 10 ft × 10 ft × 0.3333 ft = 33.33 ft³.',
        'Add waste: 33.33 × 1.10 = 36.67 ft³.',
        'Divide by bag yield: 36.67 ÷ 0.60 = 61.1 bags.',
        'Round up and order 62 bags of 80 lb concrete.',
      ],
    },
    { type: 'heading', level: 2, id: 'ordering-tips', text: 'Ordering tips for bagged concrete' },
    {
      type: 'paragraph',
      text: 'Buying bags is simple, but mixing takes time and water. Plan the pour so all bags can be mixed and placed before the first batch starts to set. Keep bags dry and stacked flat until the day of the pour. A wheelbarrow mixer or a drum mixer handles small jobs faster, and a helper keeps the pour moving at a steady pace.',
    },
    {
      type: 'list',
      items: [
        'Use a waste allowance of 5 to 10 percent for slabs and pads, and slightly more for rough trenches or footings.',
        'Buy all bags from the same batch when possible so color and setting time stay consistent.',
        'For pours over about one cubic yard, compare the bag cost with a ready-mix delivery quote.',
        'Do not add extra water to stretch the mix; too much water weakens the concrete and slows finishing.',
      ],
    },
    { type: 'heading', level: 2, id: 'common-mistakes', text: 'Common mistakes when counting bags' },
    {
      type: 'list',
      items: [
        'Forgetting to convert slab thickness from inches to feet before multiplying.',
        'Using the volume of a finished rectangular slab without adding any waste allowance.',
        'Mixing up yield per bag with coverage area per bag in square feet.',
        'Adding waste twice, once by hand and again inside the calculator or order sheet.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How many 80 lb bags of concrete are in a cubic yard?',
          answer: 'A cubic yard is 27 cubic feet. An 80 lb bag yields about 0.60 cubic feet, so you need 45 bags of 80 lb concrete per cubic yard before any waste allowance.',
        },
        {
          question: 'How many bags of concrete do I need for a 10×10 slab?',
          answer: 'A 10×10 ft slab at 4 in thick is 33.33 cubic feet. That takes 56 bags of 80 lb or 75 bags of 60 lb concrete before waste. With 10 percent waste, order 62 bags of 80 lb.',
        },
        {
          question: 'How many bags of concrete for a fence post hole?',
          answer: 'A typical 10 in by 30 in fence post hole holds about 1.36 cubic feet. That is 3 bags of 80 lb or 4 bags of 60 lb concrete. A 12 in by 36 in hole needs about 2.36 cubic feet, or 4 bags of 80 lb.',
        },
        {
          question: 'Is it cheaper to buy bags or ready-mix concrete?',
          answer: 'Bags are practical for small jobs up to about one cubic yard. For larger pours, ready-mix delivery is usually cheaper per yard and much faster, though small-load fees may apply.',
        },
        {
          question: 'Should I add water to make the bags go further?',
          answer: 'No. Extra water reduces strength and can cause cracking or a weak surface. Mix each bag with the amount of water listed on the label and buy one extra bag instead.',
        },
      ],
    },
    { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calculate your bag count now' },
    {
      type: 'calculator-cta',
      view: 'concrete-bag-calculator',
      title: 'Concrete Bag Calculator',
      body: 'Enter your slab or pad dimensions, choose a 40 lb, 60 lb or 80 lb bag and get the bag count, equivalent bag sizes and volume in seconds.',
    },
  ],
  localized: {
    es: {
      imageAlt: 'Ilustración comparativa entre un camión de concreto premezclado y sacos de mezcla seca con una mezcladora',
      ogImageAlt: 'Ilustración comparativa entre un camión de concreto premezclado y sacos de mezcla seca con una mezcladora',
      title: '¿Cuántos sacos de concreto necesito? Guía de rendimiento',
      description:
        'Calcula cuántos sacos de concreto de 20, 25 o 30 kg necesitas según el volumen, el rendimiento por saco y la merma, con un ejemplo resuelto.',
      excerpt:
        'Aprende a calcular los sacos de concreto para una losa, patio o zapata con el rendimiento por saco, un ejemplo resuelto y una merma sencilla.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Respuesta rápida: sacos igual a volumen dividido por rendimiento' },
        {
          type: 'paragraph',
          text: 'Para saber cuántos sacos de concreto necesitas, calcula primero el volumen de la losa en metros cúbicos y divídelo entre el rendimiento de un saco. Un saco de 25 kg rinde alrededor de 0,011 m³, uno de 20 kg rinde unos 0,009 m³ y uno de 30 kg rinde cerca de 0,013 m³. Redondea siempre hacia arriba y agrega una pequeña merma. Una losa de 3 × 3 m con 10 cm de espesor tiene 0,9 m³: con un 10 % de merma son 0,99 m³, es decir 90 sacos de 25 kg o 110 sacos de 20 kg.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Calcula el volumen antes de comprar',
          body: 'La cantidad de sacos depende del volumen inicial. Mide largo, ancho y espesor en unidades coherentes y divide entre el rendimiento que indica el saco que vas a comprar.',
        },
        { type: 'heading', level: 2, id: 'bag-yields', text: 'Rendimiento y cobertura de los sacos de concreto' },
        {
          type: 'paragraph',
          text: 'El rendimiento es el volumen de concreto húmedo que produce un saco después de agregar agua y mezclar. Cada fabricante lo imprime en el envase y hay pequeñas diferencias entre marcas. Los valores siguientes son cifras habituales de planificación para concreto premezclado en sacos. Revisa la etiqueta, sobre todo en mezclas de fraguado rápido o de alta resistencia.',
        },
        {
          type: 'table',
          headers: ['Tamaño del saco', 'Rendimiento aproximado', 'Sacos por metro cúbico'],
          rows: [
            ['Saco de 20 kg', '0,009 m³', 'Unos 112 sacos'],
            ['Saco de 25 kg', '0,011 m³', 'Unos 91 sacos'],
            ['Saco de 30 kg', '0,013 m³', 'Unos 77 sacos'],
            ['Saco de 60 lb (imperial)', '0,45 pies cúbicos', '60 sacos por yarda'],
            ['Saco de 80 lb (imperial)', '0,60 pies cúbicos', '45 sacos por yarda'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Un metro cúbico necesita unos 91 sacos de 25 kg o 112 sacos de 20 kg. En obras imperiales, una yarda cúbica son 27 pies cúbicos y requiere 45 sacos de 80 lb o 60 sacos de 60 lb. Cuando el volumen supera aproximadamente un metro cúbico, el concreto premezclado entregado suele ser más económico y rápido que mezclar decenas de sacos a mano.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Ejemplo resuelto: una losa de 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Supongamos una losa de patio de 3 m por 3 m con 10 cm de espesor. Convierte el espesor a metros dividiendo entre 100 y multiplica largo, ancho y espesor. El resultado es 0,9 m³. Agrega una merma si el terreno está irregular. Los pasos siguientes muestran el cálculo completo con un 10 % de merma y sacos de 25 kg.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Convierte el espesor: 10 cm ÷ 100 = 0,10 m.',
            'Calcula el volumen: 3 m × 3 m × 0,10 m = 0,9 m³.',
            'Agrega la merma: 0,9 × 1,10 = 0,99 m³.',
            'Divide entre el rendimiento: 0,99 ÷ 0,011 = 90 sacos.',
            'Redondea y compra 90 sacos de 25 kg de concreto.',
          ],
        },
        { type: 'heading', level: 2, id: 'ordering-tips', text: 'Consejos para pedir concreto en sacos' },
        {
          type: 'paragraph',
          text: 'Comprar sacos es sencillo, pero mezclar lleva tiempo y agua. Organiza la faena para que todos los sacos se mezclen y coloquen antes de que empiece a fraguar el primer lote. Mantén los sacos secos y apilados en plano hasta el día del vaciado. Una mezcladora de tambor o una carretilla agilizan los trabajos pequeños y un ayudante mantiene el ritmo.',
        },
        {
          type: 'list',
          items: [
            'Usa una merma del 5 al 10 % en losas y patios, y algo más en zanjas o zapatas irregulares.',
            'Compra todos los sacos del mismo lote cuando sea posible para mantener el color y el fraguado.',
            'Si el volumen supera un metro cúbico, compara el costo de los sacos con una cotización de concreto premezclado.',
            'No agregues agua extra para rendir la mezcla; demasiada agua reduce la resistencia del concreto.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Errores frecuentes al contar sacos' },
        {
          type: 'list',
          items: [
            'Olvidar convertir el espesor de centímetros a metros antes de multiplicar.',
            'Usar el volumen de la losa terminada sin agregar ninguna merma.',
            'Confundir el rendimiento por saco con la cobertura en metros cuadrados.',
            'Agregar la merma dos veces, una a mano y otra dentro de la calculadora.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
        {
          type: 'faq',
          items: [
            {
              question: '¿Cuántos sacos de concreto de 25 kg hay en un metro cúbico?',
              answer: 'Un metro cúbico necesita unos 91 sacos de 25 kg antes de la merma, porque cada saco rinde aproximadamente 0,011 m³.',
            },
            {
              question: '¿Cuántos sacos necesito para una losa de 3 × 3 m con 10 cm?',
              answer: 'La losa tiene 0,9 m³. Con un 10 % de merma son 0,99 m³, equivalentes a 90 sacos de 25 kg o 110 sacos de 20 kg.',
            },
            {
              question: '¿Cuántos sacos de concreto necesito para un poste de cerca?',
              answer: 'Un hueco típico de 25 cm por 75 cm contiene unos 0,038 m³, es decir 4 sacos de 25 kg. Para un hueco de 30 cm por 90 cm necesitas unos 0,064 m³, o 6 sacos de 25 kg.',
            },
            {
              question: '¿Conviene comprar sacos o pedir concreto premezclado?',
              answer: 'Los sacos sirven para trabajos pequeños de hasta un metro cúbico. En volúmenes mayores, el concreto premezclado suele ser más barato y rápido.',
            },
            {
              question: '¿Debo agregar agua para que rindan más los sacos?',
              answer: 'No. El agua extra reduce la resistencia y puede provocar grietas. Mezcla cada saco con la cantidad indicada en la etiqueta y compra un saco de reserva.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calcula tus sacos ahora' },
        {
          type: 'calculator-cta',
          view: 'concrete-bag-calculator',
          title: 'Calculadora de sacos de concreto',
          body: 'Ingresa las medidas de la losa o patio, elige un saco de 20, 25 o 30 kg y obtén la cantidad de sacos, las equivalencias y el volumen en segundos.',
        },
      ],
    },
    pt: {
      imageAlt: 'Ilustração comparativa entre um caminhão de concreto usinado e sacos de mistura seca com um misturador',
      ogImageAlt: 'Ilustração comparativa entre um caminhão de concreto usinado e sacos de mistura seca com um misturador',
      title: 'Quantos sacos de concreto eu preciso? Guia de rendimento',
      description:
        'Calcule quantos sacos de concreto de 20, 25 ou 30 kg você precisa pelo volume, pelo rendimento de cada saco e pela perda, com exemplo resolvido.',
      excerpt:
        'Aprenda a calcular os sacos de concreto para uma laje, pátio ou sapata usando o rendimento por saco, um exemplo resolvido e uma perda simples.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Resposta rápida: sacos igual a volume dividido pelo rendimento' },
        {
          type: 'paragraph',
          text: 'Para saber quantos sacos de concreto você precisa, calcule primeiro o volume da laje em metros cúbicos e divida pelo rendimento de um saco. Um saco de 25 kg rende cerca de 0,011 m³, um de 20 kg rende uns 0,009 m³ e um de 30 kg rende perto de 0,013 m³. Arredonde sempre para cima e acrescente uma pequena perda. Uma laje de 3 × 3 m com 10 cm de espessura tem 0,9 m³: com 10 % de perda são 0,99 m³, ou seja, 90 sacos de 25 kg ou 110 sacos de 20 kg.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Calcule o volume antes de comprar',
          body: 'A quantidade de sacos depende do volume inicial. Meça comprimento, largura e espessura em unidades coerentes e divida pelo rendimento indicado no saco que você vai comprar.',
        },
        { type: 'heading', level: 2, id: 'bag-yields', text: 'Rendimento e cobertura dos sacos de concreto' },
        {
          type: 'paragraph',
          text: 'O rendimento é o volume de concreto úmido que um saco produz depois de adicionar água e misturar. Cada fabricante imprime o valor na embalagem e existem pequenas diferenças entre marcas. Os valores abaixo são referências comuns de planejamento para concreto pré-misturado em sacos. Confira o rótulo, principalmente em misturas de pega rápida ou alta resistência.',
        },
        {
          type: 'table',
          headers: ['Tamanho do saco', 'Rendimento aproximado', 'Sacos por metro cúbico'],
          rows: [
            ['Saco de 20 kg', '0,009 m³', 'Cerca de 112 sacos'],
            ['Saco de 25 kg', '0,011 m³', 'Cerca de 91 sacos'],
            ['Saco de 30 kg', '0,013 m³', 'Cerca de 77 sacos'],
            ['Saco de 60 lb (imperial)', '0,45 pés cúbicos', '60 sacos por jarda'],
            ['Saco de 80 lb (imperial)', '0,60 pés cúbicos', '45 sacos por jarda'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Um metro cúbico precisa de cerca de 91 sacos de 25 kg ou 112 sacos de 20 kg. Em obras imperiais, uma jarda cúbica tem 27 pés cúbicos e exige 45 sacos de 80 lb ou 60 sacos de 60 lb. Quando o volume passa de mais ou menos um metro cúbico, o concreto usinado entregue costuma ser mais barato e rápido do que misturar dezenas de sacos à mão.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Exemplo resolvido: uma laje de 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Considere uma laje de pátio de 3 m por 3 m com 10 cm de espessura. Converta a espessura para metros dividindo por 100 e multiplique comprimento, largura e espessura. O resultado é 0,9 m³. Acrescente uma perda se o terreno estiver irregular. Os passos abaixo mostram o cálculo completo com 10 % de perda e sacos de 25 kg.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Converta a espessura: 10 cm ÷ 100 = 0,10 m.',
            'Calcule o volume: 3 m × 3 m × 0,10 m = 0,9 m³.',
            'Acrescente a perda: 0,9 × 1,10 = 0,99 m³.',
            'Divida pelo rendimento: 0,99 ÷ 0,011 = 90 sacos.',
            'Arredonde e compre 90 sacos de 25 kg de concreto.',
          ],
        },
        { type: 'heading', level: 2, id: 'ordering-tips', text: 'Dicas para pedir concreto em sacos' },
        {
          type: 'paragraph',
          text: 'Comprar sacos é simples, mas misturar leva tempo e água. Organize o serviço para que todos os sacos sejam misturados e lançados antes de o primeiro lote começar a endurecer. Mantenha os sacos secos e empilhados na horizontal até o dia da concretagem. Um misturador de tambor agiliza trabalhos pequenos e um ajudante mantém o ritmo.',
        },
        {
          type: 'list',
          items: [
            'Use uma perda de 5 a 10 % em lajes e pátios, e um pouco mais em valas ou sapatas irregulares.',
            'Compre todos os sacos do mesmo lote quando possível para manter a cor e a pega consistentes.',
            'Se o volume passar de um metro cúbico, compare o custo dos sacos com um orçamento de concreto usinado.',
            'Não adicione água extra para render a mistura; água demais reduz a resistência do concreto.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Erros comuns ao contar sacos' },
        {
          type: 'list',
          items: [
            'Esquecer de converter a espessura de centímetros para metros antes de multiplicar.',
            'Usar o volume da laje pronta sem acrescentar nenhuma perda.',
            'Confundir o rendimento por saco com a cobertura em metros quadrados.',
            'Acrescentar a perda duas vezes, uma à mão e outra dentro da calculadora.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
        {
          type: 'faq',
          items: [
            {
              question: 'Quantos sacos de concreto de 25 kg existem em um metro cúbico?',
              answer: 'Um metro cúbico precisa de cerca de 91 sacos de 25 kg antes da perda, porque cada saco rende aproximadamente 0,011 m³.',
            },
            {
              question: 'Quantos sacos preciso para uma laje de 3 × 3 m com 10 cm?',
              answer: 'A laje tem 0,9 m³. Com 10 % de perda são 0,99 m³, equivalentes a 90 sacos de 25 kg ou 110 sacos de 20 kg.',
            },
            {
              question: 'Quantos sacos de concreto preciso para um poste de cerca?',
              answer: 'Um buraco típico de 25 cm por 75 cm contém cerca de 0,038 m³, ou 4 sacos de 25 kg. Para um buraco de 30 cm por 90 cm são cerca de 0,064 m³, ou 6 sacos de 25 kg.',
            },
            {
              question: 'Vale mais comprar sacos ou pedir concreto usinado?',
              answer: 'Os sacos servem para trabalhos pequenos de até um metro cúbico. Em volumes maiores, o concreto usinado costuma ser mais barato e rápido.',
            },
            {
              question: 'Devo adicionar água para os sacos renderem mais?',
              answer: 'Não. Água extra reduz a resistência e pode causar fissuras. Misture cada saco com a água indicada no rótulo e compre um saco de reserva.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calcule seus sacos agora' },
        {
          type: 'calculator-cta',
          view: 'concrete-bag-calculator',
          title: 'Calculadora de sacos de concreto',
          body: 'Informe as medidas da laje ou pátio, escolha um saco de 20, 25 ou 30 kg e veja a quantidade de sacos, as equivalências e o volume em segundos.',
        },
      ],
    },
    fr: {
      imageAlt: 'Illustration comparant un camion de béton prêt à l’emploi et des sacs de mélange sec avec une bétonnière',
      ogImageAlt: 'Illustration comparant un camion de béton prêt à l’emploi et des sacs de mélange sec avec une bétonnière',
      title: 'Combien de sacs de béton me faut-il ? Guide de rendement',
      description:
        'Calculez le nombre de sacs de béton de 20, 25 ou 30 kg selon le volume, le rendement par sac et la marge, avec un exemple résolu.',
      excerpt:
        'Apprenez à calculer les sacs de béton pour une dalle, une terrasse ou une semelle avec le rendement par sac, un exemple résolu et une marge simple.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Réponse rapide : sacs égaux volume divisé par rendement' },
        {
          type: 'paragraph',
          text: 'Pour savoir combien de sacs de béton il faut, calculez d’abord le volume de la dalle en mètres cubes, puis divisez-le par le rendement d’un sac. Un sac de 25 kg donne environ 0,011 m³, un sac de 20 kg environ 0,009 m³ et un sac de 30 kg près de 0,013 m³. Arrondissez toujours à l’unité supérieure et ajoutez une petite marge. Une dalle de 3 × 3 m sur 10 cm représente 0,9 m³ : avec 10 % de marge, il faut 0,99 m³, soit 90 sacs de 25 kg ou 110 sacs de 20 kg.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Calculez le volume avant d’acheter',
          body: 'Le nombre de sacs dépend du volume de départ. Mesurez longueur, largeur et épaisseur dans la même unité, puis divisez par le rendement indiqué sur le sac choisi.',
        },
        { type: 'heading', level: 2, id: 'bag-yields', text: 'Rendement et couverture des sacs de béton' },
        {
          type: 'paragraph',
          text: 'Le rendement est le volume de béton frais produit par un sac après ajout d’eau et malaxage. Chaque fabricant l’imprime sur l’emballage et de petites différences existent entre les marques. Les valeurs ci-dessous sont des repères courants pour le béton prêt à gâcher. Vérifiez l’étiquette, surtout pour les mélanges à prise rapide ou haute résistance.',
        },
        {
          type: 'table',
          headers: ['Taille du sac', 'Rendement approximatif', 'Sacs par mètre cube'],
          rows: [
            ['Sac de 20 kg', '0,009 m³', 'Environ 112 sacs'],
            ['Sac de 25 kg', '0,011 m³', 'Environ 91 sacs'],
            ['Sac de 30 kg', '0,013 m³', 'Environ 77 sacs'],
            ['Sac de 60 lb (impérial)', '0,45 pied cube', '60 sacs par yard'],
            ['Sac de 80 lb (impérial)', '0,60 pied cube', '45 sacs par yard'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Un mètre cube demande environ 91 sacs de 25 kg ou 112 sacs de 20 kg. En unités impériales, un yard cube compte 27 pieds cubes et exige 45 sacs de 80 lb ou 60 sacs de 60 lb. Au-delà d’environ un mètre cube, le béton livré en toupie est souvent moins cher et beaucoup plus rapide que de mélanger des dizaines de sacs à la main.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Exemple résolu : une dalle de 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Prenons une dalle de terrasse de 3 m par 3 m sur 10 cm d’épaisseur. Convertissez l’épaisseur en mètres en divisant par 100, puis multipliez longueur, largeur et épaisseur. Le résultat est 0,9 m³. Ajoutez une marge si le sol est irrégulier. Les étapes ci-dessous montrent le calcul complet avec 10 % de marge et des sacs de 25 kg.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Convertissez l’épaisseur : 10 cm ÷ 100 = 0,10 m.',
            'Calculez le volume : 3 m × 3 m × 0,10 m = 0,9 m³.',
            'Ajoutez la marge : 0,9 × 1,10 = 0,99 m³.',
            'Divisez par le rendement : 0,99 ÷ 0,011 = 90 sacs.',
            'Arrondissez et achetez 90 sacs de 25 kg de béton.',
          ],
        },
        { type: 'heading', level: 2, id: 'ordering-tips', text: 'Conseils pour commander du béton en sacs' },
        {
          type: 'paragraph',
          text: 'Acheter des sacs est simple, mais le mélange prend du temps et de l’eau. Organisez la coulée pour que tous les sacs soient mélangés et placés avant que le premier lot ne commence à prendre. Gardez les sacs au sec et à plat jusqu’au jour de la coulée. Une bétonnière à tambour accélère les petits travaux et un aide maintient un rythme régulier.',
        },
        {
          type: 'list',
          items: [
            'Prévoyez une marge de 5 à 10 % pour les dalles et terrasses, et un peu plus pour les tranchées ou semelles irrégulières.',
            'Achetez tous les sacs du même lot si possible pour garder une couleur et une prise régulières.',
            'Au-delà d’un mètre cube, comparez le coût des sacs avec un devis de béton prêt à l’emploi.',
            'N’ajoutez pas d’eau supplémentaire pour allonger le mélange ; trop d’eau affaiblit le béton.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Erreurs fréquentes dans le comptage des sacs' },
        {
          type: 'list',
          items: [
            'Oublier de convertir l’épaisseur des centimètres en mètres avant de multiplier.',
            'Utiliser le volume de la dalle finie sans ajouter de marge.',
            'Confondre le rendement par sac avec la couverture en mètres carrés.',
            'Ajouter la marge deux fois, une fois à la main et une fois dans le calculateur.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Questions fréquentes' },
        {
          type: 'faq',
          items: [
            {
              question: 'Combien de sacs de béton de 25 kg dans un mètre cube ?',
              answer: 'Un mètre cube demande environ 91 sacs de 25 kg avant marge, car chaque sac donne à peu près 0,011 m³.',
            },
            {
              question: 'Combien de sacs pour une dalle de 3 × 3 m sur 10 cm ?',
              answer: 'La dalle représente 0,9 m³. Avec 10 % de marge, il faut 0,99 m³, soit 90 sacs de 25 kg ou 110 sacs de 20 kg.',
            },
            {
              question: 'Combien de sacs de béton pour un poteau de clôture ?',
              answer: 'Un trou typique de 25 cm sur 75 cm contient environ 0,038 m³, soit 4 sacs de 25 kg. Pour un trou de 30 cm sur 90 cm, comptez environ 0,064 m³, soit 6 sacs de 25 kg.',
            },
            {
              question: 'Vaut-il mieux acheter des sacs ou commander du béton prêt à l’emploi ?',
              answer: 'Les sacs conviennent aux petits travaux jusqu’à environ un mètre cube. Pour de plus grands volumes, le béton livré est souvent moins cher et plus rapide.',
            },
            {
              question: 'Faut-il ajouter de l’eau pour faire durer les sacs plus longtemps ?',
              answer: 'Non. L’eau en excès réduit la résistance et peut fissurer le béton. Mélangez chaque sac avec la quantité indiquée sur l’étiquette et achetez un sac de réserve.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calculez vos sacs maintenant' },
        {
          type: 'calculator-cta',
          view: 'concrete-bag-calculator',
          title: 'Calculateur de sacs de béton',
          body: 'Entrez les dimensions de la dalle ou terrasse, choisissez un sac de 20, 25 ou 30 kg et obtenez le nombre de sacs, les équivalences et le volume en quelques secondes.',
        },
      ],
    },
    de: {
      imageAlt: 'Vergleichsillustration eines Fertigbeton-Lkw mit gestapelten Betonsäcken und einem Betonmischer',
      ogImageAlt: 'Vergleichsillustration eines Fertigbeton-Lkw mit gestapelten Betonsäcken und einem Betonmischer',
      title: 'Wie viele Betonsäcke brauche ich? Ergiebigkeits-Ratgeber',
      description:
        'Berechnen Sie, wie viele Betonsäcke mit 20, 25 oder 30 kg Sie brauchen – aus Volumen, Ergiebigkeit pro Sack und Reserve, mit Rechenbeispiel.',
      excerpt:
        'Lernen Sie, wie viele Betonsäcke Sie für Platte, Hof oder Fundament brauchen – mit Ergiebigkeit pro Sack, Rechenbeispiel und einfacher Reserve.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Kurzantwort: Säcke gleich Volumen geteilt durch Ergiebigkeit' },
        {
          type: 'paragraph',
          text: 'Um die Zahl der Betonsäcke zu ermitteln, berechnen Sie zuerst das Volumen der Platte in Kubikmetern und teilen es durch die Ergiebigkeit eines Sacks. Ein 25-kg-Sack ergibt etwa 0,011 m³, ein 20-kg-Sack etwa 0,009 m³ und ein 30-kg-Sack rund 0,013 m³. Runden Sie immer auf und geben Sie eine kleine Reserve dazu. Eine Platte mit 3 × 3 m und 10 cm Dicke hat 0,9 m³: Mit 10 % Reserve sind es 0,99 m³, also 90 Säcke à 25 kg oder 110 Säcke à 20 kg.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Berechnen Sie das Volumen vor dem Kauf',
          body: 'Die Sackzahl ist nur so genau wie das Ausgangsvolumen. Messen Sie Länge, Breite und Dicke in derselben Einheit und teilen Sie durch die Ergiebigkeit auf dem gewählten Sack.',
        },
        { type: 'heading', level: 2, id: 'bag-yields', text: 'Ergiebigkeit und Reichweite von Betonsäcken' },
        {
          type: 'paragraph',
          text: 'Die Ergiebigkeit ist das Volumen an Frischbeton, das ein Sack nach Zugabe von Wasser und Mischen liefert. Jeder Hersteller druckt sie auf die Verpackung, und zwischen Marken gibt es kleine Unterschiede. Die Werte unten sind übliche Planungszahlen für Standard-Trockenbeton. Prüfen Sie das Etikett, besonders bei Schnellbindern oder hochfesten Mischungen.',
        },
        {
          type: 'table',
          headers: ['Sackgröße', 'Ungefähre Ergiebigkeit', 'Säcke pro Kubikmeter'],
          rows: [
            ['Sack mit 20 kg', '0,009 m³', 'Etwa 112 Säcke'],
            ['Sack mit 25 kg', '0,011 m³', 'Etwa 91 Säcke'],
            ['Sack mit 30 kg', '0,013 m³', 'Etwa 77 Säcke'],
            ['Sack mit 60 lb (imperial)', '0,45 Kubikfuß', '60 Säcke pro Kubikyard'],
            ['Sack mit 80 lb (imperial)', '0,60 Kubikfuß', '45 Säcke pro Kubikyard'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Ein Kubikmeter braucht etwa 91 Säcke à 25 kg oder 112 Säcke à 20 kg. In imperialen Projekten hat ein Kubikyard 27 Kubikfuß und benötigt 45 Säcke à 80 lb oder 60 Säcke à 60 lb. Ab etwa einem Kubikmeter ist gelieferter Fertigbeton meist günstiger und deutlich schneller als dutzende Säcke von Hand zu mischen.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Rechenbeispiel: eine Platte mit 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Nehmen wir eine Terrassenplatte mit 3 m mal 3 m und 10 cm Dicke. Rechnen Sie die Dicke in Meter um, indem Sie durch 100 teilen, und multiplizieren Sie Länge, Breite und Dicke. Das Ergebnis sind 0,9 m³. Geben Sie eine Reserve dazu, wenn der Untergrund uneben ist. Die Schritte unten zeigen die vollständige Rechnung mit 10 % Reserve und 25-kg-Säcken.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Dicke umrechnen: 10 cm ÷ 100 = 0,10 m.',
            'Volumen berechnen: 3 m × 3 m × 0,10 m = 0,9 m³.',
            'Reserve zugeben: 0,9 × 1,10 = 0,99 m³.',
            'Durch die Ergiebigkeit teilen: 0,99 ÷ 0,011 = 90 Säcke.',
            'Aufrunden und 90 Säcke à 25 kg Beton kaufen.',
          ],
        },
        { type: 'heading', level: 2, id: 'ordering-tips', text: 'Tipps für die Bestellung von Sackbeton' },
        {
          type: 'paragraph',
          text: 'Säcke zu kaufen ist einfach, aber das Mischen kostet Zeit und Wasser. Planen Sie die Arbeiten so, dass alle Säcke gemischt und eingebaut sind, bevor die erste Charge anzieht. Lagern Sie die Säcke bis zum Einbautag trocken und flach. Ein Trommelmischer beschleunigt kleine Arbeiten, und eine Hilfe hält das Tempo konstant.',
        },
        {
          type: 'list',
          items: [
            'Planen Sie 5 bis 10 % Reserve für Platten und Höfe ein, etwas mehr bei unebenen Gräben oder Fundamenten.',
            'Kaufen Sie möglichst alle Säcke aus derselben Charge, damit Farbe und Abbindezeit gleich bleiben.',
            'Ab etwa einem Kubikmeter vergleichen Sie die Sackkosten mit einem Angebot für Fertigbeton.',
            'Geben Sie kein zusätzliches Wasser dazu, um die Mischung zu strecken; zu viel Wasser schwächt den Beton.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Häufige Fehler beim Zählen der Säcke' },
        {
          type: 'list',
          items: [
            'Vergessen, die Dicke von Zentimetern in Meter umzurechnen, bevor multipliziert wird.',
            'Das Volumen der fertigen Platte ohne jede Reserve verwenden.',
            'Die Ergiebigkeit pro Sack mit der Flächenabdeckung in Quadratmetern verwechseln.',
            'Die Reserve doppelt zugeben, einmal von Hand und einmal im Rechner.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
        {
          type: 'faq',
          items: [
            {
              question: 'Wie viele 25-kg-Säcke Beton ergeben einen Kubikmeter?',
              answer: 'Ein Kubikmeter braucht etwa 91 Säcke à 25 kg ohne Reserve, weil ein Sack ungefähr 0,011 m³ ergibt.',
            },
            {
              question: 'Wie viele Säcke brauche ich für eine Platte mit 3 × 3 m und 10 cm?',
              answer: 'Die Platte hat 0,9 m³. Mit 10 % Reserve sind es 0,99 m³, also 90 Säcke à 25 kg oder 110 Säcke à 20 kg.',
            },
            {
              question: 'Wie viele Betonsäcke brauche ich für einen Zaunpfosten?',
              answer: 'Ein typisches Loch mit 25 cm mal 75 cm fasst etwa 0,038 m³, also 4 Säcke à 25 kg. Für ein Loch mit 30 cm mal 90 cm brauchen Sie etwa 0,064 m³ oder 6 Säcke à 25 kg.',
            },
            {
              question: 'Soll ich Säcke kaufen oder Fertigbeton bestellen?',
              answer: 'Säcke eignen sich für kleine Arbeiten bis etwa einen Kubikmeter. Bei größeren Mengen ist gelieferter Fertigbeton meist günstiger und schneller.',
            },
            {
              question: 'Soll ich Wasser zugeben, damit die Säcke weiter reichen?',
              answer: 'Nein. Zusätzliches Wasser senkt die Festigkeit und kann Risse verursachen. Mischen Sie jeden Sack mit der Wassermenge auf dem Etikett und kaufen Sie lieber einen Reserve-Sack.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Berechnen Sie jetzt Ihre Sackzahl' },
        {
          type: 'calculator-cta',
          view: 'concrete-bag-calculator',
          title: 'Betonsack-Rechner',
          body: 'Geben Sie die Maße von Platte oder Hof ein, wählen Sie einen Sack mit 20, 25 oder 30 kg und sehen Sie Sackzahl, Vergleichswerte und Volumen in Sekunden.',
        },
      ],
    },
  },
};
