import type { ArticleDefinition } from './types';

const HERO = {
  src: '/images/blog/10x10-concrete-slab-quantity.webp',
  alt: 'Isometric illustration of a square concrete slab with dimension arrows on a measured grid',
  width: 1200,
  height: 630,
} as const;

export const concreteWeightArticle: ArticleDefinition = {
  lang: 'en',
  slug: 'how-much-does-concrete-weigh-per-cubic-yard',
  category: 'concrete',
  title: 'How Much Does Concrete Weigh Per Cubic Yard?',
  description:
    'Learn how much concrete weighs per cubic yard and per cubic meter, with normal, reinforced and lightweight densities and a worked slab weight example.',
  excerpt:
    'Concrete weight per cubic yard and cubic meter, density by mix type, a worked slab example and why weight matters for trucks, forms and decks.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 7,
  image: HERO,
  ogImage: HERO,
  relatedCalculatorViews: ['concrete-weight-calculator', 'concrete-slab-calculator', 'concrete-bag-calculator'],
  relatedArticleSlugs: [
    'how-to-calculate-yards-of-concrete',
    'how-to-calculate-concrete-volume-for-a-slab',
    'how-many-bags-of-concrete-do-i-need',
  ],
  includeFaqSchema: true,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Quick answer: concrete weight per cubic yard and cubic meter' },
    {
      type: 'paragraph',
      text: 'Normal-weight concrete weighs about 3,915 pounds per cubic yard, or roughly 4,050 pounds for reinforced concrete. That is about 145 pounds per cubic foot for normal mix and 150 pounds per cubic foot when reinforced. In metric units, normal concrete weighs about 2,320 kilograms per cubic meter and reinforced concrete about 2,400 kilograms per cubic meter. Lightweight concrete is much lighter, often around 2,970 pounds per cubic yard or 1,760 kilograms per cubic meter, depending on the aggregate used.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Weight follows volume and density',
      body: 'Find the volume in cubic feet or cubic meters, then multiply by the density of the mix. Small changes in slab thickness have a large effect on total weight.',
    },
    { type: 'heading', level: 2, id: 'weight-by-mix', text: 'Concrete weight by mix type' },
    {
      type: 'paragraph',
      text: 'Concrete density depends mainly on the aggregate and how much air is entrained. Standard concrete made with gravel or crushed stone is called normal-weight concrete. Reinforced concrete carries steel bars or mesh and is slightly heavier per cubic yard. Lightweight concrete uses expanded shale, clay or slag aggregate and can reduce the load on a deck, bridge or upper floor. Always use the mix data sheet when weight is critical for lifting or structural capacity.',
    },
    {
      type: 'table',
      headers: ['Mix type', 'Imperial density', 'Metric density'],
      rows: [
        ['Normal-weight concrete', '145 lb/ft³ · about 3,915 lb/yd³', '2,320 kg/m³'],
        ['Reinforced concrete', '150 lb/ft³ · about 4,050 lb/yd³', '2,400 kg/m³'],
        ['Lightweight concrete', '110 lb/ft³ · about 2,970 lb/yd³', '1,760 kg/m³'],
        ['Bagged pre-mix (cured)', 'Similar to normal-weight concrete', 'About 2,300 kg/m³'],
      ],
    },
    {
      type: 'paragraph',
      text: 'One cubic yard equals 27 cubic feet, so multiply the density per cubic foot by 27 to get pounds per yard. Dividing pounds by 2,000 gives short tons. One cubic meter equals about 35.31 cubic feet, which is why metric densities look larger: 145 pounds per cubic foot converts to about 2,320 kilograms per cubic meter. Fresh concrete weighs only about 1 to 2 percent more than cured concrete because most of the water remains chemically bound or in pores.',
    },
    { type: 'heading', level: 2, id: 'worked-example', text: 'Worked example: weight of a 10 ft by 10 ft slab' },
    {
      type: 'paragraph',
      text: 'Take a 10 ft by 10 ft slab at 4 in thick. The volume is 33.33 cubic feet, or 1.23 cubic yards. For normal-weight concrete at 145 pounds per cubic foot, multiply 33.33 by 145 to get about 4,833 pounds, or 2.42 short tons. For reinforced concrete at 150 pounds per cubic foot, the same slab weighs about 5,000 pounds. If the slab were 6 in thick instead, the volume and the weight would both increase by half, to about 7,250 pounds.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Convert thickness: 4 in ÷ 12 = 0.3333 ft.',
        'Find volume: 10 ft × 10 ft × 0.3333 ft = 33.33 ft³.',
        'Convert to cubic yards: 33.33 ÷ 27 = 1.23 yd³.',
        'Multiply by density: 33.33 ft³ × 145 lb/ft³ = about 4,833 lb.',
        'Convert to short tons: 4,833 ÷ 2,000 = about 2.42 tons.',
      ],
    },
    { type: 'heading', level: 2, id: 'why-weight-matters', text: 'Why concrete weight matters on a project' },
    {
      type: 'paragraph',
      text: 'Weight affects more than a delivery ticket. Ready-mix trucks have legal axle limits, and a full load is heavy enough that the plant plans routes and load size around it. Formwork and shoring must support the wet concrete until it cures. Decks, balconies, trailers and upper floors have design load limits that include the weight of any concrete slab or planter. Pump trucks and cranes also need the total weight to select equipment safely.',
    },
    {
      type: 'list',
      items: [
        'Check the design load before placing a concrete slab on a deck, mezzanine or upper floor.',
        'Tell the ready-mix plant about tight access, steep driveways or weight-restricted bridges.',
        'Use lightweight concrete only when the structural plan or engineer allows it.',
        'Remember that wet concrete is only slightly heavier than cured concrete, so plan forms for the full wet weight.',
      ],
    },
    { type: 'heading', level: 2, id: 'common-mistakes', text: 'Common mistakes when estimating concrete weight' },
    {
      type: 'list',
      items: [
        'Multiplying cubic yards by density per cubic foot without converting between the units first.',
        'Using the normal-weight density for lightweight concrete, which overstates the load.',
        'Forgetting that slab thickness drives both volume and weight.',
        'Confusing short tons with metric tonnes; one short ton is 2,000 pounds, while one metric tonne is about 2,205 pounds.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How much does a cubic yard of concrete weigh?',
          answer: 'Normal-weight concrete weighs about 3,915 pounds per cubic yard. Reinforced concrete is about 4,050 pounds per cubic yard, and lightweight concrete can be around 2,970 pounds per cubic yard.',
        },
        {
          question: 'How much does a cubic meter of concrete weigh?',
          answer: 'Normal concrete weighs about 2,320 kilograms per cubic meter and reinforced concrete about 2,400 kilograms per cubic meter. Lightweight mixes often fall between 1,600 and 1,900 kilograms per cubic meter.',
        },
        {
          question: 'How much does a 10×10 slab weigh?',
          answer: 'A 10×10 ft slab at 4 in thick is 1.23 cubic yards. Normal-weight concrete weighs about 4,833 pounds, or 2.42 short tons. If the slab is reinforced, the figure is closer to 5,000 pounds.',
        },
        {
          question: 'Does wet concrete weigh more than cured concrete?',
          answer: 'Wet concrete is only about 1 to 2 percent heavier than cured concrete. Most of the water is either used in hydration or stays in the pores, so the difference is small for formwork and delivery planning.',
        },
        {
          question: 'Why do I need to know concrete weight?',
          answer: 'Weight matters for truck axle limits, formwork and shoring design, floor or deck capacity, and planning pump or crane delivery. It also helps you compare lightweight and normal-weight options.',
        },
      ],
    },
    { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calculate concrete weight now' },
    {
      type: 'calculator-cta',
      view: 'concrete-weight-calculator',
      title: 'Concrete Weight Calculator',
      body: 'Enter slab dimensions and choose normal, reinforced or lightweight concrete to see the weight in pounds, kilograms, short tons or tonnes, with volume and density shown.',
    },
  ],
  localized: {
    es: {
      imageAlt: 'Ilustración isométrica de una losa cuadrada de concreto con flechas de medidas sobre una cuadrícula',
      ogImageAlt: 'Ilustración isométrica de una losa cuadrada de concreto con flechas de medidas sobre una cuadrícula',
      title: '¿Cuánto pesa el concreto por metro cúbico?',
      description:
        'Aprende cuánto pesa el concreto por metro cúbico y por yarda, con densidades de mezcla normal, reforzada y ligera y un ejemplo resuelto.',
      excerpt:
        'Peso del concreto por metro cúbico y por yarda, densidad según la mezcla, un ejemplo de losa y por qué importa para camiones, encofrados y pisos.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Respuesta rápida: peso del concreto por metro cúbico y por yarda' },
        {
          type: 'paragraph',
          text: 'El concreto de peso normal pesa alrededor de 2320 kilogramos por metro cúbico, o unos 3915 libras por yarda cúbica. El concreto reforzado pesa cerca de 2400 kilogramos por metro cúbico, o unas 4050 libras por yarda. El concreto ligero es mucho más liviano, a menudo unos 1760 kilogramos por metro cúbico o 2970 libras por yarda, según el agregado. En unidades imperiales, el peso normal ronda 145 libras por pie cúbico y el reforzado 150 libras por pie cúbico.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'El peso depende del volumen y la densidad',
          body: 'Calcula el volumen en metros o pies cúbicos y multiplícalo por la densidad de la mezcla. Un pequeño cambio en el espesor de la losa afecta mucho el peso total.',
        },
        { type: 'heading', level: 2, id: 'weight-by-mix', text: 'Peso del concreto según el tipo de mezcla' },
        {
          type: 'paragraph',
          text: 'La densidad del concreto depende sobre todo del agregado y del aire incorporado. El concreto estándar con grava o piedra triturada se llama de peso normal. El concreto reforzado lleva barras o malla de acero y pesa un poco más por metro cúbico. El concreto ligero usa arcilla, esquisto o escoria expandida y reduce la carga sobre una terraza, un puente o un piso superior. Usa siempre la ficha de la mezcla cuando el peso sea crítico para el izaje o la capacidad estructural.',
        },
        {
          type: 'table',
          headers: ['Tipo de mezcla', 'Densidad imperial', 'Densidad métrica'],
          rows: [
            ['Concreto de peso normal', '145 lb/ft³ · unas 3915 lb/yd³', '2320 kg/m³'],
            ['Concreto reforzado', '150 lb/ft³ · unas 4050 lb/yd³', '2400 kg/m³'],
            ['Concreto ligero', '110 lb/ft³ · unas 2970 lb/yd³', '1760 kg/m³'],
            ['Mezcla en sacos (curada)', 'Similar al concreto de peso normal', 'Unos 2300 kg/m³'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Una yarda cúbica equivale a 27 pies cúbicos: multiplica la densidad por pie cúbico por 27 para obtener libras por yarda y divide entre 2000 para toneladas cortas. Un metro cúbico equivale a unos 35,31 pies cúbicos, por eso las densidades métricas parecen mayores. El concreto fresco pesa solo entre un 1 y un 2 % más que el curado, porque casi toda el agua queda unida químicamente o en los poros.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Ejemplo resuelto: peso de una losa de 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Toma una losa de 3 m por 3 m con 10 cm de espesor. El volumen es 0,9 m³. Con concreto de peso normal a 2320 kilogramos por metro cúbico, multiplica 0,9 por 2320 y obtienes 2088 kilogramos, es decir unas 2,1 toneladas métricas. Con concreto reforzado a 2400 kilogramos por metro cúbico, la misma losa pesa 2160 kilogramos. Si el espesor fuera de 15 cm, el volumen y el peso aumentarían a la mitad, hasta unos 3132 kilogramos con mezcla normal.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Convierte el espesor: 10 cm ÷ 100 = 0,10 m.',
            'Calcula el volumen: 3 m × 3 m × 0,10 m = 0,9 m³.',
            'Multiplica por la densidad: 0,9 m³ × 2320 kg/m³ = 2088 kg.',
            'Convierte a toneladas: 2088 ÷ 1000 = 2,088 toneladas métricas.',
            'Redondea para planificar: unos 2,1 toneladas.',
          ],
        },
        { type: 'heading', level: 2, id: 'why-weight-matters', text: 'Por qué importa el peso del concreto en una obra' },
        {
          type: 'paragraph',
          text: 'El peso afecta más que el ticket de entrega. Los camiones de concreto premezclado tienen límites legales por eje y la planta planifica rutas y carga según ese peso. Los encofrados y puntales deben soportar el concreto fresco hasta que fragüe. Terrazas, balcones, remolques y pisos superiores tienen límites de carga de diseño que incluyen el peso de cualquier losa o maceta de concreto. Las bombas y grúas también necesitan el peso total para elegir el equipo con seguridad.',
        },
        {
          type: 'list',
          items: [
            'Revisa la carga de diseño antes de colocar una losa de concreto sobre una terraza, entrepiso o piso superior.',
            'Avisa a la planta de concreto sobre accesos estrechos, pendientes fuertes o puentes con límite de peso.',
            'Usa concreto ligero solo cuando el plano estructural o el ingeniero lo permitan.',
            'Recuerda que el concreto fresco pesa solo un poco más que el curado; diseña el encofrado para el peso húmedo completo.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Errores frecuentes al estimar el peso del concreto' },
        {
          type: 'list',
          items: [
            'Multiplicar metros cúbicos por densidad por pie cúbico sin convertir antes las unidades.',
            'Usar la densidad de peso normal para concreto ligero, lo que sobreestima la carga.',
            'Olvidar que el espesor de la losa determina tanto el volumen como el peso.',
            'Confundir toneladas cortas con toneladas métricas: una tonelada corta son 2000 libras y una métrica unos 2205 libras.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
        {
          type: 'faq',
          items: [
            {
              question: '¿Cuánto pesa un metro cúbico de concreto?',
              answer: 'El concreto de peso normal pesa unos 2320 kilogramos por metro cúbico y el reforzado unos 2400 kilogramos. Las mezclas ligeras suelen estar entre 1600 y 1900 kilogramos por metro cúbico.',
            },
            {
              question: '¿Cuánto pesa una yarda cúbica de concreto?',
              answer: 'El concreto de peso normal pesa unas 3915 libras por yarda cúbica. El reforzado ronda 4050 libras y el ligero unas 2970 libras por yarda.',
            },
            {
              question: '¿Cuánto pesa una losa de 3 × 3 m con 10 cm?',
              answer: 'La losa tiene 0,9 m³. Con mezcla normal pesa unos 2088 kilogramos, es decir 2,088 toneladas métricas. Con refuerzo sube a unos 2160 kilogramos.',
            },
            {
              question: '¿El concreto fresco pesa más que el curado?',
              answer: 'El concreto fresco pesa solo entre un 1 y un 2 % más que el curado. Casi toda el agua se usa en la hidratación o queda en los poros, así que la diferencia es pequeña.',
            },
            {
              question: '¿Por qué necesito saber el peso del concreto?',
              answer: 'El peso importa para los límites de los camiones, el diseño de encofrados y puntales, la capacidad de pisos o terrazas y la planificación de bombas o grúas. También ayuda a comparar mezclas ligeras y normales.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calcula el peso del concreto ahora' },
        {
          type: 'calculator-cta',
          view: 'concrete-weight-calculator',
          title: 'Calculadora de peso del concreto',
          body: 'Ingresa las medidas de la losa y elige concreto normal, reforzado o ligero para ver el peso en kilogramos, libras, toneladas o toneladas cortas, con volumen y densidad.',
        },
      ],
    },
    pt: {
      imageAlt: 'Ilustração isométrica de uma laje quadrada de concreto com setas de medidas sobre uma grade',
      ogImageAlt: 'Ilustração isométrica de uma laje quadrada de concreto com setas de medidas sobre uma grade',
      title: 'Quanto pesa o concreto por metro cúbico?',
      description:
        'Aprenda quanto pesa o concreto por metro cúbico e por jarda, com densidades de mistura normal, reforçada e leve e um exemplo resolvido.',
      excerpt:
        'Peso do concreto por metro cúbico e por jarda, densidade por mistura, um exemplo de laje e por que importa para caminhões, formas e pisos.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Resposta rápida: peso do concreto por metro cúbico e por jarda' },
        {
          type: 'paragraph',
          text: 'O concreto de peso normal pesa cerca de 2320 quilogramas por metro cúbico, ou umas 3915 libras por jarda cúbica. O concreto reforçado pesa por volta de 2400 quilogramas por metro cúbico, ou 4050 libras por jarda. O concreto leve é bem mais leve, muitas vezes cerca de 1760 quilogramas por metro cúbico ou 2970 libras por jarda, conforme o agregado. Em unidades imperiais, o peso normal fica em torno de 145 libras por pé cúbico e o reforçado em 150 libras por pé cúbico.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'O peso segue o volume e a densidade',
          body: 'Calcule o volume em metros ou pés cúbicos e multiplique pela densidade da mistura. Uma pequena mudança na espessura da laje altera muito o peso total.',
        },
        { type: 'heading', level: 2, id: 'weight-by-mix', text: 'Peso do concreto por tipo de mistura' },
        {
          type: 'paragraph',
          text: 'A densidade do concreto depende principalmente do agregado e do ar incorporado. O concreto padrão com cascalho ou pedra britada é chamado de peso normal. O concreto reforçado leva barras ou malha de aço e pesa um pouco mais por metro cúbico. O concreto leve usa argila, xisto ou escória expandida e reduz a carga sobre um deck, ponte ou piso superior. Use sempre a ficha técnica da mistura quando o peso for crítico para içamento ou capacidade estrutural.',
        },
        {
          type: 'table',
          headers: ['Tipo de mistura', 'Densidade imperial', 'Densidade métrica'],
          rows: [
            ['Concreto de peso normal', '145 lb/ft³ · cerca de 3915 lb/jd³', '2320 kg/m³'],
            ['Concreto reforçado', '150 lb/ft³ · cerca de 4050 lb/jd³', '2400 kg/m³'],
            ['Concreto leve', '110 lb/ft³ · cerca de 2970 lb/jd³', '1760 kg/m³'],
            ['Mistura em sacos (curada)', 'Semelhante ao concreto de peso normal', 'Cerca de 2300 kg/m³'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Uma jarda cúbica equivale a 27 pés cúbicos: multiplique a densidade por pé cúbico por 27 para obter libras por jarda e divida por 2000 para toneladas curtas. Um metro cúbico equivale a cerca de 35,31 pés cúbicos, por isso as densidades métricas parecem maiores. O concreto fresco pesa apenas de 1 a 2 % mais que o curado, porque quase toda a água fica ligada quimicamente ou nos poros.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Exemplo resolvido: peso de uma laje de 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Considere uma laje de 3 m por 3 m com 10 cm de espessura. O volume é 0,9 m³. Com concreto de peso normal a 2320 quilogramas por metro cúbico, multiplique 0,9 por 2320 e obtenha 2088 quilogramas, ou cerca de 2,1 toneladas métricas. Com concreto reforçado a 2400 quilogramas por metro cúbico, a mesma laje pesa 2160 quilogramas. Se a espessura fosse 15 cm, o volume e o peso aumentariam pela metade, chegando a cerca de 3132 quilogramas com mistura normal.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Converta a espessura: 10 cm ÷ 100 = 0,10 m.',
            'Calcule o volume: 3 m × 3 m × 0,10 m = 0,9 m³.',
            'Multiplique pela densidade: 0,9 m³ × 2320 kg/m³ = 2088 kg.',
            'Converta para toneladas: 2088 kg ÷ 1000 = 2,088 toneladas métricas.',
            'Arredonde para planejar: cerca de 2,1 toneladas.',
          ],
        },
        { type: 'heading', level: 2, id: 'why-weight-matters', text: 'Por que o peso do concreto importa na obra' },
        {
          type: 'paragraph',
          text: 'O peso afeta mais do que a nota de entrega. Caminhões de concreto usinado têm limites legais por eixo, e a usina planeja rotas e carga com base nesse peso. Formas e escoramentos precisam suportar o concreto fresco até endurecer. Decks, varandas, reboques e pisos superiores têm limites de carga de projeto que incluem o peso de qualquer laje ou vaso de concreto. Bombas e guindastes também precisam do peso total para escolher o equipamento com segurança.',
        },
        {
          type: 'list',
          items: [
            'Verifique a carga de projeto antes de colocar uma laje de concreto sobre deck, mezanino ou piso superior.',
            'Avise a usina sobre acessos estreitos, rampas íngremes ou pontes com limite de peso.',
            'Use concreto leve somente quando o projeto estrutural ou o engenheiro permitirem.',
            'Lembre que o concreto fresco pesa só um pouco mais que o curado; dimensione as formas para o peso úmido total.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Erros comuns ao estimar o peso do concreto' },
        {
          type: 'list',
          items: [
            'Multiplicar metros cúbicos por densidade por pé cúbico sem converter antes as unidades.',
            'Usar a densidade de peso normal para concreto leve, o que superestima a carga.',
            'Esquecer que a espessura da laje define tanto o volume quanto o peso.',
            'Confundir toneladas curtas com toneladas métricas: uma tonelada curta tem 2000 libras e uma métrica cerca de 2205 libras.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
        {
          type: 'faq',
          items: [
            {
              question: 'Quanto pesa um metro cúbico de concreto?',
              answer: 'O concreto de peso normal pesa cerca de 2320 quilogramas por metro cúbico e o reforçado cerca de 2400 quilogramas. Misturas leves ficam entre 1600 e 1900 quilogramas por metro cúbico.',
            },
            {
              question: 'Quanto pesa uma jarda cúbica de concreto?',
              answer: 'O concreto de peso normal pesa cerca de 3915 libras por jarda cúbica. O reforçado fica em torno de 4050 libras e o leve cerca de 2970 libras por jarda.',
            },
            {
              question: 'Quanto pesa uma laje de 3 × 3 m com 10 cm?',
              answer: 'A laje tem 0,9 m³. Com mistura normal pesa cerca de 2088 quilogramas, ou 2,088 toneladas métricas. Com armadura sobe para cerca de 2160 quilogramas.',
            },
            {
              question: 'O concreto fresco pesa mais que o curado?',
              answer: 'O concreto fresco pesa apenas de 1 a 2 % mais que o curado. Quase toda a água é usada na hidratação ou fica nos poros, então a diferença é pequena.',
            },
            {
              question: 'Por que preciso saber o peso do concreto?',
              answer: 'O peso importa para os limites dos caminhões, o projeto de formas e escoramentos, a capacidade de pisos ou decks e o planejamento de bombas ou guindastes. Também ajuda a comparar misturas leves e normais.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calcule o peso do concreto agora' },
        {
          type: 'calculator-cta',
          view: 'concrete-weight-calculator',
          title: 'Calculadora de peso do concreto',
          body: 'Informe as medidas da laje e escolha concreto normal, reforçado ou leve para ver o peso em quilogramas, libras, toneladas ou toneladas curtas, com volume e densidade.',
        },
      ],
    },
    fr: {
      imageAlt: 'Illustration isométrique d’une dalle en béton carrée avec des flèches de dimensions sur une grille graduée',
      ogImageAlt: 'Illustration isométrique d’une dalle en béton carrée avec des flèches de dimensions sur une grille graduée',
      title: 'Combien pèse le béton au mètre cube ?',
      description:
        'Découvrez le poids du béton au mètre cube et au yard cube, avec les densités normale, armée et légère et un exemple de dalle calculé.',
      excerpt:
        'Poids du béton au mètre cube et au yard cube, densité par mélange, exemple de dalle et importance pour camions, coffrages et planchers.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Réponse rapide : poids du béton au mètre cube et au yard cube' },
        {
          type: 'paragraph',
          text: 'Le béton de poids normal pèse environ 2 320 kilogrammes par mètre cube, ou environ 3 915 livres par yard cube. Le béton armé pèse près de 2 400 kilogrammes par mètre cube, ou environ 4 050 livres par yard. Le béton léger est bien plus léger, souvent autour de 1 760 kilogrammes par mètre cube ou 2 970 livres par yard, selon le granulat. En unités impériales, le poids normal tourne autour de 145 livres par pied cube et l’armé autour de 150 livres par pied cube.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Le poids suit le volume et la densité',
          body: 'Calculez le volume en mètres ou pieds cubes, puis multipliez par la densité du mélange. Une petite variation d’épaisseur de dalle change beaucoup le poids total.',
        },
        { type: 'heading', level: 2, id: 'weight-by-mix', text: 'Poids du béton selon le type de mélange' },
        {
          type: 'paragraph',
          text: 'La densité du béton dépend surtout du granulat et de l’air entraîné. Le béton standard à base de gravier ou de pierre concassée est dit de poids normal. Le béton armé contient des barres ou un treillis en acier et pèse un peu plus au mètre cube. Le béton léger utilise argile, schiste ou laitier expansé et réduit la charge sur une terrasse, un pont ou un plancher supérieur. Utilisez toujours la fiche technique du mélange quand le poids conditionne le levage ou la structure.',
        },
        {
          type: 'table',
          headers: ['Type de mélange', 'Densité impériale', 'Densité métrique'],
          rows: [
            ['Béton de poids normal', '145 lb/pi³ · environ 3 915 lb/yd³', '2 320 kg/m³'],
            ['Béton armé', '150 lb/pi³ · environ 4 050 lb/yd³', '2 400 kg/m³'],
            ['Béton léger', '110 lb/pi³ · environ 2 970 lb/yd³', '1 760 kg/m³'],
            ['Mélange en sacs (durci)', 'Semblable au béton de poids normal', 'Environ 2 300 kg/m³'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Un yard cube vaut 27 pieds cubes : multipliez la densité par pied cube par 27 pour obtenir des livres par yard, puis divisez par 2 000 pour des tonnes courtes. Un mètre cube vaut environ 35,31 pieds cubes, d’où des densités métriques plus élevées. Le béton frais ne pèse que 1 à 2 % de plus que le béton durci, car presque toute l’eau reste liée chimiquement ou dans les pores.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Exemple résolu : poids d’une dalle de 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Prenons une dalle de 3 m par 3 m sur 10 cm d’épaisseur. Le volume est de 0,9 m³. Avec du béton de poids normal à 2 320 kilogrammes par mètre cube, multipliez 0,9 par 2 320 pour obtenir 2 088 kilogrammes, soit environ 2,1 tonnes métriques. Avec du béton armé à 2 400 kilogrammes par mètre cube, la même dalle pèse 2 160 kilogrammes. Si l’épaisseur passait à 15 cm, le volume et le poids augmenteraient de moitié, jusqu’à environ 3 132 kilogrammes en mélange normal.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Convertissez l’épaisseur : 10 cm ÷ 100 = 0,10 m.',
            'Calculez le volume : 3 m × 3 m × 0,10 m = 0,9 m³.',
            'Multipliez par la densité : 0,9 m³ × 2 320 kg/m³ = 2 088 kg.',
            'Convertissez en tonnes : 2 088 kg ÷ 1 000 = 2,088 tonnes métriques.',
            'Arrondissez pour planifier : environ 2,1 tonnes.',
          ],
        },
        { type: 'heading', level: 2, id: 'why-weight-matters', text: 'Pourquoi le poids du béton compte sur un chantier' },
        {
          type: 'paragraph',
          text: 'Le poids ne concerne pas seulement le bon de livraison. Les camions de béton prêt à l’emploi ont des limites légales par essieu, et la centrale planifie trajets et charges en fonction. Les coffrages et étaiements doivent supporter le béton frais jusqu’à sa prise. Terrasses, balcons, remorques et planchers supérieurs ont des limites de charge de calcul qui incluent le poids de toute dalle ou jardinière en béton. Les pompes et grues ont aussi besoin du poids total pour choisir le matériel en sécurité.',
        },
        {
          type: 'list',
          items: [
            'Vérifiez la charge de calcul avant de poser une dalle en béton sur une terrasse, une mezzanine ou un plancher supérieur.',
            'Signalez à la centrale les accès étroits, les pentes fortes ou les ponts à limite de poids.',
            'N’utilisez du béton léger que si le plan structurel ou l’ingénieur l’autorise.',
            'Rappelez-vous que le béton frais n’est que légèrement plus lourd que le béton durci ; dimensionnez les coffrages pour le poids humide total.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Erreurs fréquentes dans l’estimation du poids' },
        {
          type: 'list',
          items: [
            'Multiplier des mètres cubes par une densité par pied cube sans convertir d’abord les unités.',
            'Utiliser la densité normale pour du béton léger, ce qui surestime la charge.',
            'Oublier que l’épaisseur de la dalle détermine à la fois le volume et le poids.',
            'Confondre tonnes courtes et tonnes métriques : une tonne courte vaut 2 000 livres et une tonne métrique environ 2 205 livres.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Questions fréquentes' },
        {
          type: 'faq',
          items: [
            {
              question: 'Combien pèse un mètre cube de béton ?',
              answer: 'Le béton de poids normal pèse environ 2 320 kilogrammes par mètre cube et le béton armé environ 2 400 kilogrammes. Les mélanges légers se situent entre 1 600 et 1 900 kilogrammes par mètre cube.',
            },
            {
              question: 'Combien pèse un yard cube de béton ?',
              answer: 'Le béton de poids normal pèse environ 3 915 livres par yard cube. Le béton armé tourne autour de 4 050 livres et le béton léger autour de 2 970 livres par yard.',
            },
            {
              question: 'Combien pèse une dalle de 3 × 3 m sur 10 cm ?',
              answer: 'La dalle représente 0,9 m³. En mélange normal, elle pèse environ 2 088 kilogrammes, soit 2,088 tonnes métriques. Avec armature, on monte à environ 2 160 kilogrammes.',
            },
            {
              question: 'Le béton frais pèse-t-il plus que le béton durci ?',
              answer: 'Le béton frais ne pèse que 1 à 2 % de plus que le béton durci. Presque toute l’eau sert à l’hydratation ou reste dans les pores, donc la différence est faible.',
            },
            {
              question: 'Pourquoi faut-il connaître le poids du béton ?',
              answer: 'Le poids compte pour les limites des camions, le calcul des coffrages et étais, la capacité des planchers ou terrasses et la planification des pompes ou grues. Il aide aussi à comparer béton léger et béton normal.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Calculez le poids de votre béton maintenant' },
        {
          type: 'calculator-cta',
          view: 'concrete-weight-calculator',
          title: 'Calculateur de poids du béton',
          body: 'Entrez les dimensions de la dalle et choisissez béton normal, armé ou léger pour voir le poids en kilogrammes, livres, tonnes ou tonnes courtes, avec volume et densité.',
        },
      ],
    },
    de: {
      imageAlt: 'Isometrische Illustration einer quadratischen Betonplatte mit Maßpfeilen auf einem Raster',
      ogImageAlt: 'Isometrische Illustration einer quadratischen Betonplatte mit Maßpfeilen auf einem Raster',
      title: 'Wie viel wiegt Beton pro Kubikmeter?',
      description:
        'Erfahren Sie, wie viel Beton pro Kubikmeter und pro Kubikyard wiegt – mit Dichten für Normal-, Stahl- und Leichtbeton und einem Rechenbeispiel.',
      excerpt:
        'Gewicht von Beton pro Kubikmeter und Kubikyard, Dichte nach Mischung, ein Plattenbeispiel und warum das Gewicht für Lkw, Schalung und Decken zählt.',
      blocks: [
        { type: 'heading', level: 2, id: 'quick-answer', text: 'Kurzantwort: Gewicht von Beton pro Kubikmeter und Kubikyard' },
        {
          type: 'paragraph',
          text: 'Normalbeton wiegt etwa 2320 Kilogramm pro Kubikmeter, oder rund 3915 Pfund pro Kubikyard. Stahlbeton wiegt etwa 2400 Kilogramm pro Kubikmeter, oder rund 4050 Pfund pro Kubikyard. Leichtbeton ist deutlich leichter, oft etwa 1760 Kilogramm pro Kubikmeter oder 2970 Pfund pro Kubikyard, je nach Zuschlag. In imperialen Einheiten liegt Normalbeton bei etwa 145 Pfund pro Kubikfuß und Stahlbeton bei 150 Pfund pro Kubikfuß.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'Gewicht folgt Volumen und Dichte',
          body: 'Berechnen Sie das Volumen in Kubikmetern oder Kubikfuß und multiplizieren Sie mit der Dichte der Mischung. Kleine Änderungen der Plattendicke wirken stark auf das Gesamtgewicht.',
        },
        { type: 'heading', level: 2, id: 'weight-by-mix', text: 'Betongewicht nach Mischungsart' },
        {
          type: 'paragraph',
          text: 'Die Dichte von Beton hängt vor allem vom Zuschlag und dem eingeschlossenen Luftgehalt ab. Standardbeton mit Kies oder Schotter heißt Normalbeton. Stahlbeton enthält Bewehrungsstäbe oder Matten und wiegt etwas mehr pro Kubikmeter. Leichtbeton nutzt Blähton, Blähschiefer oder Schlacke und verringert die Last auf Terrasse, Brücke oder oberem Geschoss. Nutzen Sie immer das Mischungsdatenblatt, wenn das Gewicht für Hebung oder Tragfähigkeit entscheidend ist.',
        },
        {
          type: 'table',
          headers: ['Mischungsart', 'Imperiale Dichte', 'Metrische Dichte'],
          rows: [
            ['Normalbeton', '145 lb/ft³ · etwa 3915 lb/yd³', '2320 kg/m³'],
            ['Stahlbeton', '150 lb/ft³ · etwa 4050 lb/yd³', '2400 kg/m³'],
            ['Leichtbeton', '110 lb/ft³ · etwa 2970 lb/yd³', '1760 kg/m³'],
            ['Sackmischung (erhärtet)', 'Ähnlich Normalbeton', 'Etwa 2300 kg/m³'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Ein Kubikyard entspricht 27 Kubikfuß: Multiplizieren Sie die Dichte pro Kubikfuß mit 27 für Pfund pro Yard und teilen Sie durch 2000 für Short Tons. Ein Kubikmeter entspricht etwa 35,31 Kubikfuß, deshalb wirken metrische Dichten größer. Frischbeton wiegt nur 1 bis 2 % mehr als erhärteter Beton, weil fast das gesamte Wasser chemisch gebunden oder in Poren bleibt.',
        },
        { type: 'heading', level: 2, id: 'worked-example', text: 'Rechenbeispiel: Gewicht einer Platte mit 3 × 3 m' },
        {
          type: 'paragraph',
          text: 'Nehmen Sie eine Platte mit 3 m mal 3 m und 10 cm Dicke. Das Volumen beträgt 0,9 m³. Bei Normalbeton mit 2320 Kilogramm pro Kubikmeter multiplizieren Sie 0,9 mit 2320 und erhalten 2088 Kilogramm, also rund 2,1 Tonnen. Bei Stahlbeton mit 2400 Kilogramm pro Kubikmeter wiegt dieselbe Platte 2160 Kilogramm. Bei 15 cm Dicke würden Volumen und Gewicht um die Hälfte steigen, auf etwa 3132 Kilogramm mit Normalbeton.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Dicke umrechnen: 10 cm ÷ 100 = 0,10 m.',
            'Volumen berechnen: 3 m × 3 m × 0,10 m = 0,9 m³.',
            'Mit der Dichte multiplizieren: 0,9 m³ × 2320 kg/m³ = 2088 kg.',
            'In Tonnen umrechnen: 2088 kg ÷ 1000 = 2,088 Tonnen.',
            'Für die Planung runden: etwa 2,1 Tonnen.',
          ],
        },
        { type: 'heading', level: 2, id: 'why-weight-matters', text: 'Warum das Betongewicht auf der Baustelle zählt' },
        {
          type: 'paragraph',
          text: 'Das Gewicht betrifft mehr als den Lieferschein. Fertigbeton-Lkw haben gesetzliche Achslasten, und das Werk plant Routen und Ladung danach. Schalung und Stützen müssen den Frischbeton bis zum Erhärten tragen. Terrassen, Balkone, Anhänger und obere Geschosse haben Bemessungslasten, die das Gewicht jeder Betonplatte oder Pflanzkübel einschließen. Pumpen und Krane brauchen ebenfalls das Gesamtgewicht, um Geräte sicher auszuwählen.',
        },
        {
          type: 'list',
          items: [
            'Prüfen Sie die Bemessungslast, bevor Sie eine Betonplatte auf Terrasse, Zwischenebene oder oberes Geschoss setzen.',
            'Informieren Sie das Betonwerk über enge Zufahrten, steile Auffahrten oder Brücken mit Gewichtsbeschränkung.',
            'Nutzen Sie Leichtbeton nur, wenn Tragwerksplan oder Statiker es zulassen.',
            'Denken Sie daran, dass Frischbeton nur etwas schwerer ist als erhärteter Beton; bemessen Sie die Schalung für das volle Nassgewicht.',
          ],
        },
        { type: 'heading', level: 2, id: 'common-mistakes', text: 'Häufige Fehler bei der Gewichtsschätzung' },
        {
          type: 'list',
          items: [
            'Kubikmeter mit einer Dichte pro Kubikfuß multiplizieren, ohne vorher umzurechnen.',
            'Die Dichte von Normalbeton für Leichtbeton verwenden, wodurch die Last überschätzt wird.',
            'Vergessen, dass die Plattendicke sowohl Volumen als auch Gewicht bestimmt.',
            'Short Tons mit metrischen Tonnen verwechseln: Eine Short Ton hat 2000 Pfund, eine metrische Tonne etwa 2205 Pfund.',
          ],
        },
        { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
        {
          type: 'faq',
          items: [
            {
              question: 'Wie viel wiegt ein Kubikmeter Beton?',
              answer: 'Normalbeton wiegt etwa 2320 Kilogramm pro Kubikmeter, Stahlbeton etwa 2400 Kilogramm. Leichtbeton liegt meist zwischen 1600 und 1900 Kilogramm pro Kubikmeter.',
            },
            {
              question: 'Wie viel wiegt ein Kubikyard Beton?',
              answer: 'Normalbeton wiegt etwa 3915 Pfund pro Kubikyard. Stahlbeton liegt bei rund 4050 Pfund und Leichtbeton bei etwa 2970 Pfund pro Kubikyard.',
            },
            {
              question: 'Wie viel wiegt eine Platte mit 3 × 3 m und 10 cm?',
              answer: 'Die Platte hat 0,9 m³. Als Normalbeton wiegt sie etwa 2088 Kilogramm, also 2,088 Tonnen. Mit Bewehrung steigt das Gewicht auf rund 2160 Kilogramm.',
            },
            {
              question: 'Wiegt Frischbeton mehr als erhärteter Beton?',
              answer: 'Frischbeton wiegt nur 1 bis 2 % mehr als erhärteter Beton. Fast das gesamte Wasser wird für die Hydratation verbraucht oder bleibt in Poren, daher ist der Unterschied gering.',
            },
            {
              question: 'Warum muss ich das Betongewicht kennen?',
              answer: 'Das Gewicht zählt für Lkw-Limits, die Bemessung von Schalung und Stützen, die Tragfähigkeit von Decken oder Terrassen und die Planung von Pumpen oder Kranen. Es hilft auch beim Vergleich von Leicht- und Normalbeton.',
            },
          ],
        },
        { type: 'heading', level: 2, id: 'calculator-cta', text: 'Berechnen Sie jetzt das Betongewicht' },
        {
          type: 'calculator-cta',
          view: 'concrete-weight-calculator',
          title: 'Beton-Gewichtsrechner',
          body: 'Geben Sie die Plattenmaße ein und wählen Sie Normal-, Stahl- oder Leichtbeton, um Gewicht in Kilogramm, Pfund, Tonnen oder Short Tons mit Volumen und Dichte zu sehen.',
        },
      ],
    },
  },
};
