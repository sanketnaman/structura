import type { ArticleDefinition } from './types';

const HERO = {
  src: '/images/blog/concrete-slab-cost-guide.webp',
  alt: 'Isometric illustration of a concrete driveway slab with cost benchmarks per cubic yard and per square foot',
  width: 1200,
  height: 800,
} as const;

export const concreteCostArticle: ArticleDefinition = {
  lang: 'en',
  slug: 'how-much-does-concrete-cost-per-cubic-yard',
  category: 'estimation',
  title: 'How Much Does Concrete Cost Per Cubic Yard?',
  description:
    'Understand concrete cost per cubic yard, bag prices, labor rates and waste so you can estimate a slab or driveway budget before you call suppliers.',
  excerpt:
    'A practical guide to concrete pricing per cubic yard, ready-mix versus bags, labor costs and a worked slab budget you can adjust to local quotes.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 7,
  image: HERO,
  ogImage: HERO,
  relatedCalculatorViews: ['concrete-cost-calculator', 'concrete-slab-calculator', 'concrete-bag-calculator'],
  relatedArticleSlugs: [
    'concrete-slab-and-driveway-cost-guide',
    'how-to-calculate-yards-of-concrete',
    'how-many-bags-of-concrete-do-i-need',
  ],
  includeFaqSchema: true,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Quick answer: what concrete costs per cubic yard' },
    {
      type: 'paragraph',
      text: 'Delivered ready-mix concrete commonly costs about $130 to $190 per cubic yard in the United States before extra fees. Bagged concrete costs more per cubic yard of finished material when you add up the bags and your mixing time, though bags make sense for very small pours. A full installed slab is usually priced per square foot, combining concrete, reinforcement, forms, labor and finishing. Local prices move with fuel, plant distance, season and mix strength, so treat these numbers as planning ranges and confirm them with two or three suppliers in your area.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Separate material from labor',
      body: 'Material cost is driven by volume and mix price. Labor cost is driven by area, thickness, access and finish. Estimate them separately so a change in slab size shows up in the right line.',
    },
    { type: 'heading', level: 2, id: 'cost-factors', text: 'Main factors that change concrete price per yard' },
    {
      type: 'paragraph',
      text: 'The price on a ready-mix ticket is rarely just the concrete. Plants add charges for small loads, short notice, pump trucks, weekend delivery and high-strength or special mixes. Distance from the plant also matters because concrete must be placed within its working time. For bagged concrete, the shelf price per bag hides the real cost per cubic yard until you divide by the bag yield and count how many bags the pour needs.',
    },
    {
      type: 'table',
      headers: ['Cost item', 'Typical range', 'What changes it'],
      rows: [
        ['Ready-mix concrete', '$130 to $190 per yd³', 'Mix strength, plant distance, season'],
        ['Bagged concrete (80 lb)', '$5 to $9 per bag', 'Brand, bag size, store promotions'],
        ['Short-load or small-order fee', '$50 to $200', 'Plant minimums and load size'],
        ['Finishing labor', '$3 to $9 per ft²', 'Region, access, finish, reinforcement'],
        ['Pump truck', '$250 to $700', 'Reach, setup time, local availability'],
      ],
    },
    {
      type: 'paragraph',
      text: 'In dollar terms, one cubic yard of bagged concrete takes 45 bags of 80 lb. At $7 per bag that is about $315 per cubic yard, before mixing time and waste. That is why ready-mix wins on price for anything beyond about one cubic yard, while bags remain convenient for post holes, small pads and repairs.',
    },
    { type: 'heading', level: 2, id: 'worked-example', text: 'Worked example: cost of a 10 ft by 10 ft slab' },
    {
      type: 'paragraph',
      text: 'Suppose you want a 10 ft by 10 ft slab at 4 in thick using delivered ready-mix. The slab is 33.33 cubic feet, which is 1.23 cubic yards. Add 10 percent for waste and the order becomes 1.36 cubic yards. At a planning price of $150 per cubic yard, concrete material comes to about $204. Labor for 100 square feet at $8 per square foot adds $800, for a total near $1,004 before reinforcement, forms and permits.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Find volume: 10 ft × 10 ft × (4 ÷ 12) ft = 33.33 ft³.',
        'Convert to yards: 33.33 ÷ 27 = 1.23 yd³.',
        'Add 10 percent waste: 1.23 × 1.10 = 1.36 yd³.',
        'Multiply material: 1.36 yd³ × $150 = about $204.',
        'Add labor: 100 ft² × $8 = $800, giving about $1,004 total.',
      ],
    },
    { type: 'heading', level: 2, id: 'ordering-tips', text: 'Ways to keep the concrete budget under control' },
    {
      type: 'paragraph',
      text: 'The cheapest yard of concrete is the one you do not waste. Measure carefully, include a sensible waste allowance only once, and order a small amount over rather than running short mid-pour. Short pours can cause cold joints and extra delivery charges that cost more than the extra concrete. Compare a pump quote with wheelbarrow labor when access is difficult.',
    },
    {
      type: 'list',
      items: [
        'Get written quotes that state the price per cubic yard, minimum load fee and any pump or weekend charges.',
        'Confirm the mix strength your project needs so you do not pay for strength you will not use.',
        'Choose a simple shape and standard finish where possible; curves, stamping and exposed aggregate add labor.',
        'If the pour is small, compare ready-mix with bag pricing using the exact bag yield on the label.',
      ],
    },
    { type: 'heading', level: 2, id: 'common-mistakes', text: 'Common mistakes in concrete cost estimates' },
    {
      type: 'list',
      items: [
        'Using the price per cubic yard alone and forgetting short-load fees or pump charges.',
        'Adding waste to the volume twice, once by hand and again in the calculator.',
        'Forgetting reinforcement, forms, base gravel and permit costs in the project budget.',
        'Comparing a delivered slab price with a bare material price and expecting them to match.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How much does one cubic yard of concrete cost?',
          answer: 'Delivered ready-mix concrete typically costs about $130 to $190 per cubic yard in the US, before short-load fees, pump trucks or special mix charges. Confirm current prices with local plants.',
        },
        {
          question: 'How many bags of concrete make a cubic yard, and what do they cost?',
          answer: 'A cubic yard needs 45 bags of 80 lb concrete. At $5 to $9 per bag, bagged concrete costs roughly $225 to $405 per cubic yard, usually more than ready-mix for larger pours.',
        },
        {
          question: 'What is the installed cost of a concrete slab per square foot?',
          answer: 'Installed slabs commonly fall around $6 to $15 per square foot depending on thickness, reinforcement, finish and local labor. Material alone is often about $3 to $6 per square foot.',
        },
        {
          question: 'Is it cheaper to pour a slab yourself with bags?',
          answer: 'For very small pads and repairs, bags can be cheaper in cash but take far more time and mixing labor. Above about one cubic yard, ready-mix is usually cheaper and gives a more consistent finish.',
        },
        {
          question: 'What extra fees appear on a ready-mix quote?',
          answer: 'Watch for short-load or minimum-load fees, pump truck charges, weekend or after-hours delivery, waiting time and fuel surcharges. Ask for all fees in writing before you approve the order.',
        },
      ],
    },
    { type: 'heading', level: 2, id: 'calculator-cta', text: 'Estimate your concrete cost now' },
    {
      type: 'calculator-cta',
      view: 'concrete-cost-calculator',
      title: 'Concrete Cost Calculator',
      body: 'Enter your slab dimensions, choose ready-mix or bags, and add your local prices and labor rate to see material cost, labor cost and total cost per square foot or square meter.',
    },
  ],
  localized: {
    es: {
      imageAlt: 'Ilustración isométrica de una losa de concreto con referencias de costo por metro cúbico y por pie cuadrado',
      ogImageAlt: 'Ilustración isométrica de una losa de concreto con referencias de costo por metro cúbico y por pie cuadrado',
      title: '¿Cuánto cuesta el concreto por metro cúbico?',
      description:
        'Entiende el costo del concreto por metro cúbico, sacos, mano de obra y merma para presupuestar una losa o entrada antes de pedir cotizaciones.',
      excerpt:
        'Guía práctica del precio del concreto por metro cúbico, premezclado frente a sacos, mano de obra y un ejemplo de presupuesto para losa.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Respuesta rápida: cuánto cuesta el concreto por metro cúbico' },
        {
          type: 'paragraph',
          text: 'El concreto premezclado entregado suele costar entre 130 y 190 dólares por yarda cúbica (unos 170 a 250 dólares por metro cúbico) en Estados Unidos antes de cargos extra. En sacos, el costo por metro cúbico terminado es mayor si sumas los sacos y tu tiempo de mezcla, aunque conviene para trabajos muy pequeños. Una losa instalada se cotiza por metro cuadrado o pie cuadrado, sumando concreto, refuerzo, encofrado, mano de obra y acabado. Los precios locales cambian por combustible, distancia a la planta, temporada y resistencia de la mezcla: úsalos como rangos de planificación y confírmalos con dos o tres proveedores de tu zona.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Separa material y mano de obra',
          body: 'El material depende del volumen y del precio de la mezcla. La mano de obra depende de la superficie, el espesor, el acceso y el acabado. Estímalos por separado para que un cambio de tamaño aparezca en la línea correcta.',
        },
        { type: 'heading', level: 2, id: 'cost-factors', text: 'Factores que cambian el precio del concreto por yarda' },
        {
          type: 'paragraph',
          text: 'El precio de una entrega de premezclado casi nunca es solo el concreto. Las plantas agregan cargos por cargas pequeñas, pedidos urgentes, camión bomba, entrega en fin de semana y mezclas de alta resistencia. La distancia a la planta también importa porque el concreto debe colocarse dentro de su tiempo de trabajo. En sacos, el precio por bolsa esconde el costo real por metro cúbico hasta que lo divides entre el rendimiento y cuentas cuántos sacos necesita la obra.',
        },
        {
          type: 'table',
          headers: ['Concepto', 'Rango típico', 'Qué lo modifica'],
          rows: [
            ['Concreto premezclado', '$130 a $190 por yd³', 'Resistencia, distancia, temporada'],
            ['Concreto en sacos (80 lb)', '$5 a $9 por saco', 'Marca, tamaño, promociones'],
            ['Cargo por carga mínima', '$50 a $200', 'Mínimos de planta y tamaño de carga'],
            ['Mano de obra y acabado', '$3 a $9 por ft²', 'Región, acceso, acabado, refuerzo'],
            ['Camión bomba', '$250 a $700', 'Alcance, instalación, disponibilidad'],
          ],
        },
        {
          type: 'paragraph',
          text: 'En cifras, una yarda cúbica en sacos requiere 45 bolsas de 80 lb. A 7 dólares por bolsa son unos 315 dólares por yarda, sin contar tiempo de mezcla ni merma. Por eso el premezclado gana en precio cuando el volumen supera una yarda cúbica, mientras los sacos siguen siendo prácticos para postes, losas pequeñas y reparaciones.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Ejemplo resuelto: costo de una losa de 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Supongamos una losa de 3 m por 3 m con 10 cm de espesor con concreto premezclado. La losa tiene 0,9 m³; con un 10 % de merma el pedido son 0,99 m³. A un precio de planificación de 200 dólares por metro cúbico, el material cuesta unos 198 dólares. La mano de obra para 9 metros cuadrados a 90 dólares por metro cuadrado suma 810 dólares, para un total cercano a 1008 dólares antes de refuerzo, encofrado y permisos.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Calcula el volumen: 3 m × 3 m × (10 ÷ 100) m = 0,9 m³.',
            'Agrega 10 % de merma: 0,9 × 1,10 = 0,99 m³.',
            'Multiplica el material: 0,99 m³ × $200 = unos $198.',
            'Suma la mano de obra: 9 m² × $90 = $810.',
            'Total estimado: alrededor de $1008 antes de refuerzo y encofrado.',
          ],
        },
        { type: 'heading', level: 2, id: 'ordering-tips', text: 'Cómo controlar el presupuesto del concreto' },
        {
          type: 'paragraph',
          text: 'El metro cúbico más barato es el que no se desperdicia. Mide con cuidado, agrega la merma una sola vez y pide un poco de más antes que quedarte corto a mitad del vaciado. Quedarse corto puede provocar juntas frías y cargos extra de entrega que cuestan más que el concreto adicional. Compara una cotización de bomba con la mano de obra de carretillas cuando el acceso sea difícil.',
        },
        {
          type: 'list',
          items: [
            'Pide cotizaciones escritas con precio por metro cúbico, cargo mínimo y cargos por bomba o fin de semana.',
            'Confirma la resistencia de mezcla que necesita tu proyecto para no pagar por más resistencia de la necesaria.',
            'Elige una forma sencilla y un acabado estándar cuando sea posible; las curvas y el agregado expuesto encarecen la mano de obra.',
            'Si el vaciado es pequeño, compara premezclado y sacos usando el rendimiento exacto de la etiqueta.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Errores frecuentes al presupuestar concreto' },
        {
          type: 'list',
          items: [
            'Usar solo el precio por metro cúbico y olvidar cargos por carga mínima o bomba.',
            'Agregar la merma dos veces, una a mano y otra en la calculadora.',
            'Olvidar el refuerzo, el encofrado, la grava de base y los permisos en el presupuesto.',
            'Comparar el precio de una losa instalada con el precio del material solo y esperar que coincidan.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
        {
          type: 'faq',
          items: [
            {
              question: '¿Cuánto cuesta un metro cúbico de concreto?',
              answer: 'El concreto premezclado entregado suele costar entre 130 y 190 dólares por yarda cúbica (unos 170 a 250 dólares por metro cúbico) en Estados Unidos, antes de cargos mínimos, bomba o mezclas especiales. Confirma el precio con las plantas locales.',
            },
            {
              question: '¿Cuántos sacos tiene una yarda cúbica y cuánto cuestan?',
              answer: 'Una yarda cúbica necesita 45 sacos de 80 lb. A 5 u 8 dólares por saco, el material en sacos cuesta entre 225 y 360 dólares por yarda, normalmente más que el premezclado en trabajos grandes.',
            },
            {
              question: '¿Cuál es el costo instalado de una losa por pie cuadrado?',
              answer: 'Las losas instaladas suelen costar entre 6 y 15 dólares por pie cuadrado según espesor, refuerzo, acabado y mano de obra local. Solo el material suele estar entre 3 y 6 dólares por pie cuadrado.',
            },
            {
              question: '¿Es más barato vaciar una losa con sacos?',
              answer: 'En trabajos muy pequeños los sacos pueden costar menos en efectivo, pero exigen mucho más tiempo y mezcla. Por encima de aproximadamente un metro cúbico, el premezclado suele ser más económico y uniforme.',
            },
            {
              question: '¿Qué cargos extra aparecen en una cotización de premezclado?',
              answer: 'Revisa cargos por carga mínima, camión bomba, entrega en fin de semana o fuera de horario, tiempo de espera y recargos de combustible. Pide todos los cargos por escrito antes de aprobar el pedido.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calcula el costo de tu concreto ahora' },
        {
          type: 'calculator-cta',
          view: 'concrete-cost-calculator',
          title: 'Calculadora de costo de concreto',
          body: 'Ingresa las medidas de la losa, elige premezclado o sacos y agrega tus precios locales y la tarifa de mano de obra para ver material, mano de obra y costo total por metro o pie cuadrado.',
        },
      ],
    },
    pt: {
      imageAlt: 'Ilustração isométrica de uma laje de concreto com referências de custo por metro cúbico e por pé quadrado',
      ogImageAlt: 'Ilustração isométrica de uma laje de concreto com referências de custo por metro cúbico e por pé quadrado',
      title: 'Quanto custa o concreto por metro cúbico?',
      description:
        'Entenda o custo do concreto por metro cúbico, sacos, mão de obra e perda para orçar uma laje ou entrada antes de pedir cotações.',
      excerpt:
        'Guia prático do preço do concreto por metro cúbico, usinado versus sacos, mão de obra e um exemplo de orçamento para laje.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Resposta rápida: quanto custa o concreto por metro cúbico' },
        {
          type: 'paragraph',
          text: 'O concreto usinado entregue costuma custar entre 130 e 190 dólares por jarda cúbica (cerca de 170 a 250 dólares por metro cúbico) nos Estados Unidos antes de taxas extras. Em sacos, o custo por metro cúbico pronto é maior quando você soma os sacos e o tempo de mistura, embora seja prático em trabalhos muito pequenos. Uma laje instalada é cotada por metro quadrado ou pé quadrado, somando concreto, armadura, formas, mão de obra e acabamento. Os preços locais variam por combustível, distância da usina, estação e resistência da mistura: use como faixa de planejamento e confirme com dois ou três fornecedores da região.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Separe material e mão de obra',
          body: 'O material depende do volume e do preço da mistura. A mão de obra depende da área, espessura, acesso e acabamento. Calcule separadamente para que uma mudança de tamanho apareça na linha certa.',
        },
        { type: 'heading', level: 2, id: 'cost-factors', text: 'Fatores que mudam o preço do concreto por jarda' },
        {
          type: 'paragraph',
          text: 'O preço de uma entrega de concreto usinado quase nunca é só o concreto. As usinas acrescentam taxas para cargas pequenas, pedidos urgentes, bomba, entrega no fim de semana e misturas de alta resistência. A distância até a usina também importa porque o concreto precisa ser lançado dentro do tempo de trabalho. Em sacos, o preço por saco esconde o custo real por metro cúbico até você dividir pelo rendimento e contar quantos sacos a obra precisa.',
        },
        {
          type: 'table',
          headers: ['Item', 'Faixa típica', 'O que altera'],
          rows: [
            ['Concreto usinado', '$130 a $190 por jd³', 'Resistência, distância, estação'],
            ['Concreto em sacos (80 lb)', '$5 a $9 por saco', 'Marca, tamanho, promoções'],
            ['Taxa de carga mínima', '$50 a $200', 'Mínimos da usina e tamanho da carga'],
            ['Mão de obra e acabamento', '$3 a $9 por ft²', 'Região, acesso, acabamento, armadura'],
            ['Caminhão bomba', '$250 a $700', 'Alcance, montagem, disponibilidade'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Em números, uma jarda cúbica em sacos precisa de 45 sacos de 80 lb. A 7 dólares por saco são cerca de 315 dólares por jarda, sem contar tempo de mistura e perda. Por isso o concreto usinado leva vantagem em preço acima de uma jarda cúbica, enquanto os sacos continuam práticos para postes, lajes pequenas e reparos.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Exemplo resolvido: custo de uma laje de 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Considere uma laje de 3 m por 3 m com 10 cm de espessura usando concreto usinado. A laje tem 0,9 m³; com 10 % de perda o pedido fica em 0,99 m³. A um preço de planejamento de 200 dólares por metro cúbico, o material custa cerca de 198 dólares. A mão de obra para 9 metros quadrados a 90 dólares por metro quadrado soma 810 dólares, total próximo de 1008 dólares antes de armadura, formas e licenças.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Calcule o volume: 3 m × 3 m × (10 ÷ 100) m = 0,9 m³.',
            'Acrescente 10 % de perda: 0,9 × 1,10 = 0,99 m³.',
            'Multiplique o material: 0,99 m³ × $200 = cerca de $198.',
            'Some a mão de obra: 9 m² × $90 = $810.',
            'Total estimado: cerca de $1008 antes de armadura e formas.',
          ],
        },
        { type: 'heading', level: 2, id: 'ordering-tips', text: 'Como controlar o orçamento do concreto' },
        {
          type: 'paragraph',
          text: 'O metro cúbico mais barato é o que não se desperdiça. Meça com cuidado, acrescente a perda uma única vez e peça um pouco a mais em vez de faltar no meio da concretagem. A falta pode causar juntas frias e taxas extras de entrega que custam mais que o concreto adicional. Compare um orçamento de bomba com o trabalho de carrinhos quando o acesso for difícil.',
        },
        {
          type: 'list',
          items: [
            'Peça cotações por escrito com preço por metro cúbico, taxa mínima e taxas de bomba ou fim de semana.',
            'Confirme a resistência da mistura que o projeto precisa para não pagar por resistência desnecessária.',
            'Escolha forma simples e acabamento padrão quando possível; curvas e agregado exposto aumentam a mão de obra.',
            'Se a concretagem for pequena, compare usinado e sacos usando o rendimento exato do rótulo.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Erros comuns ao orçar concreto' },
        {
          type: 'list',
          items: [
            'Usar apenas o preço por metro cúbico e esquecer taxas de carga mínima ou bomba.',
            'Acrescentar a perda duas vezes, uma à mão e outra na calculadora.',
            'Esquecer armadura, formas, brita de base e licenças no orçamento.',
            'Comparar o preço de uma laje instalada com o preço apenas do material e esperar que coincidam.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
        {
          type: 'faq',
          items: [
            {
              question: 'Quanto custa um metro cúbico de concreto?',
              answer: 'O concreto usinado entregue costuma custar entre 130 e 190 dólares por jarda cúbica (cerca de 170 a 250 dólares por metro cúbico) nos Estados Unidos, antes de taxas mínimas, bomba ou misturas especiais. Confirme o preço com as usinas locais.',
            },
            {
              question: 'Quantos sacos tem uma jarda cúbica e quanto custam?',
              answer: 'Uma jarda cúbica precisa de 45 sacos de 80 lb. A 5 ou 8 dólares por saco, o material em sacos custa entre 225 e 360 dólares por jarda, normalmente mais que o usinado em trabalhos grandes.',
            },
            {
              question: 'Qual é o custo instalado de uma laje por pé quadrado?',
              answer: 'Lajes instaladas costumam custar entre 6 e 15 dólares por pé quadrado conforme espessura, armadura, acabamento e mão de obra local. Só o material fica entre 3 e 6 dólares por pé quadrado.',
            },
            {
              question: 'É mais barato concretar uma laje com sacos?',
              answer: 'Em trabalhos muito pequenos os sacos podem custar menos em dinheiro, mas exigem muito mais tempo e mistura. Acima de cerca de um metro cúbico, o usinado costuma ser mais econômico e uniforme.',
            },
            {
              question: 'Que taxas extras aparecem em uma cotação de concreto usinado?',
              answer: 'Verifique taxas de carga mínima, caminhão bomba, entrega no fim de semana ou fora do horário, tempo de espera e adicional de combustível. Peça todas as taxas por escrito antes de aprovar o pedido.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Estime o custo do seu concreto agora' },
        {
          type: 'calculator-cta',
          view: 'concrete-cost-calculator',
          title: 'Calculadora de custo do concreto',
          body: 'Informe as medidas da laje, escolha usinado ou sacos e adicione seus preços locais e a tarifa de mão de obra para ver material, mão de obra e custo total por metro ou pé quadrado.',
        },
      ],
    },
    fr: {
      imageAlt: 'Illustration isométrique d’une dalle en béton avec des repères de coût par mètre cube et par pied carré',
      ogImageAlt: 'Illustration isométrique d’une dalle en béton avec des repères de coût par mètre cube et par pied carré',
      title: 'Combien coûte le béton au mètre cube ?',
      description:
        'Comprenez le coût du béton au mètre cube, le prix des sacs, la main-d’œuvre et la marge pour budgéter une dalle avant de demander des devis.',
      excerpt:
        'Guide pratique du prix du béton au mètre cube, béton livré contre sacs, main-d’œuvre et exemple de budget pour une dalle.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Réponse rapide : le coût du béton au mètre cube' },
        {
          type: 'paragraph',
          text: 'Le béton prêt à l’emploi livré coûte généralement entre 130 et 190 dollars le yard cube (environ 170 à 250 dollars le mètre cube) aux États-Unis avant frais supplémentaires. En sacs, le coût par mètre cube fini est plus élevé si l’on additionne les sacs et le temps de malaxage, même si cela reste pratique pour de très petits travaux. Une dalle installée se chiffre au mètre carré ou au pied carré, en additionnant béton, armature, coffrage, main-d’œuvre et finition. Les prix locaux varient avec le carburant, la distance de la centrale, la saison et la résistance du mélange : utilisez ces fourchettes pour planifier et confirmez avec deux ou trois fournisseurs locaux.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Séparez matériaux et main-d’œuvre',
          body: 'Le coût des matériaux dépend du volume et du prix du mélange. La main-d’œuvre dépend de la surface, de l’épaisseur, de l’accès et de la finition. Estimez-les séparément pour qu’un changement de taille apparaisse sur la bonne ligne.',
        },
        { type: 'heading', level: 2, id: 'cost-factors', text: 'Facteurs qui modifient le prix du béton au yard' },
        {
          type: 'paragraph',
          text: 'Le prix d’une livraison de béton prêt à l’emploi n’est presque jamais seulement le béton. Les centrales ajoutent des frais pour petites charges, commandes urgentes, camion pompe, livraison le week-end et mélanges haute résistance. La distance à la centrale compte aussi car le béton doit être mis en place dans son délai de travail. En sacs, le prix par sac cache le coût réel au mètre cube jusqu’à ce que vous le divisiez par le rendement et comptiez les sacs nécessaires.',
        },
        {
          type: 'table',
          headers: ['Poste', 'Fourchette typique', 'Ce qui le change'],
          rows: [
            ['Béton prêt à l’emploi', '130 à 190 $ par yd³', 'Résistance, distance, saison'],
            ['Béton en sacs (80 lb)', '5 à 9 $ par sac', 'Marque, taille, promotions'],
            ['Frais de petite charge', '50 à 200 $', 'Minimums de centrale et taille de charge'],
            ['Main-d’œuvre et finition', '3 à 9 $ par pi²', 'Région, accès, finition, armature'],
            ['Camion pompe', '250 à 700 $', 'Portée, installation, disponibilité'],
          ],
        },
        {
          type: 'paragraph',
          text: 'En chiffres, un yard cube en sacs demande 45 sacs de 80 lb. À 7 dollars le sac, cela fait environ 315 dollars le yard, sans le temps de mélange ni la marge. C’est pourquoi le béton livré gagne sur le prix au-delà d’environ un yard cube, tandis que les sacs restent pratiques pour les poteaux, petites dalles et réparations.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Exemple résolu : coût d’une dalle de 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Prenons une dalle de 3 m par 3 m sur 10 cm avec du béton livré. La dalle représente 0,9 m³ ; avec 10 % de marge, la commande passe à 0,99 m³. À un prix de planification de 200 dollars le mètre cube, le matériau coûte environ 198 dollars. La main-d’œuvre pour 9 mètres carrés à 90 dollars le mètre carré ajoute 810 dollars, soit un total proche de 1008 dollars avant armature, coffrage et permis.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Calculez le volume : 3 m × 3 m × (10 ÷ 100) m = 0,9 m³.',
            'Ajoutez 10 % de marge : 0,9 × 1,10 = 0,99 m³.',
            'Multipliez les matériaux : 0,99 m³ × 200 $ = environ 198 $.',
            'Ajoutez la main-d’œuvre : 9 m² × 90 $ = 810 $.',
            'Total estimé : environ 1008 $ avant armature et coffrage.',
          ],
        },
        { type: 'heading', level: 2, id: 'ordering-tips', text: 'Comment maîtriser le budget béton' },
        {
          type: 'paragraph',
          text: 'Le mètre cube le moins cher est celui que l’on ne gaspille pas. Mesurez avec soin, ajoutez la marge une seule fois et commandez un peu plus plutôt que de manquer en pleine coulée. Un manque peut créer des joints froids et des frais de livraison supplémentaires qui coûtent plus cher que le béton en trop. Comparez un devis de pompe avec la main-d’œuvre en brouettes quand l’accès est difficile.',
        },
        {
          type: 'list',
          items: [
            'Demandez des devis écrits indiquant le prix au mètre cube, les frais de charge minimale et les frais de pompe ou de week-end.',
            'Confirmez la résistance du mélange nécessaire pour ne pas payer une résistance inutile.',
            'Choisissez une forme simple et une finition standard si possible ; les courbes et le béton désactivé augmentent la main-d’œuvre.',
            'Pour une petite coulée, comparez béton livré et sacs avec le rendement exact de l’étiquette.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Erreurs fréquentes dans le budget béton' },
        {
          type: 'list',
          items: [
            'Utiliser seulement le prix au mètre cube et oublier les frais de petite charge ou de pompe.',
            'Ajouter la marge deux fois, une fois à la main et une fois dans le calculateur.',
            'Oublier l’armature, le coffrage, le gravier de base et les permis dans le budget.',
            'Comparer le prix d’une dalle installée avec le prix du matériau seul et attendre qu’ils correspondent.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Questions fréquentes' },
        {
          type: 'faq',
          items: [
            {
              question: 'Combien coûte un mètre cube de béton ?',
              answer: 'Le béton prêt à l’emploi livré coûte généralement entre 130 et 190 dollars le yard cube (environ 170 à 250 dollars le mètre cube) aux États-Unis, avant frais de petite charge, pompe ou mélanges spéciaux. Confirmez le tarif auprès des centrales locales.',
            },
            {
              question: 'Combien de sacs compte un yard cube et combien coûtent-ils ?',
              answer: 'Un yard cube demande 45 sacs de 80 lb. À 5 ou 8 dollars le sac, les matériaux en sacs coûtent environ 225 à 360 dollars le yard, souvent plus que le béton livré pour les gros travaux.',
            },
            {
              question: 'Quel est le coût installé d’une dalle au pied carré ?',
              answer: 'Les dalles installées coûtent souvent entre 6 et 15 dollars le pied carré selon l’épaisseur, l’armature, la finition et la main-d’œuvre locale. Les matériaux seuls tournent autour de 3 à 6 dollars le pied carré.',
            },
            {
              question: 'Est-il moins cher de couler une dalle avec des sacs ?',
              answer: 'Pour de très petites surfaces, les sacs peuvent coûter moins en espèces mais demandent beaucoup plus de temps et de malaxage. Au-delà d’environ un mètre cube, le béton livré est souvent moins cher et plus régulier.',
            },
            {
              question: 'Quels frais supplémentaires apparaissent sur un devis de béton livré ?',
              answer: 'Vérifiez les frais de charge minimale, le camion pompe, la livraison le week-end ou hors horaires, l’attente et les surcharges de carburant. Demandez tous les frais par écrit avant d’approuver la commande.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Estimez le coût de votre béton maintenant' },
        {
          type: 'calculator-cta',
          view: 'concrete-cost-calculator',
          title: 'Calculateur de coût du béton',
          body: 'Entrez les dimensions de la dalle, choisissez béton livré ou sacs et ajoutez vos prix locaux et le tarif de main-d’œuvre pour voir matériaux, main-d’œuvre et coût total au mètre ou au pied carré.',
        },
      ],
    },
    de: {
      imageAlt: 'Isometrische Illustration einer Betonplatte mit Kostenrichtwerten pro Kubikmeter und pro Quadratfuß',
      ogImageAlt: 'Isometrische Illustration einer Betonplatte mit Kostenrichtwerten pro Kubikmeter und pro Quadratfuß',
      title: 'Was kostet Beton pro Kubikmeter?',
      description:
        'Verstehen Sie Betonkosten pro Kubikmeter, Sackpreise, Lohnkosten und Reserve, um eine Platte oder Einfahrt vor der Bestellung zu kalkulieren.',
      excerpt:
        'Praxisratgeber zu Betonpreisen pro Kubikmeter, Fertigbeton gegenüber Säcken, Lohnkosten und einem durchgerechneten Budgetbeispiel für eine Platte.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Kurzantwort: Was Beton pro Kubikmeter kostet' },
        {
          type: 'paragraph',
          text: 'Gelieferter Fertigbeton kostet in den USA vor Zusatzgebühren meist etwa 130 bis 190 Dollar pro Kubikyard (rund 170 bis 250 Dollar pro Kubikmeter). In Säcken ist der Preis pro Kubikmeter fertigen Betons höher, wenn Sie Säcke und Mischzeit zusammenzählen, obwohl sich Säcke für sehr kleine Arbeiten eignen. Eine fertig eingebaute Platte wird pro Quadratfuß oder Quadratmeter angeboten und umfasst Beton, Bewehrung, Schalung, Lohn und Oberfläche. Lokale Preise hängen von Kraftstoff, Entfernung zum Werk, Jahreszeit und Festigkeit ab. Nutzen Sie die Werte zur Planung und fragen Sie zwei bis drei Lieferanten in Ihrer Nähe.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Material und Lohn getrennt rechnen',
          body: 'Die Materialkosten hängen von Volumen und Mischpreis ab. Die Lohnkosten von Fläche, Dicke, Zugang und Oberfläche. Rechnen Sie beides getrennt, damit eine Größenänderung in der richtigen Position erscheint.',
        },
        { type: 'heading', level: 2, id: 'cost-factors', text: 'Faktoren, die den Betonpreis pro Yard verändern' },
        {
          type: 'paragraph',
          text: 'Der Preis einer Fertigbetonlieferung besteht selten nur aus Beton. Die Werke berechnen Zuschläge für Kleinmengen, kurzfristige Bestellungen, Pumpwagen, Wochenendlieferungen und hochfeste Mischungen. Auch die Entfernung zum Werk zählt, weil Beton innerhalb seiner Verarbeitungszeit eingebaut werden muss. Bei Säcken verbirgt der Preis pro Sack die echten Kosten pro Kubikmeter, bis Sie durch die Ergiebigkeit teilen und die benötigte Sackzahl zählen.',
        },
        {
          type: 'table',
          headers: ['Kostenposten', 'Typische Spanne', 'Was ihn verändert'],
          rows: [
            ['Fertigbeton', '130 bis 190 $ pro yd³', 'Festigkeit, Entfernung, Jahreszeit'],
            ['Sackbeton (80 lb)', '5 bis 9 $ pro Sack', 'Marke, Größe, Aktionen'],
            ['Kleinmengen-Zuschlag', '50 bis 200 $', 'Mindestmengen und Ladungsgröße'],
            ['Lohn und Oberfläche', '3 bis 9 $ pro ft²', 'Region, Zugang, Oberfläche, Bewehrung'],
            ['Pumpwagen', '250 bis 700 $', 'Reichweite, Aufbau, Verfügbarkeit'],
          ],
        },
        {
          type: 'paragraph',
          text: 'In Zahlen braucht ein Kubikyard Sackbeton 45 Säcke à 80 lb. Bei 7 Dollar pro Sack sind das etwa 315 Dollar pro Yard, ohne Mischzeit und Reserve. Deshalb ist Fertigbeton ab etwa einem Kubikyard günstiger, während Säcke für Pfostenlöcher, kleine Platten und Reparaturen praktisch bleiben.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Rechenbeispiel: Kosten einer Platte mit 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Nehmen wir eine Platte mit 3 m mal 3 m und 10 cm Dicke aus geliefertem Fertigbeton. Die Platte hat 0,9 m³; mit 10 % Reserve wird die Bestellung 0,99 m³. Bei einem Planungspreis von 200 Dollar pro Kubikmeter kostet das Material etwa 198 Dollar. Lohn für 9 Quadratmeter zu 90 Dollar pro Quadratmeter ergibt 810 Dollar, zusammen rund 1008 Dollar vor Bewehrung, Schalung und Genehmigungen.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Volumen berechnen: 3 m × 3 m × (10 ÷ 100) m = 0,9 m³.',
            '10 % Reserve zugeben: 0,9 × 1,10 = 0,99 m³.',
            'Material multiplizieren: 0,99 m³ × 200 $ = etwa 198 $.',
            'Lohn addieren: 9 m² × 90 $ = 810 $.',
            'Geschätzte Summe: rund 1008 $ vor Bewehrung und Schalung.',
          ],
        },
        { type: 'heading', level: 2, id: 'ordering-tips', text: 'So bleibt das Betonbudget im Rahmen' },
        {
          type: 'paragraph',
          text: 'Der günstigste Kubikmeter Beton ist der, der nicht verschwendet wird. Messen Sie sorgfältig, geben Sie die Reserve nur einmal zu und bestellen Sie lieber etwas mehr, als mitten in der Lieferung knapp zu werden. Zu wenig Beton kann kalte Fugen und zusätzliche Lieferkosten verursachen, die teurer sind als der Mehrmaterialbedarf. Vergleichen Sie ein Pumpenangebot mit Schubkarrenlohn, wenn der Zugang schwierig ist.',
        },
        {
          type: 'list',
          items: [
            'Holen Sie schriftliche Angebote mit Preis pro Kubikmeter, Mindermengenzuschlag und Pumpen- oder Wochenendkosten ein.',
            'Prüfen Sie die nötige Betonfestigkeit, damit Sie nicht für unnötige Festigkeit zahlen.',
            'Wählen Sie nach Möglichkeit einfache Formen und Standardoberflächen; Kurven und Waschbeton erhöhen den Lohn.',
            'Bei kleinen Mengen vergleichen Sie Fertigbeton und Säcke mit der genauen Ergiebigkeit auf dem Etikett.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Häufige Fehler bei der Betonkalkulation' },
        {
          type: 'list',
          items: [
            'Nur den Preis pro Kubikmeter ansetzen und Zuschläge für Kleinmengen oder Pumpe vergessen.',
            'Die Reserve doppelt zugeben, einmal von Hand und einmal im Rechner.',
            'Bewehrung, Schalung, Schottertragschicht und Genehmigungen im Budget vergessen.',
            'Den Preis einer fertig eingebauten Platte mit dem reinen Materialpreis vergleichen und Gleichheit erwarten.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
        {
          type: 'faq',
          items: [
            {
              question: 'Was kostet ein Kubikmeter Beton?',
              answer: 'Gelieferter Fertigbeton kostet in den USA meist etwa 130 bis 190 Dollar pro Kubikyard (rund 170 bis 250 Dollar pro Kubikmeter), vor Mindermengen-, Pumpen- oder Sonderzuschlägen. Fragen Sie die lokalen Werke nach aktuellen Preisen.',
            },
            {
              question: 'Wie viele Säcke ergeben einen Kubikyard und was kosten sie?',
              answer: 'Ein Kubikyard braucht 45 Säcke à 80 lb. Bei 5 bis 8 Dollar pro Sack kosten die Säcke etwa 225 bis 360 Dollar pro Yard und damit meist mehr als Fertigbeton bei größeren Mengen.',
            },
            {
              question: 'Was kostet eine fertige Betonplatte pro Quadratfuß?',
              answer: 'Fertige Platten kosten oft 6 bis 15 Dollar pro Quadratfuß, je nach Dicke, Bewehrung, Oberfläche und regionalem Lohn. Nur das Material liegt meist bei 3 bis 6 Dollar pro Quadratfuß.',
            },
            {
              question: 'Ist es billiger, eine Platte mit Säcken selbst zu betonieren?',
              answer: 'Bei sehr kleinen Flächen können Säcke in bar günstiger sein, kosten aber viel mehr Zeit und Mischaufwand. Ab etwa einem Kubikmeter ist Fertigbeton meist günstiger und gleichmäßiger.',
            },
            {
              question: 'Welche Zusatzgebühren stehen auf einem Fertigbeton-Angebot?',
              answer: 'Achten Sie auf Mindermengenzuschläge, Pumpwagen, Wochenend- oder Nachtlieferung, Wartezeit und Kraftstoffzuschläge. Lassen Sie sich alle Gebühren vor der Freigabe schriftlich nennen.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Berechnen Sie jetzt Ihre Betonkosten' },
        {
          type: 'calculator-cta',
          view: 'concrete-cost-calculator',
          title: 'Betonkosten-Rechner',
          body: 'Geben Sie die Plattenmaße ein, wählen Sie Fertigbeton oder Säcke und ergänzen Sie lokale Preise und Lohnsatz, um Material, Lohn und Gesamtkosten pro Quadratmeter oder Quadratfuß zu sehen.',
        },
      ],
    },
  },
};
